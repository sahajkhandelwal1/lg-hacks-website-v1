"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { TurtleMark } from "@/components/site/turtle-mark";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

const links = [
  { href: "#sponsors", label: "Sponsors" },
  { href: "#prizes", label: "Prizes" },
  { href: "#day", label: "The day" },
  { href: "#details", label: "Details" },
  { href: "#faq", label: "FAQ" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      // Switch to the dark bar while a dark scene sits under it.
      const under = [...document.querySelectorAll<HTMLElement>("[data-nav=dark]")].some(
        (el) => {
          const r = el.getBoundingClientRect();
          return r.top <= 24 && r.bottom >= 24;
        },
      );
      setDark(under);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const signUp = site.registrationUrl ?? site.links.discord;
  const signUpLabel = site.registrationUrl ? "Register" : "Join the Discord";

  return (
    <header
      data-tone={dark ? "dark" : "light"}
      className={cn(
        "fixed inset-x-0 top-0 z-40 backdrop-blur-xl backdrop-saturate-150 transition-[background-color,color,box-shadow] duration-300",
        dark ? "bg-night/75 text-paper" : "bg-paper/75 text-ink",
        scrolled && !dark && "shadow-[0_1px_0_var(--color-border)]",
      )}
    >
      <div className="frame flex h-12 items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-2 text-[15px] font-semibold tracking-[-0.01em]">
          <TurtleMark className="size-6" />
          LG Hacks
        </a>

        <nav aria-label="Sections" className="max-md:hidden">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="px-3 py-2 text-[13px] opacity-75 transition-opacity hover:opacity-100"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={signUp}
            className={cn(
              "pill h-8 px-3.5 text-[13px] max-sm:hidden",
              dark ? "pill-light" : "pill-ink",
            )}
          >
            {signUpLabel}
          </a>

          <Drawer>
            <DrawerTrigger
              className={cn(
                "grid size-10 place-items-center rounded-full md:hidden",
                dark ? "hover:bg-paper/10" : "hover:bg-cloud",
              )}
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </DrawerTrigger>
            <DrawerContent className="bg-paper px-6 pb-8 text-ink">
              <div className="flex items-center justify-between pt-4">
                <DrawerTitle className="text-lg font-semibold">
                  LG Hacks
                </DrawerTitle>
                <DrawerClose
                  className="grid size-10 place-items-center rounded-full hover:bg-cloud"
                  aria-label="Close menu"
                >
                  <X className="size-5" />
                </DrawerClose>
              </div>
              <ul className="mt-4">
                {links.map((l) => (
                  <li key={l.href} className="border-b border-border">
                    <DrawerClose asChild>
                      <a href={l.href} className="block py-3.5 text-2xl font-semibold tracking-[-0.02em]">
                        {l.label}
                      </a>
                    </DrawerClose>
                  </li>
                ))}
              </ul>
              <a href={signUp} className="pill pill-ink mt-6 w-full">
                {signUpLabel}
              </a>
            </DrawerContent>
          </Drawer>
        </div>
      </div>
    </header>
  );
}
