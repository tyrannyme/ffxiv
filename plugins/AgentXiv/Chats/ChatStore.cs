using System;
using System.Collections.Generic;
using System.IO;
using System.Text.Json;
using System.Text.Json.Nodes;
using Microsoft.Data.Sqlite;

namespace AgentXiv.Chats;

/// <summary>A line in the list of chats.</summary>
public sealed record Chat
{
    public required string Id { get; init; }
    public required string Title { get; init; }
    /// <summary>One of the topics in thread-icons.json, or the number of the icon that something in the game has.</summary>
    public string? Icon { get; init; }
    public bool Pinned { get; init; }
    /// <summary>The player's choice. Empty until they make one: then the account's default answers.</summary>
    public required string Model { get; init; }
    public required string Reasoning { get; init; }
    public required DateTimeOffset CreatedAt { get; init; }
    public required DateTimeOffset UpdatedAt { get; init; }
}

/// <summary>
/// One message. <see cref="Content"/> is what the interface shows. <see cref="Items"/> is what the model
/// gets to see again, exactly as OpenAI sent it. It stays in the plugin.
/// </summary>
public sealed record ChatMessage(string Id, JsonObject Content, JsonArray? Items)
{
    public string Role => (string)Content["role"]!;
    public JsonArray Parts => Content["parts"]!.AsArray();
}

/// <summary>Chats in one SQLite file, and the pictures and documents in them as files next to it.</summary>
public sealed class ChatStore
{
    public static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web);

    private readonly string connection;
    private readonly string files;

    public ChatStore(string folder)
    {
        files = Path.Combine(folder, "files");
        Directory.CreateDirectory(files);
        connection = new SqliteConnectionStringBuilder
        {
            DataSource = Path.Combine(folder, "chats.sqlite"),
            // A second copy of the game may be writing.
            DefaultTimeout = 10,
            ForeignKeys = true,
            // A pooled connection keeps the file open after the plugin unloads.
            Pooling = false,
        }.ToString();
        Run("""
            CREATE TABLE IF NOT EXISTS chat (id TEXT PRIMARY KEY, data TEXT NOT NULL);
            CREATE TABLE IF NOT EXISTS message (
              chat_id TEXT NOT NULL REFERENCES chat (id) ON DELETE CASCADE,
              id TEXT NOT NULL,
              position INTEGER NOT NULL,
              content TEXT NOT NULL,
              items TEXT,
              PRIMARY KEY (chat_id, id)
            );
            """);
    }

    /// <summary>Copies the chats in another folder, unless this one has any already. Changes nothing there.</summary>
    public static void CopyOnce(string from, string to)
    {
        var (source, target) = (Path.Combine(from, "chats.sqlite"), Path.Combine(to, "chats.sqlite"));
        if (File.Exists(target) || !File.Exists(source))
            return;
        Directory.CreateDirectory(Path.Combine(to, "files"));
        foreach (var file in new DirectoryInfo(Path.Combine(from, "files")).EnumerateFiles())
            file.CopyTo(Path.Combine(to, "files", file.Name), overwrite: true);
        // The other copy may be writing, so SQLite makes this one.
        var unfinished = target + ".tmp";
        File.Delete(unfinished);
        using (var reader = new SqliteConnection(new SqliteConnectionStringBuilder { DataSource = source, Mode = SqliteOpenMode.ReadOnly, Pooling = false }.ToString()))
        using (var writer = new SqliteConnection(new SqliteConnectionStringBuilder { DataSource = unfinished, Pooling = false }.ToString()))
        {
            reader.Open();
            reader.BackupDatabase(writer);
        }

        File.Move(unfinished, target);
    }

    /// <summary>Which changes to older chats are done.</summary>
    public long Version
    {
        get => Query("PRAGMA user_version", row => row.GetInt64(0))[0];
        set => Run($"PRAGMA user_version = {value}");
    }

    public List<Chat> List() => Query("SELECT data FROM chat", Read<Chat>);

    public Chat? Get(string id) => Query("SELECT data FROM chat WHERE id = $id", Read<Chat>, ("$id", id)) is [var chat, ..] ? chat : null;

    /// <summary>The chats in which the player or the answer said this.</summary>
    public List<string> Search(string words) => words.Trim().Length == 0 ? [] : Query(
        """
        SELECT DISTINCT json_quote(chat_id) FROM message, json_each(message.content, '$.parts') AS part
        WHERE json_extract(part.value, '$.type') = 'text' AND instr(lower(json_extract(part.value, '$.text')), lower($words)) > 0
        """,
        Read<string>,
        ("$words", words.Trim()));

    public void Save(Chat chat) => Run(
        "INSERT INTO chat (id, data) VALUES ($id, $data) ON CONFLICT (id) DO UPDATE SET data = excluded.data",
        ("$id", chat.Id),
        ("$data", JsonSerializer.Serialize(chat, Json)));

    public void Delete(string id)
    {
        foreach (var message in Messages(id))
            DeleteFiles(message.Parts);
        Run("DELETE FROM chat WHERE id = $id", ("$id", id));
    }

    public List<ChatMessage> Messages(string chatId) => Query(
        "SELECT id, content, items FROM message WHERE chat_id = $chat ORDER BY position",
        row => new ChatMessage(
            row.GetString(0),
            JsonNode.Parse(row.GetString(1))!.AsObject(),
            row.IsDBNull(2) ? null : JsonNode.Parse(row.GetString(2))!.AsArray()),
        ("$chat", chatId));

    /// <summary>Adds a message to the end, or replaces the one with the same ID where it is.</summary>
    public void Save(string chatId, ChatMessage message) => Run(
        """
        INSERT INTO message (chat_id, id, position, content, items)
        VALUES ($chat, $id, (SELECT COALESCE(MAX(position), 0) + 1 FROM message WHERE chat_id = $chat), $content, $items)
        ON CONFLICT (chat_id, id) DO UPDATE SET content = excluded.content, items = excluded.items
        """,
        ("$chat", chatId),
        ("$id", message.Id),
        ("$content", message.Content.ToJsonString()),
        ("$items", message.Items?.ToJsonString()));

    public void DeleteMessage(string chatId, ChatMessage message)
    {
        DeleteFiles(message.Parts);
        Run("DELETE FROM message WHERE chat_id = $chat AND id = $id", ("$chat", chatId), ("$id", message.Id));
    }

    /// <summary>Keeps a file and returns its address on our own server.</summary>
    public string SaveFile(byte[] data, string mediaType)
    {
        var name = $"{Guid.NewGuid():N}.{Extension(mediaType)}";
        File.WriteAllBytes(Path.Combine(files, name), data);
        return $"/files/{name}";
    }

    /// <summary>Finds a file by its address. Returns null for anything that isn't one of ours.</summary>
    public string? FindFile(string? url)
    {
        if (url?.StartsWith("/files/", StringComparison.Ordinal) != true)
            return null;
        var name = url["/files/".Length..];
        var path = Path.Combine(files, name);
        return name == Path.GetFileName(name) && name.IndexOfAny(['\\', ':']) < 0 && File.Exists(path) ? path : null;
    }

    /// <summary>Only these are opened by the browser. Anything else is shown as text.</summary>
    private static string Extension(string mediaType) => mediaType switch
    {
        "image/png" => "png",
        "image/jpeg" => "jpg",
        "image/webp" => "webp",
        "image/gif" => "gif",
        "application/pdf" => "pdf",
        _ => "txt",
    };

    /// <summary>Deletes what the player attached to a message, and the pictures that tools took for it.</summary>
    public void DeleteFiles(IEnumerable<JsonNode?> parts)
    {
        foreach (var part in parts)
        {
            if ((FindFile((string?)part?["url"]) ?? FindFile((string?)part?["picture"])) is { } path)
                File.Delete(path);
        }
    }

    private static T Read<T>(SqliteDataReader row) => JsonSerializer.Deserialize<T>(row.GetString(0), Json)!;

    private void Run(string sql, params (string Name, object? Value)[] values)
    {
        using var database = Open();
        using var command = Command(database, sql, values);
        command.ExecuteNonQuery();
    }

    private List<T> Query<T>(string sql, Func<SqliteDataReader, T> read, params (string Name, object? Value)[] values)
    {
        using var database = Open();
        using var command = Command(database, sql, values);
        using var reader = command.ExecuteReader();
        var rows = new List<T>();
        while (reader.Read())
            rows.Add(read(reader));
        return rows;
    }

    private SqliteConnection Open()
    {
        var database = new SqliteConnection(connection);
        database.Open();
        return database;
    }

    private static SqliteCommand Command(SqliteConnection database, string sql, (string Name, object? Value)[] values)
    {
        var command = database.CreateCommand();
        command.CommandText = sql;
        foreach (var (name, value) in values)
            command.Parameters.AddWithValue(name, value ?? DBNull.Value);
        return command;
    }
}
