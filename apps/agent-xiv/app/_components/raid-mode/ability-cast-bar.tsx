import { cn } from "@/lib/utils";

export function AbilityCastBar({
  abilityName,
  alternateAbilityNames,
  followupAbilityNames,
  compact = false,
}: Readonly<{
  abilityName: string;
  alternateAbilityNames?: readonly string[];
  followupAbilityNames?: readonly string[];
  compact?: boolean;
}>) {
  const primaryCastNames = [abilityName, ...(alternateAbilityNames ?? [])].join(" / ");
  const castNames = [primaryCastNames, ...(followupAbilityNames ?? [])].join(" → ");

  return (
    <figure
      aria-label={`Cast: ${castNames}`}
      className={cn("raid-ability-cast", compact && "raid-ability-cast-compact")}
    >
      <span aria-hidden="true" className="raid-ability-cast-track" />
      <span className="raid-ability-cast-name">{castNames}</span>
    </figure>
  );
}
