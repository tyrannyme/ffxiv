using System;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Text.Encodings.Web;
using System.Text.Json;
using Dalamud.Plugin.Services;
using Microsoft.Data.Sqlite;

namespace AgentXiv.Game.Events;

/// <summary>
/// Keeps the most recent game events in an SQLite file in the plugin config directory.
/// </summary>
public sealed class GameEventLog : IDisposable
{
    public const int DefaultCapacity = 2000;

    // Text searches look inside the stored JSON, so names must not be \u-escaped in it.
    private static readonly JsonSerializerOptions FactsJson = new() { Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping };

    private readonly object gate = new();
    private readonly IPluginLog log;
    private readonly Action? onAppend;
    private readonly int capacity;
    private readonly string dbPath;
    private SqliteConnection? connection;
    private bool disposed;

    public GameEventLog(
        string directory,
        IPluginLog log,
        int capacity = DefaultCapacity,
        Action? onAppend = null)
    {
        this.log = log;
        this.onAppend = onAppend;
        this.capacity = Math.Clamp(capacity, 100, 20_000);
        Directory.CreateDirectory(directory);
        dbPath = Path.Combine(directory, "agent-events.sqlite");

        try
        {
            EnsureOpen();
        }
        catch (Exception ex)
        {
            // The rest of the plugin works without the log. Later appends and queries try again.
            log.Error(ex, "Could not open the game event log at {Path}", dbPath);
        }
    }

    public void Append(string kind, string summary, IReadOnlyDictionary<string, string>? facts = null)
    {
        if (string.IsNullOrWhiteSpace(kind))
            return;

        var at = DateTimeOffset.UtcNow;
        var factsJson = facts is null || facts.Count == 0
            ? null
            : JsonSerializer.Serialize(facts, FactsJson);

        lock (gate)
        {
            if (disposed)
                return;

            try
            {
                // This runs on the game thread: one transaction means one disk sync per event.
                using var transaction = EnsureOpen().BeginTransaction();
                using var cmd = transaction.Connection!.CreateCommand();
                cmd.Transaction = transaction;
                cmd.CommandText =
                    """
                    INSERT INTO events (at_utc, kind, summary, facts_json)
                    VALUES ($at, $kind, $summary, $facts);
                    DELETE FROM events WHERE id <= last_insert_rowid() - $cap;
                    """;
                cmd.Parameters.AddWithValue("$at", at.UtcDateTime.ToString("O", CultureInfo.InvariantCulture));
                cmd.Parameters.AddWithValue("$kind", kind.Trim());
                cmd.Parameters.AddWithValue("$summary", summary?.Trim() ?? "");
                cmd.Parameters.AddWithValue("$facts", (object?)factsJson ?? DBNull.Value);
                cmd.Parameters.AddWithValue("$cap", capacity);
                cmd.ExecuteNonQuery();
                transaction.Commit();
                onAppend?.Invoke();
            }
            catch (Exception ex)
            {
                log.Warning(ex, "Failed to append game event {Kind}", kind);
            }
        }
    }

    public GameEventQueryResult Query(
        int limit = 40,
        long? sinceId = null,
        IReadOnlyCollection<string>? kinds = null,
        string? textContains = null)
    {
        limit = Math.Clamp(limit, 1, 500);
        lock (gate)
        {
            if (disposed)
                return new GameEventQueryResult(capacity, 0, 0, sinceId, []);

            try
            {
                var db = EnsureOpen();
                var sql =
                    """
                    SELECT id, at_utc, kind, summary, facts_json
                    FROM events
                    WHERE 1=1
                    """;
                if (sinceId is > 0)
                    sql += " AND id > $since";
                if (kinds is { Count: > 0 })
                    sql += " AND kind IN (" + string.Join(",", kinds.Select((_, i) => "$k" + i)) + ")";
                if (!string.IsNullOrWhiteSpace(textContains))
                    sql += " AND (summary LIKE $q ESCAPE '\\' OR facts_json LIKE $q ESCAPE '\\')";
                sql += " ORDER BY id DESC LIMIT $limit";

                using var cmd = db.CreateCommand();
                cmd.CommandText = sql;
                cmd.Parameters.AddWithValue("$limit", limit);
                if (sinceId is > 0)
                    cmd.Parameters.AddWithValue("$since", sinceId.Value);
                if (kinds is { Count: > 0 })
                {
                    var i = 0;
                    foreach (var k in kinds)
                    {
                        cmd.Parameters.AddWithValue("$k" + i, k.Trim().ToLowerInvariant());
                        i++;
                    }
                }

                if (!string.IsNullOrWhiteSpace(textContains))
                    cmd.Parameters.AddWithValue("$q", "%" + EscapeLike(textContains.Trim()) + "%");

                var rows = new List<GameEventRecord>();
                using var reader = cmd.ExecuteReader();
                while (reader.Read())
                {
                    var id = reader.GetInt64(0);
                    var atRaw = reader.GetString(1);
                    var kind = reader.GetString(2);
                    var summary = reader.IsDBNull(3) ? "" : reader.GetString(3);
                    Dictionary<string, string>? facts = null;
                    if (!reader.IsDBNull(4))
                    {
                        try
                        {
                            facts = JsonSerializer.Deserialize<Dictionary<string, string>>(reader.GetString(4));
                        }
                        catch
                        {
                            facts = null;
                        }
                    }

                    if (!DateTimeOffset.TryParse(atRaw, CultureInfo.InvariantCulture, DateTimeStyles.AssumeUniversal, out var at))
                        at = DateTimeOffset.UtcNow;
                    rows.Add(new GameEventRecord(id, at, kind, summary, facts));
                }

                // The query picks the newest rows; the answer lists them oldest first.
                rows.Reverse();
                return new GameEventQueryResult(capacity, Count(db), rows.Count, sinceId, rows);
            }
            catch (Exception ex)
            {
                log.Warning(ex, "Failed to query game events");
                return new GameEventQueryResult(capacity, 0, 0, sinceId, []);
            }
        }
    }

    public void Dispose()
    {
        lock (gate)
        {
            disposed = true;
            connection?.Dispose();
            connection = null;
        }
    }

    private SqliteConnection EnsureOpen()
    {
        if (connection is not null)
            return connection;

        var db = new SqliteConnection(new SqliteConnectionStringBuilder
        {
            DataSource = dbPath,
            // A pooled connection keeps the file open after Dispose, which blocks a plugin reload.
            Pooling = false,
            // Never hold up the game for long when another program has locked the file.
            DefaultTimeout = 1,
        }.ToString());
        try
        {
            db.Open();
            using var cmd = db.CreateCommand();
            cmd.CommandText =
                """
                CREATE TABLE IF NOT EXISTS events (
                  id INTEGER PRIMARY KEY AUTOINCREMENT,
                  at_utc TEXT NOT NULL,
                  kind TEXT NOT NULL,
                  summary TEXT NOT NULL,
                  facts_json TEXT
                );
                CREATE INDEX IF NOT EXISTS events_kind_id ON events(kind, id);
                """;
            cmd.ExecuteNonQuery();
        }
        catch
        {
            db.Dispose();
            throw;
        }

        log.Debug("Game event log open at {Path}", dbPath);
        return connection = db;
    }

    private static int Count(SqliteConnection db)
    {
        using var cmd = db.CreateCommand();
        cmd.CommandText = "SELECT COUNT(*) FROM events;";
        return Convert.ToInt32(cmd.ExecuteScalar(), CultureInfo.InvariantCulture);
    }

    private static string EscapeLike(string text) =>
        text.Replace("\\", "\\\\").Replace("%", "\\%").Replace("_", "\\_");
}
