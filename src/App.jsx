import { useMemo, useState } from "react";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Countdown from "./components/Countdown.jsx";
import RSVPForm from "./components/RSVPForm.jsx";
import SuccessMessage from "./components/SuccessMessage.jsx";
import Footer from "./components/Footer.jsx";

const WEDDING = {
  coupleNames: "Ana & Bruno",
  dateISO: "2026-12-12T16:00:00-03:00",
  locationName: "Espaço Jardim das Flores",
  addressLine: "Av. Exemplo, 123 - Centro, Sua Cidade - UF",
  whatsappNumberE164: "5511999999999",
  heroImage:
    "https://images.unsplash.com/photo-1523438097201-d8b5e8b0045d?auto=format&fit=crop&w=2200&q=80",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Av.%20Paulista%201000%2C%20S%C3%A3o%20Paulo%20-%20SP&output=embed",
  aboutText:
    "Estamos muito felizes por compartilhar esse dia especial com você. Sua presença é o nosso melhor presente. Confirme abaixo para nos ajudar com os detalhes da celebração."
};

// Integração com Google Forms (sem backend).
// 1) Crie um Form, pegue o endpoint ".../formResponse".
// 2) Descubra os IDs "entry.xxxxx" (veja o README).
// 3) Preencha abaixo e mude enabled para true.
const GOOGLE_FORMS = {
  enabled: true,
  // Sempre use /forms/d/e/.../formResponse (sem /u/0/).
  endpoint:
    "https://docs.google.com/forms/d/e/1FAIpQLSfZB69rG8aDz0N0zAixCM6R-l1PIGcdelRJdiURxYzfj8WV0w/formResponse",
  // IDs reais capturados na rede (apenas estes quatro campos).
  fields: {
    nome: "entry.518099565",
    presenca: "entry.877086558",
    acompanhantes: "entry.2014927797",
    mensagem: "entry.1693738350"
  }
};

export default function App() {
  const weddingDate = useMemo(() => new Date(WEDDING.dateISO), []);
  const [sent, setSent] = useState(false);
  const [lastPayload, setLastPayload] = useState(null);

  const whatsappLink = useMemo(() => {
    const text = encodeURIComponent(
      `Olá! Estou confirmando minha presença no casamento de ${WEDDING.coupleNames}.`
    );
    return `https://wa.me/${WEDDING.whatsappNumberE164}?text=${text}`;
  }, []);

  return (
    <div className="min-h-screen">
      <a className="sr-only focus:not-sr-only" href="#rsvp">
        Ir para confirmação de presença
      </a>

      <Hero
        coupleNames={WEDDING.coupleNames}
        weddingDate={weddingDate}
        heroImage={WEDDING.heroImage}
        locationName={WEDDING.locationName}
      />

      <main className="mx-auto w-full max-w-6xl px-4 pb-20">
        <section id="sobre" className="scroll-mt-24">
          <About text={WEDDING.aboutText} />
        </section>

        <section id="contagem" className="scroll-mt-24">
          <Countdown targetDate={weddingDate} />
        </section>

        <section id="rsvp" className="scroll-mt-24">
          {sent ? (
            <SuccessMessage
              coupleNames={WEDDING.coupleNames}
              payload={lastPayload}
              onEdit={() => setSent(false)}
            />
          ) : (
            <RSVPForm
              coupleNames={WEDDING.coupleNames}
              googleForms={GOOGLE_FORMS}
              onSuccess={(payload) => {
                setLastPayload(payload);
                setSent(true);
              }}
            />
          )}
        </section>

        <section id="local" className="mt-12 scroll-mt-24">
          <div className="fade-in fade-in-delay-2 rounded-3xl bg-white/70 ring p-6 md:p-10">
            <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
              <div className="max-w-xl">
                <h2 className="font-serif text-2xl font-semibold text-wedding-ink md:text-3xl">
                  Local
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-wedding-ink/80 md:text-base">
                  <span className="font-medium">{WEDDING.locationName}</span>
                  <br />
                  {WEDDING.addressLine}
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    className="inline-flex items-center justify-center rounded-xl bg-wedding-ink px-4 py-2 text-sm font-medium text-wedding-ivory transition hover:opacity-90"
                    href={WEDDING.mapEmbedUrl.replace("&output=embed", "")}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Abrir no Maps
                  </a>
                  <a
                    className="inline-flex items-center justify-center rounded-xl border border-wedding-gold/30 bg-white px-4 py-2 text-sm font-medium text-wedding-ink transition hover:bg-wedding-sand/40"
                    href="#rsvp"
                  >
                    Confirmar presença
                  </a>
                </div>
              </div>

              <div className="w-full overflow-hidden rounded-2xl border border-wedding-gold/20 bg-white shadow-soft md:max-w-md">
                <iframe
                  title="Mapa do local"
                  src={WEDDING.mapEmbedUrl}
                  className="h-72 w-full md:h-80"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar no WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-soft transition hover:brightness-95 focus:outline-none focus:ring-4 focus:ring-[#25D366]/30"
      >
        WhatsApp
      </a>

      <Footer coupleNames={WEDDING.coupleNames} />
    </div>
  );
}

