import { Activity, useEffect, useState } from "react";

import { openLinksInPage, useSearch } from "@/lib/router";
import { RaidMode } from "@/raid/raid-mode";
import { CharacterProvider } from "./character-card";
import { Workspace } from "./workspace";

/** The chat, and Raid Mode over it. The chat stays as it was, with what the player has typed. */
export function App() {
  const search = useSearch();
  const raid = search.get("mode") === "raid";
  const [chatSearch, setChatSearch] = useState(() => (raid ? new URLSearchParams() : search));
  if (!raid && chatSearch !== search) setChatSearch(search);
  useEffect(openLinksInPage, []);

  return (
    <CharacterProvider>
      <Activity mode={raid ? "hidden" : "visible"}>
        <Workspace search={raid ? chatSearch : search} />
      </Activity>
      {raid ? <RaidMode chatHref={`/?${chatSearch}`} /> : null}
    </CharacterProvider>
  );
}
