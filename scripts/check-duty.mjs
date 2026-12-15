// A new build reloads Agent XIV Dev in the running game, so it waits until the player has left the duty.
for (let port = 7415; port < 7515; port += 10) {
  const now = await fetch(`http://127.0.0.1:${port}/api/raid/now`)
    .then((response) => response.json())
    .catch(() => undefined);
  if (now?.duty?.inDuty) {
    console.error(`The player is in ${now.duty.name}. Build again when they are out.`);
    process.exit(1);
  }
}
