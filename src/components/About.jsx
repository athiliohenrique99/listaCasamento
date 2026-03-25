export default function About({ text }) {
  return (
    <div className="mt-10 fade-in fade-in-delay-1 rounded-3xl bg-white/70 ring p-6 md:mt-12 md:p-10">
      <h2 className="font-serif text-2xl font-semibold text-wedding-ink md:text-3xl">
        Sobre
      </h2>
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-wedding-ink/80 md:text-base">
        {text}
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href="#rsvp"
          className="inline-flex items-center justify-center rounded-xl bg-wedding-ink px-4 py-2 text-sm font-semibold text-wedding-ivory transition hover:opacity-90"
        >
          Confirmar presença
        </a>
        <a
          href="#local"
          className="inline-flex items-center justify-center rounded-xl border border-wedding-gold/30 bg-white px-4 py-2 text-sm font-semibold text-wedding-ink transition hover:bg-wedding-sand/40"
        >
          Ver local
        </a>
      </div>
    </div>
  );
}

