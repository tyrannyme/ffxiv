using System;
using System.Collections.Generic;
using System.Linq;
using AgentXiv.Game.Diary;

namespace AgentXiv.DevHost;

/// <summary>What the made-up character did lately. It goes through the real writer, so it looks as the real diary does.</summary>
internal static class MadeUpDiary
{
    private const uint Dragoon = 22;
    private const uint Carpenter = 8;

    private const uint Skydeep = 829;
    private const uint Strayborough = 981;
    private const uint BlackCat = 985;
    private const uint SolutionNine = 1186;

    public static void Write(DiaryStore store)
    {
        if (store.List(DateTimeOffset.UnixEpoch, DateTimeOffset.MaxValue).Count > 0)
            return;
        var today = new DateTimeOffset(DateTime.Today);
        new Player(store, today.AddDays(-5).AddHours(21)) { Level = 94 }
            .Duty(BlackCat, 24, "Black Cat", 3).Wait(4).Duty(BlackCat, 18, "Black Cat", 2).Wait(4).Duty(BlackCat, 11, "Black Cat", 0, isCleared: true).Stop();
        new Player(store, today.AddDays(-3).AddHours(14)) { Level = 94, Crafter = 88 }.Wait(48).RiseCrafter(90).Wait(35).Earn(61_500).Stop();
        new Player(store, today.AddDays(-1).AddHours(20).AddMinutes(10)) { Level = 95 }
            .Wait(6).Duty(Strayborough, 21, "His Royal Headness Leonogg I", 0, isCleared: true).Wait(9).Quest(70441).Wait(7).Quest(70442).Wait(4).Rise(96)
            .Wait(5).Duty(Skydeep, 47, "Feather Ray", 2, isCleared: true).Rise(97).Wait(18).Note(EntryKind.Mount, 327).Wait(14).Quest(70443).Wait(8).Quest(70444).Wait(6).Quest(70445).Wait(22).Earn(184_000).Wait(14).Stop();
    }

    private sealed class Player(DiaryStore store, DateTimeOffset now)
    {
        private readonly DiaryWriter writer = new(store);
        private long gil = 1_658_300;

        public int Level { get; set; }
        public int Crafter { get; set; } = 88;

        public Player Wait(int minutes) => Pass(minutes, 0);

        public Player Duty(uint duty, int minutes, string boss, int wipes, bool isCleared = false)
        {
            for (var pull = 0; pull <= wipes; pull++)
            {
                Pass(minutes / (wipes + 1), duty, boss);
                if (pull < wipes)
                    writer.Wipe();
            }

            if (isCleared)
                writer.Clear(duty);
            return Pass(1, 0);
        }

        public Player Rise(int level)
        {
            Level = level;
            return Wait(1);
        }

        public Player RiseCrafter(int level)
        {
            Crafter = level;
            return Wait(1);
        }

        public Player Earn(long more)
        {
            gil += more;
            return Wait(1);
        }

        public Player Quest(uint quest) => Note(EntryKind.Quest, quest);

        public Player Note(EntryKind kind, uint what)
        {
            writer.Note(kind, what, now);
            return this;
        }

        public void Stop() => writer.Close();

        private Player Pass(int minutes, uint duty, string? enemy = null)
        {
            for (var step = 0; step < minutes * 6; step++, now += TimeSpan.FromSeconds(10))
            {
                var levels = new Dictionary<int, (uint, int)> { [4] = (Dragoon, Level), [7] = (Carpenter, Crafter) };
                writer.Look(new Glance("1", "Mossy Quill", levels, Dragoon, gil, SolutionNine, duty, enemy is not null && step > 2, enemy, 1000), now);
            }

            return this;
        }
    }
}
