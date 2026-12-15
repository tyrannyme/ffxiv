/** Somewhere in the game. `picture` is the zone's map, which is `size` coordinates wide. */
export type Place = {
  zone: string;
  x: number;
  y: number;
  picture?: string;
  size?: number;
  /** The nearest one, by its number. */
  aetheryte?: number;
};

/** The whole map at this width shows a few streets around the spot. */
const WIDTH = 1280;

/** A piece of the game's own map with the spot in the middle. */
export function PlaceMap({ className, place }: Readonly<{ className?: string; place: Place }>) {
  if (!place.picture || !place.size) return null;
  const at = (spot: number) => Math.round(((spot - 1) / (place.size ?? 1)) * WIDTH);
  return (
    <span
      aria-label={`Map of ${place.zone}, X ${place.x}, Y ${place.y}`}
      className={className}
      role="img"
    >
      <img
        alt=""
        className="place-map"
        loading="lazy"
        src={place.picture}
        style={{ height: WIDTH, marginLeft: -at(place.x), marginTop: -at(place.y), width: WIDTH }}
      />
      <span className="place-pin" />
    </span>
  );
}
