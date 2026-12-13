import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteShell } from "@/components/SiteShell";
import { DEFAULT_OG_IMAGE } from "@/lib/site";
import { PilotForm } from "./PilotForm";

/**
 * Pilot offer for accountants who keep the books of online-seller FOPs. The check is done by
 * hand during the pilot, so the page promises a report, not software. The price and the pilot
 * size below are assumptions to test, not settled terms.
 */
const PILOT_SEATS = 5;
const PILOT_CLIENTS_EACH = 3;
const PRICE_PER_CLIENT = 200;

const TITLE = "Звірка доходу ФОП перед декларацією — пілот для бухгалтерів";
const DESCRIPTION =
  "Для бухгалтерів, які ведуть ФОП з онлайн-продажами: звіряємо виписку банку, реєстр NovaPay, звіт маркетплейсу й чеки ПРРО та показуємо, де дохід не сходиться.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://rakhuno.com/buhgalteram" },
  // Kept out of search while the offer is a hand-run pilot; people arrive by direct link.
  robots: { index: false, follow: true },
  openGraph: { images: [DEFAULT_OG_IMAGE], title: TITLE, url: "https://rakhuno.com/buhgalteram" },
};

const REPORT = [
  "Дохід за квартал окремо за кожним джерелом: банк, NovaPay, маркетплейс, ПРРО",
  "Надходження, на які немає чека, і чеки, яких немає у виписці",
  "Суми, що потрапили в дохід двічі: і з чека ПРРО, і з виписки",
  "Способи оплати, які видно у виписці, але про які клієнт вам не казав: LiqPay, WayForPay, Fondy",
  "Комісії маркетплейсу, утримані з виплати, — щоб дохід стояв повною сумою",
  "Скільки залишилося до ліміту групи з урахуванням усіх джерел",
];

const STEPS = [
  "Залишаєте заявку. Ми пишемо вам на email або в Telegram.",
  `Надсилаєте файли до ${PILOT_CLIENTS_EACH} клієнтів за 4 квартал: виписку банку, реєстр NovaPay, звіт маркетплейсу, чеки ПРРО.`,
  "Отримуєте звіт по кожному клієнту: що не сходиться і чому.",
  "Вирішуєте самі, що з цього правити в книзі обліку й декларації.",
];

const card = "rounded-2xl border border-white/10 bg-ink/60 p-5 md:p-6";

export default function AccountantPilotPage() {
  return (
    <>
      <SiteShell>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-signal">
          Пілот · 4 квартал 2026
        </p>
        <h1 className="mt-2 max-w-3xl font-display text-4xl font-semibold md:text-5xl">
          Звірка доходу ФОП перед декларацією
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-mist">
          Для бухгалтерів, які ведуть ФОП з онлайн-продажами. Ви надсилаєте виписку банку, реєстр
          NovaPay, звіт маркетплейсу й чеки ПРРО. Ми повертаємо звіт: де дохід не сходиться, що
          пораховано двічі й на що бракує чека.
        </p>
        <a
          href="#zayavka"
          className="mt-6 inline-flex rounded-full bg-signal px-5 py-2.5 font-semibold text-ink transition hover:bg-white"
        >
          Подати заявку на пілот
        </a>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <section className={card}>
            <h2 className="font-display text-2xl text-paper">Що у звіті</h2>
            <ul className="mt-4 space-y-2 text-mist">
              {REPORT.map((item) => (
                <li key={item}>· {item}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-paper">
              Біля кожного розходження — правило, за яким його знайдено. Дату доходу для післяплати
              (день чека чи день надходження грошей) обираєте ви.
            </p>
          </section>

          <section className={card}>
            <h2 className="font-display text-2xl text-paper">Як проходить пілот</h2>
            <ol className="mt-4 space-y-2 text-mist">
              {STEPS.map((step, i) => (
                <li key={step}>
                  <span className="font-semibold text-signal">{i + 1}.</span> {step}
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-paper">
              Файли видаляємо протягом 24 годин після звіту. Можна надсилати знеособлені: нам потрібні
              дати, суми й призначення платежів.
            </p>
          </section>
        </div>

        <section className={`${card} mt-5 max-w-2xl`}>
          <h2 className="font-display text-2xl text-paper">Скільки це коштує</h2>
          <p className="mt-3 text-mist">
            Пілот безкоштовний для перших {PILOT_SEATS} бухгалтерів, до {PILOT_CLIENTS_EACH} клієнтів
            кожному.
          </p>
          <p className="mt-2 text-mist">
            Після пілоту —{" "}
            <span className="font-display text-2xl font-semibold text-signal">{PRICE_PER_CLIENT} грн</span>{" "}
            за клієнта на місяць. Учасникам пілоту перші 3 місяці за пів ціни.
          </p>
          <p className="mt-3 text-sm text-paper">
            Зараз звірку робимо вручну, зі скриптами: це ще не готова програма. Пілот потрібен, щоб
            зрозуміти, чи варто її будувати.
          </p>
        </section>

        <div id="zayavka" className="mt-10 max-w-2xl scroll-mt-24">
          <PilotForm />
        </div>

        <p className="mt-10 max-w-2xl text-xs text-muted">
          Rakhuno не є податковим консультантом. Звіт — це перелік розходжень для перевірки; рішення
          щодо обліку й декларації ухвалює бухгалтер.
        </p>
      </SiteShell>
      <SiteFooter />
    </>
  );
}
