"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { ChevronDown } from "lucide-react";
import type { NavEntry } from "@/lib/site-nav";
import { cn } from "@/lib/utils";

const item =
  "flex h-11 items-center gap-1 rounded-full px-3.5 font-heading text-sm font-semibold text-foreground transition-colors hover:bg-primary-soft hover:text-primary data-popup-open:bg-primary-soft data-popup-open:text-primary focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function DesktopNav({ entries, label }: { entries: NavEntry[]; label: string }) {
  const pathname = usePathname();
  return (
    <NavigationMenu.Root aria-label={label} className="hidden lg:block">
      <NavigationMenu.List className="flex items-center gap-0.5">
        {entries.map((e) =>
          "links" in e ? (
            <NavigationMenu.Item key={e.label}>
              <NavigationMenu.Trigger
                className={cn(item, e.links.some((l) => isActive(pathname, l.href)) && "text-primary")}
              >
                {e.label}
                <NavigationMenu.Icon className="transition-transform duration-200 data-popup-open:rotate-180">
                  <ChevronDown aria-hidden className="size-4" />
                </NavigationMenu.Icon>
              </NavigationMenu.Trigger>
              <NavigationMenu.Content className="p-2">
                <ul className={cn("grid gap-1", e.links.length > 4 ? "w-80 grid-cols-2" : "w-56")}>
                  {e.links.map((l) => (
                    <li key={l.href}>
                      <NavigationMenu.Link
                        render={<NextLink href={l.href} />}
                        aria-current={pathname === l.href ? "page" : undefined}
                        className="flex min-h-11 items-center rounded-xl px-3 text-sm font-semibold hover:bg-primary-soft hover:text-primary aria-[current=page]:bg-primary-soft aria-[current=page]:text-primary"
                      >
                        {l.label}
                      </NavigationMenu.Link>
                    </li>
                  ))}
                </ul>
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          ) : (
            <NavigationMenu.Item key={e.href}>
              <NavigationMenu.Link
                render={<NextLink href={e.href} />}
                aria-current={pathname === e.href ? "page" : undefined}
                className={cn(item, isActive(pathname, e.href) && "text-primary")}
              >
                {e.label}
              </NavigationMenu.Link>
            </NavigationMenu.Item>
          ),
        )}
      </NavigationMenu.List>
      <NavigationMenu.Portal>
        <NavigationMenu.Positioner sideOffset={8} collisionPadding={16} className="z-50">
          <NavigationMenu.Popup className="rounded-2xl bg-background shadow-xl ring-1 shadow-primary/10 ring-border transition-[opacity,transform] duration-150 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
            <NavigationMenu.Viewport />
          </NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </NavigationMenu.Portal>
    </NavigationMenu.Root>
  );
}
