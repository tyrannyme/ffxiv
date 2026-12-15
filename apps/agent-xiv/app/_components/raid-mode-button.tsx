import { ChevronRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const RAID_FORWARD_TRANSITION = ["raid-forward"];

export function RaidModeButton({ href }: Readonly<{ href: string }>) {
  return (
    <Link
      aria-label="Enter Raid Mode"
      className={cn(buttonVariants({ size: "sm" }), "raid-mode-trigger min-h-11 md:min-h-7")}
      href={href}
      transitionTypes={RAID_FORWARD_TRANSITION}
    >
      <span
        aria-hidden="true"
        className="raid-mode-trigger-corner raid-mode-trigger-corner-start"
      />
      <Image
        alt=""
        className="size-5"
        data-icon="inline-start"
        height={20}
        src="/icons/threads/raid.png"
        width={20}
      />
      <span className="raid-mode-trigger-label">Raid Mode</span>
      <ChevronRightIcon aria-hidden="true" data-icon="inline-end" />
      <span aria-hidden="true" className="raid-mode-trigger-corner raid-mode-trigger-corner-end" />
    </Link>
  );
}
