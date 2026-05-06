import * as React from "react";
import type { SimpleIcon as SimpleIconData } from "simple-icons";

import { cn } from "@/lib/utils";

type SimpleIconProps = Omit<React.SVGProps<SVGSVGElement>, "ref"> & {
  icon: SimpleIconData;
  title?: string;
};

export function SimpleIcon({
  icon,
  title,
  className,
  ...props
}: SimpleIconProps) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={title ?? icon.title}
      className={cn("size-4", className)}
      fill="currentColor"
      {...props}
    >
      <title>{title ?? icon.title}</title>
      <path d={icon.path} />
    </svg>
  );
}
