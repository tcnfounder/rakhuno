/**
 * FOP single-tax payers. Add a year to RATES when the budget law sets a new minimum wage.
 *
 * 2026 (checked 11.11.2026): minimum wage 8 647 грн, прожитковий мінімум для працездатних
 * 3 328 грн (Закон про Держбюджет-2026).
 * 2027 (checked 13.12.2026): minimum wage 9 546 грн, прожитковий мінімум для працездатних
 * 3 691 грн. Bill No. 16000 was adopted as a whole by the Verkhovna Rada on 10.12.2026;
 * buhplatforma, 7eminar and minfin agree on the figures. The President's signature was not
 * yet reported on 13.12.2026: re-check the published law before January.
 * The general per-person прожитковий мінімум (3 559 in 2027) is not the tax base.
 *
 * Rules, the same in both years:
 * - Єдиний податок: group 1 = 10% ПМ, group 2 = 20% МЗП, group 3 = 5% of income (3% for VAT payers).
 * - ЄСВ: 22% МЗП a month, paid quarterly.
 * - Військовий збір: groups 1–2 = 10% МЗП a month, group 3 = 1% of income.
 * - Income limits: 167 / 834 / 1 167 МЗП.
 * An amount belongs to the period it is paid for: ЄСВ for Q4 2026 is paid in January 2027
 * at the 2026 rate.
 * Not tax advice: the page tells people to check the ДПС calendar.
 */
const RATES: Record<number, { minWage: number; subsistenceAble: number }> = {
  2026: { minWage: 8647, subsistenceAble: 3328 },
  2027: { minWage: 9546, subsistenceAble: 3691 },
};

export const TAX_YEARS = Object.keys(RATES).map(Number).sort((a, b) => a - b);
/** The year the calculator and the page show by default. */
export const TAX_YEAR = 2027;

export type FopGroup = 1 | 2 | 3;

export type YearRates = {
  year: number;
  minWage: number;
  subsistenceAble: number;
  esvMonth: number;
  militaryFixedMonth: number;
  singleTaxFixed: Record<1 | 2, number>;
  incomeLimit: Record<FopGroup, number>;
};

/** Rates for a year. A year outside the table uses the nearest known one. */
export function ratesFor(year: number): YearRates {
  const y = Math.min(Math.max(year, TAX_YEARS[0]), TAX_YEARS[TAX_YEARS.length - 1]);
  const { minWage, subsistenceAble } = RATES[y];
  return {
    year: y,
    minWage,
    subsistenceAble,
    esvMonth: round2(minWage * 0.22),
    militaryFixedMonth: round2(minWage * 0.1),
    singleTaxFixed: { 1: round2(subsistenceAble * 0.1), 2: round2(minWage * 0.2) },
    incomeLimit: { 1: minWage * 167, 2: minWage * 834, 3: minWage * 1167 },
  };
}

function round2(n: number) {
  return Math.round(n * 100) / 100;
}

export type TaxResult = {
  singleTax: number;
  esv: number;
  military: number;
  total: number;
  /** Share of income, 0–1; null when income is 0. */
  effectiveRate: number | null;
  annualIncome: number;
  limit: number;
  overLimit: boolean;
};

/** Monthly amounts for a given monthly income, at the rates of `year`. */
export function calcMonthly(
  group: FopGroup,
  monthlyIncome: number,
  vatPayer = false,
  year = TAX_YEAR,
): TaxResult {
  const rates = ratesFor(year);
  const income = Math.max(0, monthlyIncome || 0);
  const singleTax =
    group === 3 ? round2(income * (vatPayer ? 0.03 : 0.05)) : rates.singleTaxFixed[group];
  const military = group === 3 ? round2(income * 0.01) : rates.militaryFixedMonth;
  const esv = rates.esvMonth;
  const total = round2(singleTax + military + esv);
  const annualIncome = income * 12;
  return {
    singleTax,
    esv,
    military,
    total,
    effectiveRate: income > 0 ? total / income : null,
    annualIncome,
    limit: rates.incomeLimit[group],
    overLimit: annualIncome > rates.incomeLimit[group],
  };
}

export type Deadline = { date: Date; title: string; detail: string };

const DAY = 86_400_000;

function quarterEnd(year: number, q: number) {
  return new Date(year, q * 3, 0); // last day of the quarter
}

/**
 * Upcoming payment deadlines from `from`, by the rules in the Tax Code / ЄСВ law:
 * - groups 1–2: ЄП and військовий збір by the 20th of the current month (advance);
 * - group 3: ЄП and військовий збір within 50 days after the quarter (declaration 40 days + 10);
 * - everyone: ЄСВ «до 20 числа» of the month after the quarter, so the last day is the 19th.
 * Amounts use the rates of the year the payment is for, not the year it is paid in.
 * Dates are not shifted for weekends; the page says so.
 */
export function upcomingDeadlines(group: FopGroup, from: Date, count = 5): Deadline[] {
  const start = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const out: Deadline[] = [];
  const y0 = start.getFullYear() - 1;

  for (let y = y0; y <= y0 + 2; y++) {
    const rates = ratesFor(y);
    for (let q = 1; q <= 4; q++) {
      const qEnd = quarterEnd(y, q);
      const esvDate = new Date(qEnd.getFullYear(), qEnd.getMonth() + 1, 19);
      out.push({
        date: esvDate,
        title: "ЄСВ за квартал",
        detail: `${q} квартал ${y}: ${formatMoney(rates.esvMonth * 3)} (3 × ${formatMoney(rates.esvMonth)})`,
      });
      if (group === 3) {
        out.push({
          date: new Date(qEnd.getTime() + 50 * DAY),
          title: "Єдиний податок і військовий збір",
          detail: `${q} квартал ${y}: 5% (або 3%) і 1% від доходу за квартал`,
        });
        out.push({
          date: new Date(qEnd.getTime() + 40 * DAY),
          title: "Декларація платника єдиного податку",
          detail: `${q} квартал ${y}`,
        });
      }
    }
    if (group !== 3) {
      for (let m = 0; m < 12; m++) {
        out.push({
          date: new Date(y, m, 20),
          title: "Єдиний податок і військовий збір",
          detail: `за ${MONTHS[m]} ${y}: ${formatMoney(rates.singleTaxFixed[group])} + ${formatMoney(rates.militaryFixedMonth)}`,
        });
      }
      out.push({
        date: new Date(y + 1, 0, 1 + 60 - 1),
        title: "Річна декларація",
        detail: `за ${y} рік — протягом 60 днів після його закінчення`,
      });
    }
  }

  return out
    .filter((d) => d.date.getTime() >= start.getTime())
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .slice(0, count);
}

const MONTHS = [
  "січень", "лютий", "березень", "квітень", "травень", "червень",
  "липень", "серпень", "вересень", "жовтень", "листопад", "грудень",
];

export function formatMoney(n: number) {
  return `${n.toLocaleString("uk-UA", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} грн`;
}
