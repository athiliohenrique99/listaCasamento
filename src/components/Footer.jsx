export default function Footer({ coupleNames }) {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-wedding-gold/15 bg-white/40">
      <div className="mx-auto w-full max-w-6xl px-4 py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-serif text-xl font-semibold text-wedding-ink">
              {coupleNames}
            </p>
            <p className="mt-1 text-sm text-wedding-ink/65">
              Obrigado por fazer parte da nossa história.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 text-sm">
            <a className="text-wedding-ink/75 transition hover:text-wedding-ink" href="#sobre">
              Sobre
            </a>
            <a className="text-wedding-ink/75 transition hover:text-wedding-ink" href="#contagem">
              Contagem
            </a>
            <a className="text-wedding-ink/75 transition hover:text-wedding-ink" href="#rsvp">
              Confirmar
            </a>
            <a className="text-wedding-ink/75 transition hover:text-wedding-ink" href="#local">
              Local
            </a>
          </div>
        </div>

        <p className="mt-8 text-xs text-wedding-ink/55">
          © {year} • RSVP do casamento • Feito com React + Vite
        </p>
      </div>
    </footer>
  );
}

