"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { leadTransactionId, trackAdsConversion, trackEvent } from "@/lib/analytics";
import {
  TAX_YEAR,
  TAX_YEARS,
  calcMonthly,
  formatMoney,
  upcomingDeadlines,
  type FopGroup,
} from "@/lib/fop-tax";
import { submitInvoiceLead } from "@/lib/invoice-lead";
import { trackMetaLead } from "@/components/MetaPixel";

function parseIncome(raw: string) {
  const n = Number(raw.replace(/[\s ₴]|грн/gi, "").replace(",", "."));
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

const dateFmt = new Intl.DateTimeFormat("uk-UA", { day: "numeric", month: "long", year: "numeric" });

export function TaxCalculator() {
  const [group, setGroup] = useState<FopGroup>(3);
  const [vat, setVat] = useState(false);
  const [year, setYear] = useState(TAX_YEAR);
  const [incomeRaw, setIncomeRaw] = useState("50 000");
  const [now, setNow] = useState<Date | null>(null);
  const [email, setEmail] = useState("");
  const [leadState, setLeadState] = useState<"idle" | "busy" | "done" | "error">("idle");

  // Dates depend on "today": compute after mount so server HTML and hydration agree.
  useEffect(() => setNow(new Date()), []);

  const income = parseIncome(incomeRaw);
  const r = useMemo(() => calcMonthly(group, income, vat, year), [group, income, vat, year]);
  // Before 1 January the default year is still ahead: say which payments it applies to.
  const yearAhead = now !== null && year > now.getFullYear();
  const deadlines = useMemo(() => (now ? upcomingDeadlines(group, now, 5) : []), [group, now]);

  const next = deadlines[0];
  const [reminderStarted, setReminderStarted] = useState(false);

  function startReminder() {
    if (reminderStarted) return;
    setReminderStarted(true);
    trackEvent("tax_reminder_start", { group });
  }

  // On a phone the signup box sits about two screens below the group buttons, so most
  // visitors never reach it. Once they use the calculator, a bar pinned to the bottom of the
  // screen shows the total and leads to the box. It hides while the box itself is on screen.
  const reminderBox = useRef<HTMLDivElement>(null);
  const emailInput = useRef<HTMLInputElement>(null);
  const [used, setUsed] = useState(false);
  const [boxOnScreen, setBoxOnScreen] = useState(false);

  useEffect(() => {
    const el = reminderBox.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setBoxOnScreen(entry.isIntersecting), {
      threshold: 0.4,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const showBar = used && !boxOnScreen && leadState !== "done";

  function goToReminder() {
    trackEvent("tax_reminder_bar_click", { group });
    reminderBox.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    emailInput.current?.focus({ preventScroll: true });
  }

  function pickYear(y: number) {
    setYear(y);
    setUsed(true);
    trackEvent("tax_calc_year", { year: y });
  }

  function pickGroup(g: FopGroup) {
    setGroup(g);
    setUsed(true);
    trackEvent("tax_calc_group", { group: g });
  }

  async function subscribe() {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setLeadState("error");
      return;
    }
    setLeadState("busy");
    try {
      const created = await submitInvoiceLead(email.trim(), String(group), "tax_calc");
      setLeadState("done");
      trackEvent("tax_reminder_signup", { group, new_contact: created });
      if (created) {
        trackEvent("generate_lead", { method: "tax_calc" });
        await trackAdsConversion(email, "tax");
        trackMetaLead(await leadTransactionId(email));
      }
    } catch {
      setLeadState("error");
    }
  }

  const row = "flex items-baseline justify-between gap-4 border-b border-line/80 py-2.5";

  return (
    <div className="not-prose rounded-2xl border border-signal/40 bg-signal/5 p-5 md:p-6">
      <p className="font-display text-lg text-paper">Група ФОП</p>
      <div className="mt-2 grid grid-cols-3 gap-2" role="radiogroup" aria-label="Група ФОП">
        {([1, 2, 3] as FopGroup[]).map((g) => (
          <button
            key={g}
            type="button"
            role="radio"
            aria-checked={group === g}
            onClick={() => pickGroup(g)}
            className={`rounded-xl border py-3 text-base font-semibold transition ${
              group === g
                ? "border-signal bg-signal text-ink"
                : "border-white/15 text-paper hover:border-signal"
            }`}
          >
            {g} група
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2" role="radiogroup" aria-label="Рік ставок">
        <span className="text-sm text-mist">Ставки за</span>
        {TAX_YEARS.map((y) => (
          <button
            key={y}
            type="button"
            role="radio"
            aria-checked={year === y}
            onClick={() => pickYear(y)}
            className={`rounded-full border px-3 py-1 text-sm font-semibold transition ${
              year === y
                ? "border-signal bg-signal text-ink"
                : "border-white/15 text-paper hover:border-signal"
            }`}
          >
            {y} рік
          </button>
        ))}
      </div>
      {yearAhead ? (
        <p className="mt-2 text-xs text-mist">
          Суми {year} року діють для платежів за періоди з 1 січня {year}. Платежі за {year - 1} рік
          (зокрема ЄСВ за 4 квартал) рахуються за ставками {year - 1}.
        </p>
      ) : null}

      <label htmlFor="income" className="mt-5 block font-display text-lg text-paper">
        Дохід за місяць
      </label>
      <input
        id="income"
        inputMode="decimal"
        value={incomeRaw}
        onChange={(e) => {
          setIncomeRaw(e.target.value);
          setUsed(true);
        }}
        className="mt-2 w-full rounded-xl border border-white/15 bg-ink px-4 py-3 text-lg text-paper outline-none focus:border-signal"
      />
      <p className="mt-1 text-xs text-mist">
        {group === 3
          ? "Для 3 групи податки рахуються від доходу."
          : "Для 1–2 групи сума податків фіксована; дохід потрібен, щоб перевірити ліміт."}
      </p>
      {group === 3 ? (
        <label className="mt-3 flex items-center gap-2 text-sm text-mist">
          <input type="checkbox" checked={vat} onChange={(e) => setVat(e.target.checked)} />
          Платник ПДВ (ставка 3% замість 5%)
        </label>
      ) : null}

      <div className="mt-6 rounded-xl border border-white/10 bg-ink/60 px-4 py-2">
        <div className={row}>
          <span className="text-mist">
            Єдиний податок{group === 3 ? ` (${vat ? 3 : 5}%)` : ""}
          </span>
          <span className="shrink-0 whitespace-nowrap tabular-nums text-paper">{formatMoney(r.singleTax)}</span>
        </div>
        <div className={row}>
          <span className="text-mist">ЄСВ (22% мінзарплати)</span>
          <span className="shrink-0 whitespace-nowrap tabular-nums text-paper">{formatMoney(r.esv)}</span>
        </div>
        <div className={row}>
          <span className="text-mist">Військовий збір{group === 3 ? " (1%)" : ""}</span>
          <span className="shrink-0 whitespace-nowrap tabular-nums text-paper">{formatMoney(r.military)}</span>
        </div>
        <div className="flex items-baseline justify-between gap-4 py-3">
          <span className="font-display text-lg text-paper">Разом за місяць</span>
          <span className="shrink-0 whitespace-nowrap font-display text-2xl font-semibold tabular-nums text-signal">
            {formatMoney(r.total)}
          </span>
        </div>
      </div>
      <p className="mt-2 text-sm text-mist">
        За рік: <span className="text-paper">{formatMoney(r.total * 12)}</span>
        {r.effectiveRate !== null ? (
          <>
            {" "}· це <span className="text-paper">{(r.effectiveRate * 100).toFixed(1)}%</span> від
            доходу
          </>
        ) : null}
      </p>
      {r.overLimit ? (
        <p className="mt-3 rounded-lg border border-red-400/40 bg-red-400/10 px-3 py-2 text-sm text-red-200">
          Річний дохід {formatMoney(r.annualIncome)} перевищує ліміт {group} групи (
          {formatMoney(r.limit)}). {group < 3 ? "Варто перейти на вищу групу." : "Варто звернутися до бухгалтера."}
        </p>
      ) : (
        <p className="mt-3 text-xs text-mist">
          Ліміт доходу {group} групи у {year} році: {formatMoney(r.limit)} на рік.
        </p>
      )}

      <div ref={reminderBox} className="mt-5 rounded-xl border border-signal/60 bg-ink/80 p-4">
        <p className="font-display text-lg text-paper">
          Нагадаємо, коли платити
        </p>
        <p className="mt-1 text-sm text-mist">
          {next ? (
            <>
              Наступний платіж: <span className="text-paper">{next.title}</span> до{" "}
              <span className="text-paper">{dateFmt.format(next.date)}</span>{" "}
            </>
          ) : null}
          Надішлемо лист за 3 дні до кожного терміну для {group} групи. Безкоштовно, відписка в один клік.
        </p>
        {leadState === "done" ? (
          <p className="mt-3 text-sm text-signal">Готово. Перевірте пошту — там найближчі дати.</p>
        ) : (
          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              void subscribe();
            }}
            className="mt-3 flex flex-col gap-2 sm:flex-row"
          >
            <input
              ref={emailInput}
              type="email"
              inputMode="email"
              enterKeyHint="send"
              autoComplete="email"
              placeholder="you@email.com"
              aria-label="Email для нагадувань"
              value={email}
              onFocus={startReminder}
              onChange={(e) => setEmail(e.target.value)}
              className="min-w-0 flex-1 rounded-xl border border-white/15 bg-ink px-4 py-3 text-paper outline-none focus:border-signal"
            />
            <button
              type="submit"
              disabled={leadState === "busy"}
              className="rounded-xl bg-signal px-5 py-3 font-semibold text-ink disabled:opacity-60"
            >
              {leadState === "busy" ? "…" : "Нагадати мені"}
            </button>
          </form>
        )}
        {leadState === "error" ? (
          <p className="mt-2 text-sm text-red-300">Перевірте email і спробуйте ще раз.</p>
        ) : null}
      </div>

      <p className="mt-6 font-display text-lg text-paper">Найближчі терміни сплати</p>
      <ul className="mt-2 space-y-2">
        {deadlines.map((d) => (
          <li key={`${d.date.getTime()}-${d.title}`} className="rounded-lg border border-white/10 bg-ink/60 px-3 py-2">
            <p className="text-sm font-semibold text-paper">
              до {dateFmt.format(d.date)} · {d.title}
            </p>
            <p className="text-xs text-mist">{d.detail}</p>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-mist">
        Якщо дата припадає на вихідний, перевірте перенесення в календарі ДПС.
      </p>

      {group > 1 ? (
        <p className="mt-6 rounded-xl border border-white/10 bg-ink/60 p-4 text-sm text-mist">
          Приймаєте оплату готівкою, карткою чи через LiqPay? ФОП {group} групи в такому разі потрібен ПРРО —
          штраф без чека 100% суми.{" "}
          <Link
            href="/guides/prro-dlya-fop"
            onClick={() => trackEvent("tax_cta_prro", { group })}
            className="text-signal underline-offset-2 hover:underline"
          >
            Чи потрібен вам ПРРО →
          </Link>
        </p>
      ) : null}

      <div className="mt-6 flex flex-col gap-3 rounded-xl border border-white/10 bg-ink/60 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-paper">Потрібен рахунок для клієнта?</p>
          <p className="mt-1 text-sm text-mist">Рахунок-фактура з QR для оплати за 2 хвилини. Безкоштовно.</p>
        </div>
        <Link
          href="/invoice"
          onClick={() => trackEvent("tax_cta_invoice", { group })}
          className="shrink-0 rounded-xl border border-signal px-5 py-3 text-center font-semibold text-signal hover:bg-signal hover:text-ink"
        >
          Створити рахунок
        </Link>
      </div>

      {showBar ? (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-signal/40 bg-ink/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur">
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-3">
            <p className="min-w-0 text-xs leading-tight text-mist">
              Разом за місяць
              <span className="block whitespace-nowrap font-display text-lg font-semibold tabular-nums text-signal">
                {formatMoney(r.total)}
              </span>
            </p>
            <button
              type="button"
              onClick={goToReminder}
              className="shrink-0 rounded-xl bg-signal px-4 py-3 text-sm font-semibold text-ink"
            >
              Нагадати про терміни
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
