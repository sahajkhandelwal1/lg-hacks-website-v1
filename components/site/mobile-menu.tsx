"use client";

import { useState } from "react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

type MobileMenuProps = {
  links: { href: string; label: string }[];
  discordUrl: string;
};

/** Phone-sized navigation: a full-height blue panel that slides in. */
export function MobileMenu({ links, discordUrl }: MobileMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="heading border-2 px-3 py-1.5 text-lg md:hidden">
        Menu
      </SheetTrigger>
      <SheetContent
        side="right"
        showCloseButton={false}
        className="flood-blue w-full max-w-none border-0 bg-blue p-6 text-base text-paper shadow-none data-[side=right]:w-full data-[side=right]:border-l-0 data-[side=right]:sm:max-w-none"
      >
        <div className="flex items-center justify-between">
          <SheetTitle className="font-display text-2xl leading-none font-extrabold text-paper">
            Menu
          </SheetTitle>
          <SheetClose className="heading border-2 px-3 py-1.5 text-lg">
            Close
          </SheetClose>
        </div>
        <SheetDescription className="sr-only">
          Jump to a section of the page.
        </SheetDescription>

        <nav aria-label="Sections" className="mt-8">
          <ul className="border-t-2">
            {links.map((link) => (
              <li key={link.href} className="border-b-2">
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="display block py-4 text-5xl"
                  style={{ "--wdth": 70 } as React.CSSProperties}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href={discordUrl} className="button-ink mt-10 self-start">
          Join the Discord
        </a>
      </SheetContent>
    </Sheet>
  );
}
