export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-16 pb-24">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(circle at 8% 8%, rgba(47,168,100,.07), transparent 32%), radial-gradient(circle at 92% 18%, rgba(201,154,60,.08), transparent 30%)",
        }}
        aria-hidden
      />

      <div className="shell grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="eyebrow">
            <span aria-hidden>🟡</span> O&apos;zbekiston Bolalar Tashkiloti · Chortoq
            tumani sardorlari
          </span>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
            Har bir bola o&apos;z{" "}
            <span className="text-green">yo&apos;nalishini</span> shu yerda
            topadi
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            Ilm-fan, sport, san&apos;at va IT yo&apos;nalishlarida tuman
            yoshlarini birlashtiramiz. Qiziqishingizni aniqlang va
            loyihalarimizda ishtirok eting.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#test"
              className="rounded-full bg-gold px-7 py-4 text-[15px] font-bold text-green-deep shadow-lg shadow-gold/20 transition-transform hover:scale-[1.03]"
            >
              ⚡ Qiziqishimni aniqlash
            </a>
            <a
              href="#ariza"
              className="rounded-full border-2 border-sage-line bg-paper px-7 py-4 text-[15px] font-bold text-ink transition-colors hover:border-green"
            >
              Ariza topshirish
            </a>
          </div>

          <dl className="mt-12 flex flex-wrap gap-8 border-t border-sage-line pt-8">
            {[
              ["8", "Yo'nalish"],
              ["100+", "Tadbir"],
              ["10000+", "Yoshlar"],
            ].map(([value, label]) => (
              <div key={label} className="border-l-2 border-green pl-4">
                <dt className="sr-only">{label}</dt>
                <dd className="font-display text-3xl font-extrabold text-green-deep">
                  {value}
                </dd>
                <dd className="text-sm text-ink-soft">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto grid h-[380px] w-[380px] place-items-center">
          <div
            className="absolute inset-0 rounded-full border border-dashed border-green/30"
            aria-hidden
          />
          <div
            className="flex h-40 w-40 items-center justify-center rounded-full text-6xl shadow-2xl"
            style={{
              background: "radial-gradient(circle at 35% 30%, #2FA864, #143C2B)",
            }}
            aria-hidden
          >
            🌿
          </div>
          <span className="absolute left-2 top-4 rounded-full bg-paper px-4 py-2 text-sm font-bold shadow-md">
            🏆 100+ tadbir
          </span>
          <span className="absolute bottom-6 right-0 rounded-full bg-paper px-4 py-2 text-sm font-bold shadow-md">
            ✨ 8 yo&apos;nalish
          </span>
        </div>
      </div>
    </section>
  );
}
