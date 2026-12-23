import Image from "next/image";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

type RepoLensIconProps = Omit<
  ComponentProps<typeof Image>,
  "alt" | "height" | "src" | "width"
>;

export function RepoLensIcon({ className, ...props }: RepoLensIconProps) {
  return (
    <Image
      src="/repolens-icon.png"
      alt=""
      aria-hidden="true"
      width={700}
      height={598}
      className={cn("shrink-0 object-contain dark:invert", className)}
      {...props}
    />
  );
}
