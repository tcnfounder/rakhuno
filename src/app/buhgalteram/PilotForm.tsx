"use client";

import { useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";

const SOURCES: [string, string][] = [
  ["novapay", "Післяплата NovaPay"],
  ["prom", "Prom"],
  ["rozetka", "Rozetka"],
  ["olx", "OLX"],
  ["acquiring", "LiqPay, WayForPay, Fondy"],
  ["prro", "ПРРО"],
];

const field =
  "mt-1 w-full rounded-xl border border-white/15 bg-ink px-4 py-3 text-paper outline-none focus:border-signal";

/** Pilot application: saved on the Brevo contact through the Pro waitlist endpoint. */
export function PilotForm() {
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [clients, setClients] = useState("");
  const [ecomClients, setEcomClients] = useState("");
  const [sources, setSources] = useState<string[]>([]);
  const [state, setState] = useState<"idle" | "busy" | "done" | "error" | "invalid">("idle");
  const started = useRef(false);

  function markStarted() {
    if (started.current) return;
    started.current = true;
    trackEvent("pilot_apply_start", { from: "buhgalteram" });
  }

  function toggleSource(value: string) {
    setSources((current) =>
      current.includes(value) ? current.filter((s) => s !== value) : [...current, value],
    );
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setState("invalid");
      return;
    }
    setState("busy");
    try {
      const res = await fetch("/api/pro-interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          plan: "accountant_pilot",
          from: "buhgalteram",
          clients,
          ecomClients,
          sources: sources.join(","),
          contact: contact.trim(),
        }),
      });
      const body = res.ok ? ((await res.json()) as { saved?: boolean }) : {};
      if (body.saved === true) {
        setState("done");
        trackEvent("pilot_apply", { from: "buhgalteram", clients, ecom_clients: ecomClients });
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <p className="rounded-xl border border-signal/50 bg-signal/10 p-5 text-paper">
        Заявку отримано. Напишемо вам найближчими днями й домовимося, які файли надіслати.
      </p>
    );
  }

  return (
    <form
      onSubmit={(e) => void submit(e)}
      onFocus={markStarted}
      noValidate
      className="rounded-2xl border border-signal/50 bg-ink/80 p-5 md:p-6"
    >
      <p className="font-display text-xl text-paper">Заявка на пілот</p>

      <label className="mt-4 block text-sm text-mist">
        Email
        <input
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="you@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={field}
        />
      </label>

      <label className="mt-4 block text-sm text-mist">
        Telegram або телефон (необов’язково)
        <input
          type="text"
          autoComplete="off"
          placeholder="@username"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          className={field}
        />
      </label>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm text-mist">
          Скільки ФОП ви ведете?
          <select value={clients} onChange={(e) => setClients(e.target.value)} className={field}>
            <option value="">Оберіть</option>
            <option value="1-5">1–5</option>
            <option value="6-15">6–15</option>
            <option value="16-50">16–50</option>
            <option value="51-150">51–150</option>
            <option value="150+">понад 150</option>
          </select>
        </label>
        <label className="block text-sm text-mist">
          Скільки з них продають онлайн?
          <select value={ecomClients} onChange={(e) => setEcomClients(e.target.value)} className={field}>
            <option value="">Оберіть</option>
            <option value="0">жодного</option>
            <option value="1-2">1–2</option>
            <option value="3-5">3–5</option>
            <option value="6-15">6–15</option>
            <option value="16+">понад 15</option>
          </select>
        </label>
      </div>

      <fieldset className="mt-4">
        <legend className="text-sm text-mist">Звідки в цих клієнтів надходить дохід?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {SOURCES.map(([value, label]) => {
            const on = sources.includes(value);
            return (
              <button
                key={value}
                type="button"
                aria-pressed={on}
                onClick={() => toggleSource(value)}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  on ? "border-signal bg-signal text-ink" : "border-white/15 text-paper hover:border-signal"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <button
        type="submit"
        disabled={state === "busy"}
        className="mt-5 w-full rounded-xl bg-signal px-5 py-3 font-semibold text-ink disabled:opacity-60 sm:w-auto"
      >
        {state === "busy" ? "…" : "Подати заявку"}
      </button>

      {state === "invalid" ? (
        <p className="mt-2 text-sm text-red-300">Перевірте email і спробуйте ще раз.</p>
      ) : null}
      {state === "error" ? (
        <p className="mt-2 text-sm text-red-300">Не вдалося зберегти заявку. Спробуйте ще раз за хвилину.</p>
      ) : null}
      <p className="mt-3 text-xs text-mist">
        Без оплати й без картки. Ми лише напишемо вам щодо пілоту.
      </p>
    </form>
  );
}
