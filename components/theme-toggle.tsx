"use client";

import { buttonVariants } from "fumadocs-ui/components/ui/button";
import { useTheme } from "fumadocs-ui/provider/base";
import { type ComponentProps, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

export function ThemeToggle({ className, ...props }: ComponentProps<"div">) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const isDark = resolvedTheme === "dark";
  const label = mounted
    ? isDark ? "切换为浅色主题" : "切换为深色主题"
    : "切换主题";

  return (
    <div {...props} className={cn("inline-flex shrink-0", className)}>
      <button
        type="button"
        aria-label={label}
        title={label}
        disabled={!mounted}
        onClick={() => setTheme(isDark ? "light" : "dark")}
        className={cn(
          buttonVariants({ variant: "ghost", size: "icon-sm" }),
          "size-8 text-fd-foreground [&_svg]:size-5",
        )}
      >
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 3v18M12 6l2.6-2.6M12 11l5.8-5.8M12 16l8-8M12 21l9-9" />
        </svg>
      </button>
    </div>
  );
}
