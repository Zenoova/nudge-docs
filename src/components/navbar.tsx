import Link from "next/link";

import { ProjectSwitcher } from "@/components/project-switcher";
import { ZenoovaMark } from "@/components/zenoova-mark";
import { nav, site } from "@/lib/site";

/** The navbar of the Zenoova sites: the mark of the company, a slash, the switcher of its projects, then the links. */
export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-background/80 backdrop-blur-xl has-data-[state=open]:bg-background">
      <div className="mx-auto flex h-(--nav) max-w-(--page) items-center gap-1 px-2 sm:px-5">
        <a href={site.company.url} aria-label={site.company.name} className="grid h-9 shrink-0 place-items-center rounded-lg px-1.5 transition-colors hover:bg-muted max-[22.5rem]:px-0.5 sm:px-2">
          <ZenoovaMark className="h-[1.15rem] w-auto" />
        </a>
        <span className="text-xl font-light text-line select-none max-[22.5rem]:hidden" aria-hidden="true">
          /
        </span>
        <ProjectSwitcher />
        <nav className="ml-auto flex shrink-0 items-center" aria-label="Main">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-lg px-1.5 py-1.5 text-[0.8125rem] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground max-[22.5rem]:px-1 max-[22.5rem]:text-xs sm:px-3 sm:text-sm">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
