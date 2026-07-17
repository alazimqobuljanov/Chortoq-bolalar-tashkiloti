import ApplicationForm from "./ApplicationForm";

export default function ApplicationSection() {
  return (
    <section id="ariza" className="bg-paper py-24">
      <div className="shell">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Ariza</span>
          <h2 className="mt-5 font-display text-3xl font-extrabold text-ink sm:text-4xl">
            Bolalar Harakatiga qo&apos;shiling
          </h2>
          <p className="mt-4 text-ink-soft">
            3 qadamda arizangizni to&apos;ldiring — biz tez orada siz bilan
            bog&apos;lanamiz.
          </p>
        </div>

        <div className="mt-14">
          <ApplicationForm />
        </div>
      </div>
    </section>
  );
}
