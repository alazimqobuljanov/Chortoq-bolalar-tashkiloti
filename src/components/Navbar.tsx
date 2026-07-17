"use client";

import { useState } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { href: "#home", label: "Bosh sahifa" },
  { href: "#yonalishlar", label: "Yo'nalishlar" },
  { href: "#test", label: "Test" },
  { href: "#ariza", label: "Ariza" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      aria-label="Asosiy navigatsiya"
      className="sticky top-0 z-40 border-b border-sage-line bg-paper/90 backdrop-blur"
    >
      <div className="shell flex h-[72px] items-center justify-between">
        <Link href="#home" className="flex items-center gap-3">
          <span
            className="flex h-11 w-11 items-center justify-center rounded-2xl text-2xl"
            style={{ background: "linear-gradient(135deg,#1F7A4D,#143C2B)" }}
            aria-hidden
          >
            🌿
          </span>
          <span className="leading-tight">
            <span className="block font-display text-[15px] font-bold text-green-deep">
              Bolalar Harakati
            </span>
            <span className="block text-xs text-ink-soft">
              Chortoq tumani
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-[15px] font-semibold text-ink-soft transition-colors hover:text-green-deep"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/admin"
            className="rounded-full border border-sage-line px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:border-green"
          >
            👤 Kirish
          </Link>
          <a
            href="#ariza"
            className="rounded-full bg-green-deep px-5 py-2.5 text-sm font-bold text-white transition-transform hover:scale-[1.03]"
          >
            Ariza topshirish
          </a>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-lg border border-sage-line md:hidden"
          aria-label="Menyuni ochish/yopish"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span aria-hidden>{open ? "✕" : "☰"}</span>
        </button>
      </div>

      {open && (
        <ul
          id="mobile-nav"
          className="flex flex-col gap-1 border-t border-sage-line bg-paper px-4 py-3 md:hidden"
        >
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-3 text-[15px] font-semibold text-ink hover:bg-bg"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="mt-2 flex gap-2">
            <Link
              href="/admin"
              className="flex-1 rounded-full border border-sage-line px-4 py-2.5 text-center text-sm font-bold"
            >
              👤 Kirish
            </Link>
            <a
              href="#ariza"
              onClick={() => setOpen(false)}
              className="flex-1 rounded-full bg-green-deep px-4 py-2.5 text-center text-sm font-bold text-white"
            >
              Ariza topshirish
            </a>
          </li>
        </ul>
      )}
    </nav>
  );
}
