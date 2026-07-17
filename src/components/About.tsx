const POINTS = [
  "Bolalar va yoshlarni turli yo'nalishlardagi to'garaklar, loyihalar hamda tashabbuslarga jalb qilamiz.",
  "Hududlarda ma'naviy-ma'rifiy, sport, ijodiy va innovatsion tadbirlarni muntazam tashkil etamiz.",
  "Har bir ishtirokchining qiziqishi va salohiyatiga mos yo'nalishni tanlashiga ko'maklashamiz.",
  "Faol yoshlarni tuman, viloyat va respublika miqyosidagi tanlov hamda loyihalarda ishtirok etishga yo'naltiramiz.",
];

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="shell grid gap-14 lg:grid-cols-2">
        <div>
          <span className="eyebrow">Tashkilot haqida</span>
          <h2 className="mt-5 font-display text-3xl font-extrabold text-ink sm:text-4xl">
            Yoshlar salohiyatini rivojlantirish maskani
          </h2>

          <ul className="mt-8 space-y-5">
            {POINTS.map((point, i) => (
              <li key={point} className="flex gap-4">
                <span className="font-display text-lg font-bold text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-ink-soft">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <blockquote className="flex flex-col justify-center rounded-card bg-green-deep p-10 text-white">
          <p className="font-display text-xl leading-relaxed">
            &ldquo;Bolalar Harakati — bu har bir bolaning iste&apos;dodi,
            tashabbusi va salohiyatini ro&apos;yobga chiqarishga xizmat
            qiluvchi zamonaviy yoshlar harakati.&rdquo;
          </p>
          <cite className="mt-6 block text-sm not-italic text-white/70">
            — O&apos;zbekiston Bolalar Harakati
          </cite>
        </blockquote>
      </div>
    </section>
  );
}
