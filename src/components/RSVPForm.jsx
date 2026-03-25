import { useMemo, useState } from "react";

function makeLocalKey() {
  return "rsvp_casamento_submissions_v1";
}

function saveLocal(payload) {
  const key = makeLocalKey();
  const prev = JSON.parse(localStorage.getItem(key) || "[]");
  const next = [
    ...prev,
    { ...payload, savedAt: new Date().toISOString(), transport: "localStorage" }
  ];
  localStorage.setItem(key, JSON.stringify(next));
}

async function postToGoogleForms({ endpoint, fields, payload }) {
  const formData = new URLSearchParams();

  // Apenas os 4 entry.* válidos (sem dlut, fvv, fbzx, pageHistory, *_sentinel, etc.).
  // mode: "no-cors" porque o Google Forms não envia CORS para origens externas;
  // o navegador não expõe o corpo/status da resposta — o envio ainda chega ao servidor.
  const presenca =
    payload.willAttend === "Sim" ? "Participarei" : "Não participarei";

  formData.append(fields.nome, payload.fullName);
  formData.append(fields.presenca, presenca);
  formData.append(fields.acompanhantes, String(payload.guests));
  formData.append(fields.mensagem, payload.message || "");

  await fetch(endpoint, {
    method: "POST",
    mode: "no-cors",
    body: formData
  });
}

function FieldLabel({ children }) {
  return (
    <span className="text-xs font-medium uppercase tracking-[0.18em] text-wedding-ink/70">
      {children}
    </span>
  );
}

function InputBase(props) {
  return (
    <input
      {...props}
      className={[
        "focus-ring mt-2 w-full rounded-xl border border-wedding-gold/20 bg-white px-4 py-3 text-sm text-wedding-ink placeholder:text-wedding-ink/40",
        "transition hover:border-wedding-gold/35"
      ].join(" ")}
    />
  );
}

function TextAreaBase(props) {
  return (
    <textarea
      {...props}
      className={[
        "focus-ring mt-2 w-full resize-y rounded-xl border border-wedding-gold/20 bg-white px-4 py-3 text-sm text-wedding-ink placeholder:text-wedding-ink/40",
        "transition hover:border-wedding-gold/35"
      ].join(" ")}
    />
  );
}

export default function RSVPForm({ coupleNames, googleForms, onSuccess }) {
  const [fullName, setFullName] = useState("");
  const [willAttend, setWillAttend] = useState("Sim");
  const [guests, setGuests] = useState(0);
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");

  const canSubmit = useMemo(() => fullName.trim().length > 0 && !isSending, [fullName, isSending]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const normalizedName = fullName.trim();
    if (!normalizedName) {
      setError("Por favor, informe seu nome completo.");
      return;
    }

    const safeGuests = Math.max(
      0,
      Math.min(10, Number.isFinite(Number(guests)) ? Number(guests) : 0)
    );

    const payload = {
      fullName: normalizedName,
      willAttend,
      guests: safeGuests,
      message: message.trim()
    };

    setIsSending(true);
    try {
      if (googleForms?.enabled && googleForms?.endpoint) {
        await postToGoogleForms({
          endpoint: googleForms.endpoint,
          fields: googleForms.fields,
          payload
        });
        onSuccess?.({ ...payload, transport: "googleForms" });
        setFullName("");
        setWillAttend("Sim");
        setGuests(0);
        setMessage("");
      } else {
        saveLocal(payload);
        onSuccess?.({ ...payload, transport: "localStorage" });
        setFullName("");
        setWillAttend("Sim");
        setGuests(0);
        setMessage("");
      }
    } catch (err) {
      setError(
        "Não foi possível enviar agora. Tente novamente ou ative o modo de teste (localStorage)."
      );
      return;
    } finally {
      setIsSending(false);
    }
  }

  return (
    <div className="mt-12 fade-in fade-in-delay-3 rounded-3xl bg-white/70 ring p-6 md:p-10">
      <h2 className="font-serif text-2xl font-semibold text-wedding-ink md:text-3xl">
        Confirmação de presença
      </h2>
      <p className="mt-2 text-sm text-wedding-ink/75 md:text-base">
        Ajude {coupleNames} confirmando sua presença abaixo.
      </p>

      <form onSubmit={handleSubmit} className="mt-7 grid gap-5 md:grid-cols-2">
        <label className="md:col-span-2">
          <FieldLabel>Nome completo *</FieldLabel>
          <InputBase
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Ex.: Maria Silva"
            autoComplete="name"
            disabled={isSending}
          />
        </label>

        <label>
          <FieldLabel>Vai comparecer?</FieldLabel>
          <select
            value={willAttend}
            onChange={(e) => setWillAttend(e.target.value)}
            disabled={isSending}
            className="focus-ring mt-2 w-full rounded-xl border border-wedding-gold/20 bg-white px-4 py-3 text-sm text-wedding-ink transition hover:border-wedding-gold/35"
          >
            <option>Sim</option>
            <option>Não</option>
          </select>
        </label>

        <label>
          <FieldLabel>Número de acompanhantes</FieldLabel>
          <InputBase
            type="number"
            min={0}
            max={10}
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            disabled={isSending || willAttend === "Não"}
          />
          <p className="mt-2 text-xs text-wedding-ink/60">
            Se não puder comparecer, este campo fica desabilitado.
          </p>
        </label>

        <label className="md:col-span-2">
          <FieldLabel>Mensagem (opcional)</FieldLabel>
          <TextAreaBase
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Deixe um recado carinhoso…"
            disabled={isSending}
          />
        </label>

        {error && (
          <div className="md:col-span-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {error}
          </div>
        )}

        <div className="md:col-span-2 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-wedding-ink/65">
            {googleForms?.enabled && googleForms?.endpoint
              ? "Envio ativo: Google Forms."
              : "Modo de teste: salva no localStorage."}
          </p>

          <button
            type="submit"
            disabled={!canSubmit}
            className={[
              "inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition",
              canSubmit
                ? "bg-wedding-ink text-wedding-ivory hover:opacity-90"
                : "cursor-not-allowed bg-wedding-ink/30 text-wedding-ivory/80"
            ].join(" ")}
          >
            {isSending ? "Enviando..." : "Enviar confirmação"}
          </button>
        </div>
      </form>
    </div>
  );
}

