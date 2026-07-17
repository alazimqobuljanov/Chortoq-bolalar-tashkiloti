import Image from "next/image";
import { directions } from "@/lib/directions";

export default function Directions() {
  return (
    <section id="yonalishlar" className="bg-paper py-24">
      <div className="shell">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Yo&apos;nalishlar</span>
          <h2 className="mt-5 font-display text-3xl font-extrabold text-ink sm:text-4xl">
            Bolalar harakatining {directions.length} ta yo&apos;nalishi
          </h2>
          <p className="mt-4 text-ink-soft">
            Har bir yo&apos;nalish o&apos;quvchilarning qiziqishi,
            iste&apos;dodi va liderlik salohiyatini rivojlantirishga
            qaratilgan.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {directions.map((dir) => (
            <article
              key={dir.id}
              id={dir.id}
              className="group rounded-card border border-sage-line bg-paper p-7 transition-shadow hover:shadow-xl"
            >
              <div
                className="mb-5 grid h-14 w-14 place-items-center overflow-hidden rounded-2xl text-2xl"
                style={{ background: dir.iconBg }}
              >
                {dir.image ? (
                  <Image
                    src={dir.image}
                    alt={dir.title}
                    width={40}
                    height={40}
                    className="h-9 w-9 object-contain"
                  />
                ) : (
                  <span aria-hidden>{dir.icon}</span>
                )}
              </div>

              <h3 className="font-display text-lg font-bold text-ink">
                {dir.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {dir.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {dir.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-bg px-3 py-1 text-xs font-semibold text-ink-soft"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
