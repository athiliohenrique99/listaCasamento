import Countdown from "./Countdown.jsx";

function formatLongDateBR(date) {
  try {
    return new Intl.DateTimeFormat("pt-BR", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }).format(date);
  } catch {
    return date.toLocaleString();
  }
}

export default function Hero({ coupleNames, weddingDate, heroImage, locationName }) {
  return (
    <header className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img
          src={heroImage}
          alt=""
          className="h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-wedding-ivory" />
      </div>

      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5">
        <a href="#topo" className="text-sm font-semibold tracking-wide text-white/90">
          RSVP
        </a>
        <div className="flex items-center gap-4 text-sm text-white/85">
          <a className="transition hover:text-white" href="#sobre">
            Sobre
          </a>
          <a className="transition hover:text-white" href="#contagem">
            Contagem
          </a>
          <a className="transition hover:text-white" href="#rsvp">
            Confirmar
          </a>
          <a className="transition hover:text-white" href="#local">
            Local
          </a>
        </div>
      </nav>

      <div id="topo" className="mx-auto w-full max-w-6xl px-4 pb-14 pt-10 md:pb-20 md:pt-14">
        <div className="fade-in rounded-3xl glass ring p-6 md:p-10">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-wedding-ink/70">
            Convite para o nosso casamento
          </p>
          <h1 className="font-serif mt-3 text-4xl font-semibold leading-tight text-wedding-ink md:text-6xl">
            {coupleNames}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-wedding-ink/80 md:text-base">
            {formatLongDateBR(weddingDate)} • {locationName}
          </p>

          <div className="mt-7 grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
            <div className="fade-in fade-in-delay-1">
              <Countdown compact targetDate={weddingDate} />
            </div>
            <div className="fade-in fade-in-delay-2 flex flex-wrap gap-3">
              <a
                href="#rsvp"
                className="inline-flex items-center justify-center rounded-xl bg-wedding-ink px-5 py-3 text-sm font-semibold text-wedding-ivory transition hover:opacity-90"
              >
                Confirmar presença
              </a>
              <a
                href="#local"
                className="inline-flex items-center justify-center rounded-xl border border-wedding-gold/30 bg-white px-5 py-3 text-sm font-semibold text-wedding-ink transition hover:bg-wedding-sand/40"
              >
                Ver local
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

