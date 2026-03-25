import { useEffect, useMemo, useState } from "react";

function clamp0(n) {
  return n < 0 ? 0 : n;
}

function getTimeParts(targetDate) {
  const now = Date.now();
  const diffMs = targetDate.getTime() - now;
  const totalSeconds = clamp0(Math.floor(diffMs / 1000));

  const days = Math.floor(totalSeconds / (60 * 60 * 24));
  const hours = Math.floor((totalSeconds % (60 * 60 * 24)) / (60 * 60));
  const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isOver: diffMs <= 0 };
}

function TwoDigits({ value }) {
  const text = String(value).padStart(2, "0");
  return <span className="tabular-nums">{text}</span>;
}

function Stat({ label, value }) {
  return (
    <div className="rounded-2xl bg-white/70 px-4 py-3 ring">
      <div className="font-serif text-2xl font-semibold text-wedding-ink">
        <TwoDigits value={value} />
      </div>
      <div className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-wedding-ink/70">
        {label}
      </div>
    </div>
  );
}

export default function Countdown({ targetDate, compact = false }) {
  const initial = useMemo(() => getTimeParts(targetDate), [targetDate]);
  const [parts, setParts] = useState(initial);

  useEffect(() => {
    const id = window.setInterval(() => {
      setParts(getTimeParts(targetDate));
    }, 1000);
    return () => window.clearInterval(id);
  }, [targetDate]);

  if (parts.isOver) {
    return (
      <div className={compact ? "" : "mt-6"}>
        <div className="rounded-2xl bg-white/70 p-5 ring">
          <p className="font-serif text-xl font-semibold text-wedding-ink">
            Chegou o grande dia.
          </p>
          <p className="mt-2 text-sm text-wedding-ink/75">
            Estamos ansiosos para celebrar com você.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={compact ? "" : "mt-10"}>
      {!compact && (
        <div className="fade-in rounded-3xl bg-white/70 ring p-6 md:p-10">
          <h2 className="font-serif text-2xl font-semibold text-wedding-ink md:text-3xl">
            Contagem regressiva
          </h2>
          <p className="mt-2 text-sm text-wedding-ink/75 md:text-base">
            Estamos contando os dias para esse momento especial.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            <Stat label="Dias" value={parts.days} />
            <Stat label="Horas" value={parts.hours} />
            <Stat label="Min" value={parts.minutes} />
            <Stat label="Seg" value={parts.seconds} />
          </div>
        </div>
      )}

      {compact && (
        <div className="grid grid-cols-4 gap-2 md:gap-3">
          <Stat label="Dias" value={parts.days} />
          <Stat label="Horas" value={parts.hours} />
          <Stat label="Min" value={parts.minutes} />
          <Stat label="Seg" value={parts.seconds} />
        </div>
      )}
    </div>
  );
}

