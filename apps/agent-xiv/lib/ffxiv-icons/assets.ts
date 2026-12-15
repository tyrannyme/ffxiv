import rawRaidManifest from "../raid-mode/generated/raid-assets.json";

export type FfxivIconAssetKind = "game" | "raid" | "duty";

export type ResolvedFfxivIconAsset = {
  id: string;
  kind: FfxivIconAssetKind;
  path: string;
  width: number;
  height: number;
};

const DUTY_ICON_PATHS = {
  "duty:dungeon": "/icons/ffxiv/duties/dungeon.png",
  "duty:high-end-duty": "/icons/ffxiv/duties/high-end-duty.png",
  "duty:raid": "/icons/ffxiv/duties/raid.png",
  "duty:trial": "/icons/ffxiv/duties/trial.png",
  "duty:ultimate": "/icons/ffxiv/duties/ultimate.png",
} as const;

type RaidAsset = {
  id: string;
  path: string;
  width: number;
  height: number;
};

const raidAssets = new Map(
  (rawRaidManifest.assets as readonly RaidAsset[]).map((asset) => [asset.id, asset]),
);

export type DutyIconAssetId = keyof typeof DUTY_ICON_PATHS;

export function resolveFfxivIconAsset(assetId: string): ResolvedFfxivIconAsset | undefined {
  const gameMatch = /^game:([1-9]\d{0,5})$/.exec(assetId);
  if (gameMatch) {
    const iconId = Number(gameMatch[1]);
    const folder = String(Math.floor(iconId / 1_000) * 1_000).padStart(6, "0");
    const file = String(iconId).padStart(6, "0");
    return {
      id: assetId,
      kind: "game",
      path: `/icons/ffxiv/${folder}/${file}.png`,
      width: 80,
      height: 80,
    };
  }

  const raidAsset = raidAssets.get(assetId);
  if (raidAsset) {
    return {
      id: raidAsset.id,
      kind: "raid",
      path: raidAsset.path,
      width: raidAsset.width,
      height: raidAsset.height,
    };
  }

  if (Object.hasOwn(DUTY_ICON_PATHS, assetId)) {
    return {
      id: assetId,
      kind: "duty",
      path: DUTY_ICON_PATHS[assetId as DutyIconAssetId],
      width: 64,
      height: 64,
    };
  }

  return undefined;
}
