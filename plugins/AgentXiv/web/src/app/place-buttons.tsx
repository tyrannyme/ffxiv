import { FlagButton } from "./flag-button";
import type { Place } from "./place-map";
import { TeleportButton } from "./teleport-button";

/** How to get to a place on a card. */
export function PlaceButtons({ place }: Readonly<{ place: Place }>) {
  return (
    <>
      {place.near === "here" ? <b>You’re here.</b> : <FlagButton place={place} />}
      {place.aetheryte && !place.near ? (
        <TeleportButton id={`${place.aetheryte}`}>Teleport</TeleportButton>
      ) : null}
    </>
  );
}
