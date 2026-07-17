const LINKS = [
  { href: "#home", label: "Bosh sahifa" },
  { href: "#yonalishlar", label: "Yo'nalishlar" },
  { href: "#test", label: "Test" },
  { href: "#ariza", label: "Ariza" },
];

export default function Footer() {
  return (
    <footer className="bg-green-deep py-16 text-white">
      <div className="shell grid gap-10 sm:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 font-display text-lg font-bold">
            <span aria-hidden>🌿</span> Bolalar Harakati
          </div>
          <p className="mt-3 max-w-xs text-sm text-white/60">
            O&apos;zbekiston Bolalar Tashkiloti Chortoq tumani filiali —
            yoshlar salohiyatini rivojlantirish maskani.
          </p>
        </div>

        <nav aria-label="Sahifa havolalari">
          <div className="text-sm font-bold uppercase tracking-wide text-white/50">
            Havolalar
          </div>
          <ul className="mt-4 space-y-2">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-white/80 hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <div className="text-sm font-bold uppercase tracking-wide text-white/50">
            Aloqa
          </div>
          <ul className="mt-4 space-y-2 text-white/80">
            <li>📍 Chortoq tumani, Namangan viloyati</li>
            <li>📞 +998 90 000 00 00</li>
            <li>✉️ info@bolalarharakati-chortoq.uz</li>
          </ul>
        </div>
      </div>

      <div className="shell mt-12 border-t border-white/10 pt-6 text-sm text-white/50">
        © {new Date().getFullYear()} Bolalar Harakati — Chortoq tumani.
        Barcha huquqlar himoyalangan.
      </div>
    </footer>
  );
}
