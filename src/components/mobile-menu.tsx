"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { DropdownMenu } from "radix-ui";

import { nav } from "@/lib/site";

/** The links of the navbar on small screens, in a menu that drops under its button. */
export function MobileMenu() {
  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger className="ml-auto grid size-9 shrink-0 place-items-center rounded-lg text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60 data-[state=open]:bg-muted data-[state=open]:text-foreground sm:hidden">
        <Menu className="size-5" aria-hidden="true" />
        <span className="sr-only">Open the menu</span>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content align="end" sideOffset={6} className="z-50 min-w-44 rounded-xl border border-line bg-background p-1.5 shadow-lg animate-in fade-in-0 zoom-in-95">
          {nav.map((item) => (
            <DropdownMenu.Item key={item.href} asChild>
              <Link href={item.href} className="block rounded-lg px-3 py-2.5 text-sm text-foreground outline-none data-[highlighted]:bg-muted">
                {item.label}
              </Link>
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
