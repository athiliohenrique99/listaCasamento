export default function SuccessMessage({ coupleNames, payload, onEdit }) {
  const attendText = payload?.willAttend === "Sim" ? "vai comparecer" : "não poderá comparecer";
  const transport =
    payload?.transport === "googleForms" ? "Google Forms" : "modo de teste (localStorage)";

  return (
    <div className="mt-12 fade-in rounded-3xl bg-white/70 ring p-6 md:p-10">
      <h2 className="font-serif text-2xl font-semibold text-wedding-ink md:text-3xl">
        Confirmação enviada
      </h2>
      <p className="mt-2 text-sm text-wedding-ink/75 md:text-base">
        Obrigado. Sua resposta foi registrada e {coupleNames} vai ficar muito feliz.
      </p>

      <div className="mt-6 rounded-2xl border border-wedding-gold/20 bg-white px-5 py-4">
        <p className="text-sm text-wedding-ink/80">
          <span className="font-medium">{payload?.fullName}</span> {attendText}.
          {payload?.willAttend === "Sim" && (
            <>
              {" "}
              Acompanhantes: <span className="font-medium">{payload?.guests}</span>.
            </>
          )}
        </p>
        {payload?.message ? (
          <p className="mt-3 text-sm italic text-wedding-ink/70">
            “{payload.message}”
          </p>
        ) : null}
        <p className="mt-4 text-xs text-wedding-ink/60">Enviado via: {transport}.</p>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href="#topo"
          className="inline-flex items-center justify-center rounded-xl bg-wedding-ink px-4 py-2 text-sm font-semibold text-wedding-ivory transition hover:opacity-90"
        >
          Voltar ao topo
        </a>
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex items-center justify-center rounded-xl border border-wedding-gold/30 bg-white px-4 py-2 text-sm font-semibold text-wedding-ink transition hover:bg-wedding-sand/40"
        >
          Enviar outra resposta
        </button>
      </div>
    </div>
  );
}

