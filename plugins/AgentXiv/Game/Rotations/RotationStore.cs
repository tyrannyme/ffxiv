using System;
using System.IO;
using System.Linq;
using System.Security.Cryptography;
using System.Text.Encodings.Web;
using System.Text.Json;
using System.Text.Json.Serialization;

namespace AgentXiv.Game.Rotations;

/// <summary>Keeps rotations on the player's computer, one file each, because an answer in a chat only has the number of its card.</summary>
public sealed class RotationStore(string folder)
{
    private const int NumberLength = 10;

    private static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web)
    {
        DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingDefault,
        Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping,
    };

    private readonly string folder = Path.Combine(folder, "rotations");

    /// <summary>Its number comes from what is in it, so the same rotation is only there once.</summary>
    public string Save(Rotation rotation)
    {
        var text = JsonSerializer.SerializeToUtf8Bytes(rotation, Json);
        var number = Convert.ToHexStringLower(SHA256.HashData(text))[..NumberLength];
        var file = Path.Combine(folder, $"{number}.json");
        if (File.Exists(file))
            return number;
        Directory.CreateDirectory(folder);
        File.WriteAllBytes(file + ".new", text);
        File.Move(file + ".new", file, overwrite: true);
        return number;
    }

    /// <summary>Null when there is none, or when it can't be read.</summary>
    public Rotation? Find(string number)
    {
        if (number.Length != NumberLength || !number.All(char.IsAsciiHexDigitLower))
            return null;
        try
        {
            var file = Path.Combine(folder, $"{number}.json");
            return File.Exists(file) ? JsonSerializer.Deserialize<Rotation>(File.ReadAllBytes(file), Json) : null;
        }
        catch (JsonException)
        {
            return null;
        }
    }
}
