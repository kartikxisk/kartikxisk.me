"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/data/site";

const links = [
  { label: "Work", href: "/#work" },
  { label: "What I take on", href: "/#services" },
  { label: "For recruiters", href: "/recruiters" },
];

/** Sits on the night sky of whichever page opens with it. */
export const Nav = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="absolute inset-x-0 top-0 z-40 text-chalk">
      <nav aria-label="Main" className="wrap flex h-20 items-center justify-between">
        <Link href="/" className="font-display text-lg font-medium">
          {siteConfig.name}
        </Link>
        <div className="hidden items-center gap-8 text-chalk-2 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="transition-colors duration-150 hover:text-chalk">
              {link.label}
            </Link>
          ))}
          <Link
            href="/#brief"
            className="flex h-10 items-center rounded-lg border border-chalk/10 bg-night-3 px-4 text-chalk transition-colors duration-150 hover:bg-[#28333a]"
          >
            Send a brief
          </Link>
        </div>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((v) => !v)}
          className="-mr-3 flex size-11 items-center justify-center md:hidden"
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? <X aria-hidden strokeWidth={1.5} className="size-5" /> : <Menu aria-hidden strokeWidth={1.5} className="size-5" />}
        </button>
      </nav>
      <div id="menu" hidden={!open} className="wrap md:hidden">
        <ul className="rise rounded-xl border border-chalk/10 bg-night-2 p-1 shadow-[0_16px_48px_rgb(0_0_0/0.5)]">
          {[...links, { label: "Send a brief", href: "/#brief" }].map((link) => (
            <li key={link.href}>
              <Link href={link.href} onClick={() => setOpen(false)} className="flex h-12 items-center rounded-lg px-4">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};
