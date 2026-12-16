using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text.Encodings.Web;
using System.Text.Json;
using System.Text.Json.Serialization;
using Microsoft.Data.Sqlite;

namespace AgentXiv.Game.Diary;

/// <summary>One time that the player played, from login to logout. A short break doesn't end it.</summary>
/// <param name="End">The last moment it was seen, also while it goes on.</param>
/// <param name="Zone">Where the character was last, outside of duties.</param>
public sealed record Session(long Id, string Character, string Name, DateTimeOffset Start, DateTimeOffset End, long GilAtStart, long Gil, uint Zone);

public enum EntryKind { Duty, Level, Quest, Mount, Minion, Accessory, Emote }

/// <summary>Something that happened. The names come from the game's files when somebody reads it, so only numbers are kept.</summary>
/// <param name="What">The number of the duty, the job, the quest or what is new.</param>
public sealed record Entry(EntryKind Kind, uint What, DateTimeOffset At)
{
    [JsonIgnore]
    public long Id { get; init; }

    /// <summary>For a duty: the job, when the player was last in it, whether it was cleared, and who they wiped on. A name is empty when nobody was targeted.</summary>
    public uint Job { get; init; }
    public DateTimeOffset End { get; init; }
    public bool IsCleared { get; init; }
    public IReadOnlyList<string> Wipes { get; init; } = [];

    /// <summary>For a level: from 0 is a new job.</summary>
    public int From { get; init; }
    public int To { get; init; }
}

/// <summary>The diary's file. It stays on the player's computer, has no size limit and names no other player.</summary>
public sealed class DiaryStore
{
    private static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web)
    {
        DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingDefault,
        Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping,
        Converters = { new JsonStringEnumConverter(JsonNamingPolicy.CamelCase) },
    };

    private readonly string connection;

    public DiaryStore(string folder)
    {
        Directory.CreateDirectory(folder);
        connection = new SqliteConnectionStringBuilder
        {
            DataSource = Path.Combine(folder, "diary.sqlite"),
            // A second copy of the game may be writing.
            DefaultTimeout = 10,
            ForeignKeys = true,
            // A pooled connection keeps the file open after the plugin unloads.
            Pooling = false,
        }.ToString();
        Run("""
            CREATE TABLE IF NOT EXISTS session (id INTEGER PRIMARY KEY, character TEXT NOT NULL, start INTEGER NOT NULL, end INTEGER NOT NULL, data TEXT NOT NULL);
            CREATE TABLE IF NOT EXISTS entry (id INTEGER PRIMARY KEY, session INTEGER NOT NULL REFERENCES session (id) ON DELETE CASCADE, data TEXT NOT NULL);
            CREATE INDEX IF NOT EXISTS entry_session ON entry (session);
            """);
    }

    public Session Add(Session session) => session with
    {
        Id = Query(
            "INSERT INTO session (character, start, end, data) VALUES ($character, $start, $end, $data) RETURNING id", row => row.GetInt64(0), Values(session))[0],
    };

    public void Save(Session session) =>
        Run("UPDATE session SET character = $character, start = $start, end = $end, data = $data WHERE id = $id", [("$id", session.Id), .. Values(session)]);

    public void Delete(Session session) => Run("DELETE FROM session WHERE id = $id", ("$id", session.Id));

    public Entry Add(Session session, Entry entry) => entry with
    {
        Id = Query("INSERT INTO entry (session, data) VALUES ($session, $data) RETURNING id", row => row.GetInt64(0), ("$session", session.Id), ("$data", Write(entry)))[0],
    };

    public void Save(Entry entry) => Run("UPDATE entry SET data = $data WHERE id = $id", ("$id", entry.Id), ("$data", Write(entry)));

    public void Delete(Entry entry) => Run("DELETE FROM entry WHERE id = $id", ("$id", entry.Id));

    public Session? Find(long id) => Query("SELECT id, data FROM session WHERE id = $id", ReadSession, ("$id", id)).FirstOrDefault();

    public Session? FindLast(string character) =>
        Query("SELECT id, data FROM session WHERE character = $character ORDER BY end DESC LIMIT 1", ReadSession, ("$character", character)).FirstOrDefault();

    /// <summary>The sessions with a part between two moments, the newest first.</summary>
    public IReadOnlyList<Session> List(DateTimeOffset from, DateTimeOffset until) => Query(
        "SELECT id, data FROM session WHERE end >= $from AND start < $until ORDER BY start DESC", ReadSession,
        ("$from", from.ToUnixTimeSeconds()), ("$until", until.ToUnixTimeSeconds()));

    public IReadOnlyList<Entry> ListEntries(Session session) => Query(
        "SELECT id, data FROM entry WHERE session = $session ORDER BY id", row => JsonSerializer.Deserialize<Entry>(row.GetString(1), Json)! with { Id = row.GetInt64(0) }, ("$session", session.Id));

    private static Session ReadSession(SqliteDataReader row) => JsonSerializer.Deserialize<Session>(row.GetString(1), Json)! with { Id = row.GetInt64(0) };

    private static string Write<T>(T value) => JsonSerializer.Serialize(value, Json);

    private static (string, object)[] Values(Session session) =>
        [("$character", session.Character), ("$start", session.Start.ToUnixTimeSeconds()), ("$end", session.End.ToUnixTimeSeconds()), ("$data", Write(session))];

    private void Run(string sql, params (string Name, object Value)[] values) => Query(sql, _ => 0, values);

    private List<T> Query<T>(string sql, Func<SqliteDataReader, T> read, params (string Name, object Value)[] values)
    {
        using var db = new SqliteConnection(connection);
        db.Open();
        using var command = db.CreateCommand();
        command.CommandText = sql;
        foreach (var (name, value) in values)
            command.Parameters.AddWithValue(name, value);
        using var reader = command.ExecuteReader();
        var rows = new List<T>();
        while (reader.Read())
            rows.Add(read(reader));
        return rows;
    }
}
