<p align="center"><img alt="XIV ntfy: your game, on your phone" src="banner.png" /></p>

# XIV ntfy

Get a notification on your phone when Final Fantasy XIV needs you, and answer it from the phone.

## What it tells you

- A duty pops. The notification repeats a few times and clears itself once you deal with it at your PC.
- A ready check, party invite, trade or meld request.
- Someone sends you a tell.
- You lost connection, or you're about to be kicked for being away.
- Your retainers are back, something sold on the market board, your party filled up, or your bags are full.

You only hear from it while the game is in the background, and most notifications stay quiet inside a duty. You can change both.

## Set it up

1. [Install the mod](../../README.md#install).
2. Install the free ntfy app on your phone, for [Android](https://play.google.com/store/apps/details?id=io.heckel.ntfy) or [iPhone](https://apps.apple.com/us/app/ntfy/id1625396347).
3. In the game, type `/ntfy`. Under **Topic** there's a long name that starts with `xiv-`. That's your private channel.
4. In the ntfy app, tap **+** and enter exactly that name.
5. Back in the game, press **Send test notification**. Your phone should buzz.
6. Press **Test phone button**, then press the button on your phone. A line in the game's chat tells you it worked.

Keep the topic name to yourself. Anyone who knows it can read your notifications.

## Buttons on your phone

Ready checks and party invites come with **Yes** and **No**. Other notifications can have quick replies, such as "On my way!" to your party or "Back in 10" to the friend who sent you a tell. You can write your own under **Reply buttons**.

A button works once, for 15 minutes, and only for the question it came with. Yes and No need the game in English.

## Choose what you hear about

Open `/ntfy` to turn each notification on or off, pick its icon, or make it louder. Priority 5 can get through Do Not Disturb.

Missing something? Open **Live feed**, do the thing in the game, and press **Notify me** next to it.

To send yourself a message, type `/ntfy` and some text. It works in macros too, so a long craft can tell you when it's done.

## Questions

**Can it accept a duty for me?** No. Getting pulled into a duty while you're away isn't fair to your party.

**Does it cost anything?** No. The mod, the ntfy app and the public ntfy server are free.

**Who can read my notifications?** They travel through the ntfy server, and anyone with your topic name can read them there. Turn off **Include player names and chat text** to send only what happened, without names or messages.

**Can I see them on my PC too?** Yes, turn on **Desktop notifications on this PC**. It's tested on Linux, but not yet on Windows or Mac.

**My phone stays silent.** Check that the topic in the app is exactly the one in `/ntfy`, and that the game isn't the window in front.

Want your own rules or your own ntfy server? [ADVANCED.md](ADVANCED.md) has the details. Something broken? [Tell us what happened](https://github.com/tyrannyme/ffxiv/issues/new).
