import * as React from "react";
import { Send } from "lucide-react";

import { Button, type buttonVariants } from "@/components/ui/button";
import type { VariantProps } from "class-variance-authority";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

type TelegramButtonProps = {
  size?: VariantProps<typeof buttonVariants>["size"];
  variant?: VariantProps<typeof buttonVariants>["variant"];
  label?: string;
  showIcon?: boolean;
  className?: string;
};

export function TelegramButton({
  size = "default",
  variant = "default",
  label = "Написать в Telegram",
  showIcon = true,
  className,
}: TelegramButtonProps) {
  return (
    <Button
      render={
        <a
          href={siteConfig.social.telegram.href}
          target="_blank"
          rel="noopener noreferrer"
        />
      }
      size={size}
      variant={variant}
      className={cn(className)}
      aria-label={label}
    >
      {showIcon ? <Send className="size-4" aria-hidden /> : null}
      {label}
    </Button>
  );
}
