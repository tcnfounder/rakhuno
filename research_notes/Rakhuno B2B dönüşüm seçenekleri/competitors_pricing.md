# Competitor map: software for Ukrainian FOPs and for accountants managing many FOPs (state as of 13 Dec 2026)

Reading notes for the report writer:
- All prices were read on 13 Dec 2026 unless another date is given. "Official page" means I opened the vendor's own page. "Snippet only" means the figure came from a search-engine summary of the vendor page and I could not open the page itself (Taxer's site is JavaScript-rendered and returned only "loading").
- Labels used: **[Confirmed]** = read on an official page; **[Vendor claim]** = marketing number from the vendor, not independently verified; **[Third party]** = review site, media or forum; **[Snippet only]** = not opened directly.
- Products on the brief that I could NOT research to a citable level are listed in the Gaps blocks. They are not silently omitted: СОТА, Арт-Звіт, FREDO, BAS/1С successors, Bookkeeper pricing, Master:Бухгалтерія, Odoo local, Fintellect, PlanFact, Opendatabot, YouControl, Paperless, Poster, Торгсофт, ФОП-хелпер, FOPkit, Sense, A-Bank, Raiffeisen, LIGA360 pricing, and the Ukraine presence of Dext/Hubdoc/AutoEntry/Karbon/Client Hub/Uku.

## Which tools let one accountant manage dozens of FOPs in one panel, and what does that cost per client?

### Takeaway
Five products have a confirmed multi-FOP mode with public pricing: Вчасно.Звіт (about 42 UAH per extra FOP per month), Taxer (1,450 UAH/year per profile, discount on later profiles not public), UniTax (1,200 UAH/month "consulting partner" plan), SMARTFIN.UA (315 UAH/month per organisation) and Dilovod (partner plans from 0 to 15 EUR/month). PrivatBank gives accountants a free "group of FOPs" view, but only for PrivatBank accounts. Вчасно.Звіт is the price floor a new B2B product has to beat or out-feature.

### Cited Findings

#### Competitor table (accountant / multi-client products)

| Product | For whom | Multi-FOP mode | Price (UAH unless stated) | Bank / other integrations | Status |
|---|---|---|---|---|---|
| Вчасно.Звіт | FOP self-service + accountants | "Бухгалтерський дашборд" on Corporate plan | Basic 0 (1 FOP, 5 primary docs, 1 bank sync, 1 ПРРО sync). Premium 1,260/yr or 630/quarter per FOP. Corporate 1,700/yr or 850/quarter for 4 FOPs; each extra FOP 504/yr or 126/quarter; "special offers" for 50+ FOPs. One-time setup "Легкий старт" 900 | Banks via API or Excel statement; ПРРО/РРО sync incl. Вчасно.Каса; submits reports to ДПС; XML import of reports | [Confirmed] [zvit.vchasno.ua](https://zvit.vchasno.ua/) |
| Taxer | FOP self-service + accountants | Unlimited profiles per account; "special interface for fast management of a large number of profiles"; mass filing for several FOPs; shared access | Basic free; Premium 1,450/yr per profile; "each next profile at a significant discount" (amount not public) | Premium includes sync with Monobank and ПриватБанк; ПУМБ API sync added Oct 2026 | [Snippet only] for price and profiles: [taxer.ua/uk/prices](https://taxer.ua/uk/prices), [taxer.ua FAQ](https://taxer.ua/uk/kb/faq); [Third party] for ПУМБ: [finance.ua](https://news.finance.ua/ua/pumb-i-takser-zapustyly-avtomatychnu-synhronizaciyu-vypysky-dlya-fop-menshe-rutyny-bil-she-chasu-na-biznes) |
| UniTax | FOP, ТОВ, accounting firms, ОСББ | Unlimited company profiles in one account; "consulting partner" cabinet with unlimited client profiles, staff management, invoicing | Per month: FOP groups 1-2 200; FOP group 3 450; general system no VAT 550; VAT payers 950; consulting partner 1,200. Discounts 10% (6 months), 20% (12 months). 7-day trial | Direct API sync: Monobank, ПриватБанк, А-Банк, Ощадбанк; other banks by PDF/CSV/Excel upload with "AI" classification; generates, signs and submits declarations F0103306/F0103406 | [Confirmed] [unitax.pro/faq](https://unitax.pro/faq) |
| SMARTFIN.UA | FOP, outsourcing accountants, firms, SMEs | "Unlimited number of organisations in one account" | 1 organisation 354/month; 2-10 organisations 315/month each; 10+ individual | Statement import for PrivatBank, ПУМБ, monobank; Checkbox ПРРО; payroll export to Privat24; 10+ reports with XML export | [Confirmed] [smartfin.ua](https://smartfin.ua/) |
| Dilovod | SME accounting, accountants as partners | Business plan and higher: several FOPs/entities in one database | List prices in EUR/month: Профі 15 (one FOP), Профі+ 20, Бізнес 35, Підприємство 50, Корпорація 149; -5% for 6 months, -15% for 12 months. Partner (accountant) plans: Партнер 0 forever for 1 company/FOP, Профі+ 4, Бізнес 12, Підприємство 15 | Not listed on the pages I read | [Confirmed] [dilovod.ua/prices](https://dilovod.ua/prices/), [dilovod.ua/partners](https://dilovod.ua/partners/) |
| iFin | E-reporting for FOP and companies | Many companies under one account; special rates for accounting firms from 25 or 30 companies (page is inconsistent) | FOP without VAT: 500/1 month, 650/6 months, 750/12 months (renewal 720). FOP with VAT: 2,200/12 months. Legal entity without VAT 1,900/yr, with VAT 3,200/yr. Payroll 1,800/yr | Bank integrations not described | [Confirmed] [ifin.ua](https://www.ifin.ua/) |
| M.E.Doc | Desktop e-reporting | Not described on price page | From 19 Jan 2026, excl. VAT, per year: "Звітність для ФОП" 1,000 local / 1,300 network (800 / 1,100 with promo for ЦСК «Україна» key holders); ЕДО module 2,400; "Банківські рахунки" module 4,000 | n/a | [Confirmed] [medoc.ua](https://medoc.ua/news/onovleno-vartst-rshen-medoc) |
| PrivatBank "Приват24 для бізнесу" | Bank clients | "Група ФОП": accountant sees accounts, turnover and statements of all members, creates UAH payments, templates | No price stated; groups are created through an account manager or branch | PrivatBank accounts only for the group view | [Confirmed] [privatbank.ua](https://privatbank.ua/business/page-accountant) |

#### Other cited facts
- Вчасно.Звіт's accountant dashboard is described as a single screen showing each FOP's latest filed reports, tax debt, income limits and client keys; it also produces a payment PDF with QR code for the client and tracks turnover limits. The article says an accountant may run 50, 100 or 150 FOPs (this is a workload description, not a user count). Promotional article dated 6 Oct 2025 — [7eminar](https://7eminar.ua/news/13030-yak-legko-vesti-kilka-fopiv-i-ne-zaplutatisya-sekreti-efektivnoyi)
- Вчасно group claims 1,500,000+ companies across all its services and 100 million+ documents a month [Vendor claim] — [vchasno.ua](https://vchasno.ua/). Вчасно.Звіт claims "100 млн+" UAH of taxes paid through the service; no user count is published [Vendor claim] — [zvit.vchasno.ua](https://zvit.vchasno.ua/)
- PrivatBank accountant access comes in three forms: an "authority matrix" without notary (payments incl. tax, FX requests, reports; no signing rights for FOPs), a notarial power of attorney, and a bank power of attorney — [privatbank.ua](https://privatbank.ua/business/page-accountant)
- Dilovod claims 2,800+ accountants and 12+ years on the market [Vendor claim] — [dilovod.ua/partners](https://dilovod.ua/partners/)
- Checkbox (ПРРО, not an accounting panel) costs 348 UAH per register per month (Standard, up to 6,000 receipts) or 393 (Extended); first 30 days free; claims 220,000+ businesses and 200+ integrations incl. ROZETKA, Prom, Horoshop, Shopify, WooCommerce [Confirmed price, Vendor claim on counts] — [checkbox.ua/pricing](https://checkbox.ua/pricing/), [checkbox.ua](https://checkbox.ua/)
- Finmap (management finance, not tax): Lite 25 USD, Pro 45 USD, Advanced 85 USD per month; plans include 20/80/300 "AI requests"; no FOP ledger or declaration features on the pricing page — [finmap.online](https://finmap.online/pricing/)
- A typical outsourced accountant package for a FOP without licences or РРО is 2,500 UAH/month at one firm, from 3,000 with employees/РРО [Snippet only] — [bip.net.ua](https://bip.net.ua/uk/service-packages/)

### Inferences
- Cost per client at 50 FOPs (my arithmetic from confirmed list prices, before any "50+" deal): Вчасно.Звіт Corporate = 1,700 + 46 x 504 = 24,884 UAH/year, about 498 UAH per FOP per year or 41.5 UAH per FOP per month. Taxer at list price would be up to 1,450 UAH per FOP per year, lower by an unknown discount. SMARTFIN = 3,780 UAH per organisation per year. iFin = 750 UAH per FOP per year before firm discounts (reporting only).
- UniTax's 1,200 UAH/month partner plan would be 24 UAH per client per month at 50 clients IF client profiles need no separate tariff; the FAQ does not say this clearly, and the 10% cashback "of the client's tariff" suggests clients often pay their own plan.
- The market price anchor for "one FOP in an accountant's panel" is roughly 40-120 UAH per month. A B2B product priced above about 100 UAH per FOP per month needs a job the incumbents do not do (see gap table in the next section).
- Against an outsourced fee of about 2,500 UAH/month per FOP, tool cost is under 5% of the accountant's revenue per client, so accountants are likely more sensitive to time saved than to price. This rests on one firm's price list.

### Gaps
- Taxer's price page, FAQ and blog would not render; the 1,450 UAH figure, the per-profile model and the bank list come from search summaries of those pages. The size of the multi-profile discount and any "Corporate" plan price are unknown. A third-party catalogue still lists 950 UAH/year and a "Corporate, individual" plan ([miisoft](https://miisoft.com.ua/product/taxer/)), which is probably outdated.
- No user counts found for Taxer, Вчасно.Звіт, UniTax, SMARTFIN or iFin.
- Not researched to a citable level: СОТА, Арт-Звіт (one undated catalogue figure of 360 UAH), FREDO, BAS/1С successors, Bookkeeper pricing, Master:Бухгалтерія, Odoo local, Fintellect, PlanFact. One search summary said the government published a list of banned software including 1С and BAS for state bodies and critical infrastructure ([thepage.ua](https://thepage.ua/ua/news/uryad-zaboroniv-1s-ta-bas-spisok-zaboronenogo-softu-dlya-buhgalteriv-u-2026-roci)); I did not open the article.
- Вчасно.ЕДО, Вчасно.Каса and Вчасно.КЕП price pages were not reachable (404 or login redirect). Only fact found: Premium Звіт includes a free КЕП for one year.
- monobank accountant access: search summaries of monobank pages say a FOP can grant an accountant access by phone number and add 2 (another page says up to 10) extra numbers to the web cabinet; I could not open the exact page, so this is unconfirmed. I found no evidence that monobank files declarations or auto-pays taxes for FOPs.
- NovaPay reportedly lets accountants make payments from a FOP account ([thepage.ua](https://thepage.ua/ua/news/v-novapay-buhgalteram-dozvolili-provoditi-platezhi-z-rahunku-fopa), headline only; page returned 403).

## Which tools import bank statements from multiple banks and build the книга обліку доходів / declaration automatically? Which handle foreign-currency income, Payoneer/Wise/Deel, marketplace payouts, Nova Poshta/NovaPay cash-on-delivery?

### Takeaway
Statement import plus automatic income ledger and declaration is now a commodity: Вчасно.Звіт, Taxer, UniTax and, since 2026, PrivatBank itself (free, with statements from any Ukrainian bank and in-app declaration filing) all do it. I found no product page that documents handling of Payoneer/Wise/Deel income, marketplace payouts, or NovaPay cash-on-delivery reconciliation inside a FOP ledger; these remain the clearest unserved jobs.

### Cited Findings
- Вчасно.Звіт: banks connect "via API or manual statement upload"; after sync, income posts to the ledger automatically, income for the report is calculated, and the report is sent to ДПС; ledger exports to PDF/Excel on Premium. Free plan allows 1 bank sync, paid plans unlimited — [zvit.vchasno.ua](https://zvit.vchasno.ua/), [7eminar](https://7eminar.ua/news/13030-yak-legko-vesti-kilka-fopiv-i-ne-zaplutatisya-sekreti-efektivnoyi)
- Taxer Premium includes sync with Monobank and ПриватБанк [Snippet only] — [taxer.ua/uk/prices](https://taxer.ua/uk/prices). ПУМБ statement sync by API was launched in Oct 2026; Taxer gets data for bookkeeping only, no account control. The same article shows Taxer and ПУМБ cross-promoting: 40% off first Taxer payment, and a year of Taxer Premium for opening a ПУМБ business account through a partner link — [finance.ua, 8 Oct 2026](https://news.finance.ua/ua/pumb-i-takser-zapustyly-avtomatychnu-synhronizaciyu-vypysky-dlya-fop-menshe-rutyny-bil-she-chasu-na-biznes)
- UniTax: API sync with Monobank, ПриватБанк, А-Банк, Ощадбанк every few hours; other banks by PDF/CSV/Excel with transaction classification and de-duplication described as AI; live income-limit indicator; declaration generation, КЕП signing and submission — [unitax.pro/faq](https://unitax.pro/faq)
- PrivatBank, 28 Apr 2026: the "Книга обліку доходів та витрат" in Приват24 для бізнесу now accepts statements from any Ukrainian bank and merges amounts and dates into one ledger. Formats, currency handling and cash/ПРРО income are not stated — [dtkt.ua](https://news.dtkt.ua/accounting/reposts/110517-privatbank-onoviv-servis-kniga-obliku-doxodiv-ta-vitrat-dlia-fopiv)
- PrivatBank, 13 Jul 2026: FOPs of groups 1-3 can file the single-tax declaration in the Privat24 app; the system analyses PrivatBank account operations, fills the declaration, the user signs with SmartID, and pays tax in the same app. No fee is stated — [privatbank.ua](https://privatbank.ua/news/2026/7/13/ukrajinski-fop-zmozhut-splachuvati-podatki-prosto-zi-smartfona-privatbank-dodav-noviy-servis-u-yediniy-zastosunok-privat24)
- Diia: FOPs can file the annual single-tax declaration in the app under Сервіси → Податки (official news dated 27 Jan 2026) [Snippet only] — [diia.gov.ua](https://diia.gov.ua/news/richna-deklaratsiia-dlia-fop-iak-zapovnyty-za-kilka-khvylyn)
- SMARTFIN.UA imports statements from PrivatBank, ПУМБ and monobank, keeps a FOP income book and has invoice templates for exporting online services — [smartfin.ua](https://smartfin.ua/)
- Open banking APIs. monobank: the personal API covers FOP account statements via a personal token; a service that routes client data through its own servers must use the corporate API. Corporate API needs an application in the api.monobank.ua cabinet, a contract signed in the app by a FOP or ТОВ, manual review "usually up to 3 working days"; permission "f" gives FOP account balance and statements; statements are capped at 500 transactions and 31 days per request; no fees are mentioned — [monobank API](https://api.monobank.ua/docs/), [corporate API](https://api.monobank.ua/docs/corporate.html)
- PrivatBank: "Інтеграція (Автоклієнт)" automates statements, payments and invoices for business clients; the bank says 85,000+ business clients use its open API services and names Bookkeeper as an integrated accounting service (statements pulled automatically, reports sent to the bank's e-reporting) — [privatbank.ua, 25 Aug 2026](https://privatbank.ua/news/2026/8/25/cifrova-ekosistema-dlya-ukrajinskogo-biznesu-vzhe-85-000-biznes-kliyentiv-vikoristovuyut-vidkriti-api-servisi-privatbanku), [privatbank.ua accountant page](https://privatbank.ua/business/page-accountant)
- PrivatBank's consumer open banking already links accounts from Universal Bank (monobank), ПУМБ, А-Банк, OTP, Globus and Pivdennyi into Privat24, free, with client consent — [privatbank.ua/openbanking](https://privatbank.ua/openbanking)
- Foreign-currency rules (context, not a product): the dominant ДПС position is that income arises on the date funds land in Wise/Payoneer, converted at the official NBU rate of that date, without deducting the platform's commission [Snippet only, sources disagree on a "disputed zone"] — [7eminar](https://7eminar.ua/news/13070-wise-revolut-payoneer-koli-kosti-stayut-doxodom-fop), [murashko-accounting](https://murashko-accounting.com.ua/blog/wise-fop-yak-prymaty/)
- An open-source tool pulls statements via Monobank API and Privat Автоклієнт, picks income and converts currency at the NBU rate [Snippet only] — [GitHub fop-income](https://github.com/Smokovych/fop-income). A commercial app "Quartal Finance" is described as integrating Monobank and ПриватБанк and applying the NBU rate per operation [Snippet only; article returned 429, may be sponsored] — [in-ukraine.biz.ua](https://in-ukraine.biz.ua/zastosunok-yakii-zakrivaye-pitannya-z-podatkami/)
- NovaPay cash-on-delivery: Checkbox integrates with NovaPay and Nova Poshta so the receipt is created automatically when the parcel is collected [Snippet only] — [7eminar](https://7eminar.ua/news/7890-yak-pracyuje-avtomaticna-fiskalizaciya-cerez-novu-postu-ta-novapay). NovaPay and Ukrposhta already report online sellers to ДПС in 2026 [Snippet only] — [dtkt.ua](https://news.dtkt.ua/taxation/common/115217-novapay-i-ukrposta-vze-informuiut-podatkovu-pro-onlain-prodavciv-pisliaplata-u-2026-roci-pid-kontrolem-dps)
- AI / OCR products: JDOC recognises invoices, acts, waybills and bank statements from PDF/scan/photo and pushes them into 1С/BAS; it targets accountants, outsourcers and integrators; a search summary gives tariffs "from 1,200 UAH per 200 documents" (not on the page I opened) — [jdoc.net.ua](https://jdoc.net.ua/jdoc-dlya-buhgaltera). Дебет-Кредит's ШІ-консультант answers accounting and tax questions with citations, has a monthly question counter, and does not mention file upload or OCR; subscriptions for 2027 are advertised from 159 UAH/month (article dated 9 Aug 2026) — [dtkt.ua](https://news.dtkt.ua/debet-kredit/portal-news/113695-iak-praciuje-si-konsultant-vid-debetu-kreditu-ogliad-funkcii-ta-perevag-servisu-dlia-buxgalteriv-u-2026-roci). OneB offers supplier-invoice recognition ("Vizor") and an MCP connection to AI assistants; no prices published — [oneb.app](https://oneb.app/)

### Inferences

#### Gap table (jobs no product does well, or only at a high price)

| Job | Who does it today (evidence) | Gap |
|---|---|---|
| One ledger from several banks for one FOP | Вчасно.Звіт, Taxer (mono, Privat, ПУМБ), UniTax (4 banks by API), PrivatBank (any bank by file, free) | Largely solved and cheap or free. Not a differentiator on its own |
| Same job across 50+ FOPs with one accountant login | Вчасно.Звіт dashboard (~42 UAH/FOP/month), Taxer multi-profile, UniTax partner cabinet | Solved at low price by Вчасно; competing on price alone is hard |
| Getting statements when the accountant has no API consent (client sends PDF, photo, Excel by Viber/Telegram) | UniTax (PDF/CSV/Excel upload), PrivatBank (file upload), JDOC (OCR, but output goes to 1С/BAS, not a FOP ledger) | No product found that combines a client-facing "send me your statement" inbox with OCR and a FOP income ledger. This is the Dext/Hubdoc job; I found no localised equivalent |
| Foreign-currency income: Payoneer/Wise/Deel payouts with NBU rate on the correct date, commission not deducted | No vendor page documents it. Only an open-source script and one small app are described as doing NBU conversion | Undocumented in all major products I could read; a 2023 DOU thread says people use Excel for USD/EUR income |
| Marketplace payouts (Rozetka, Prom) and NovaPay cash-on-delivery reconciled to income | Checkbox handles the receipt side (fiscalisation) for NovaPay and marketplaces | No evidence of ledger-side reconciliation (receipt vs bank credit vs payout register) in any FOP tool. A DOU commenter called tools without Prom/Rozetka/NovaPay modules "not a real alternative" |
| Declaration filing and tax payment for a self-service FOP with one bank | PrivatBank in-app (free), Diia, Вчасно.Звіт free tier, Taxer free tier | Commoditised and free. Self-service FOP is a poor paid segment |
| Tax Q&A with citations | Дебет-Кредит ШІ-консультант (from 159 UAH/month bundle), LIGA360 AI | Covered by publishers; none is connected to a client's actual data |
| Document recognition for primary documents | JDOC (per-document pricing, 1С/BAS output), OneB Vizor | Exists but priced per document and aimed at 1С/BAS users, not FOP bookkeeping |
| Practice management for a bureau (client tasks, document requests, deadlines per client) | Вчасно dashboard shows deadlines/debts; UniTax has staff management and invoicing | No Ukrainian product found positioned as TaxDome/Karbon/Uku-style practice management |

- The banks are moving into the self-service FOP job for free (PrivatBank ledger in April 2026, declaration in July 2026). A paid product is safer on the accountant side and on cross-bank, non-bank (Payoneer, NovaPay, marketplaces) and document-collection jobs that a single bank has no reason to solve.
- API access is feasible for a small company: monobank's corporate API is open to a FOP or ТОВ with manual approval and no stated fee; PrivatBank's Автоклієнт token is issued by the client from their own Privat24. The practical burden is per-client consent/token setup, which is exactly what accountants with 50+ clients struggle with — a file/photo inbox avoids it.

### Gaps
- I could not confirm from any official page how Вчасно.Звіт or Taxer treat foreign-currency receipts, Payoneer/Wise/Deel, or NovaPay registers. Absence of documentation is not proof the feature is missing; this needs a hands-on trial.
- Full list of banks supported by Вчасно.Звіт for API sync is not published on the page (it lists 27 banks only for payments).
- PrivatBank Автоклієнт terms for a third-party SaaS holding client tokens were not found; the developer handbook was not opened.
- Dext, Hubdoc, AutoEntry, Karbon, Client Hub, Uku: no evidence found of Ukrainian localisation or presence; my one search returned only English comparison pages. TaxDome pricing is reported by a competitor's blog as 800/1,000/1,200 USD per user per year ([Uku](https://getuku.com/articles/taxdome-pricing/)); Ukrainian-language support was not confirmed.
- LIGA360 AI: launched an "AI Офіс" in Dec 2025 per search summary ([ligazakon](https://biz.ligazakon.net/news/240553_blshe-ai-menshe-rutini-noviy-rven-roboti-v-liga360)); price not found.
- ФОП-хелпер, FOPkit (domain did not resolve), "Кабінет ФОП" apps, Opendatabot, YouControl, Paperless, Poster, Торгсофт, Sense, A-Bank, Raiffeisen: not researched.

## What do users complain about in reviews (price rises, bugs, missing banks, support)?

### Takeaway
Documented complaints exist mainly for Taxer: a price rise from 950 to 1,450 UAH/year, missing forms and employee features, bot-only support, and one case of wrong payment details. I found no independent reviews of Вчасно.Звіт at all, which is itself a finding.

### Cited Findings
- Taxer raised its annual subscription to 1,450 UAH, citing higher support costs; users could buy at the old price "until 3 January"; before that the price had been raised once, from 650 UAH [Snippet only; post date not visible] — [Taxer blog](https://taxer.ua/uk/blog/213)
- Taxer rating 3.1/5 from 8 reviews. Complaints: does not calculate rent, military levy and employee taxes (Apr 2024); no annual-report appendix for group 2, support declined to add it (Jan 2025); wrong payment details generated, support reachable "only through bots" (Apr 2025); "too expensive at 950 UAH" for a FOP without employees, weak employee features, general-system FOPs get only the declaration (Sep 2025). Praise: easy to learn, reminders, five years without major problems (Apr 2026) — [vidhuk.ua](https://www.vidhuk.ua/uk/takser-taxer)
- A DOU company-review page for Taxer includes a user complaint that the service calculated an exchange-rate difference of 89,230 UAH in error [Snippet only, old, unverified] — [DOU](https://jobs.dou.ua/companies/taxer/reviews/)
- DOU thread (Dec 2023) on tools for several FOPs: Taxer called "convenient"; several say Google Sheets or Excel is enough for IT FOPs; Excel used for USD/EUR income at NBU rate; one commenter says a tool without Prom/Rozetka/NovaPay integration means hundreds of manual entries a day — [DOU forum](https://dou.ua/forums/topic/46755/)
- M.E.Doc raised prices on 19 Jan 2026 — [medoc.ua](https://medoc.ua/news/onovleno-vartst-rshen-medoc)
- A search for Вчасно.Звіт reviews and complaints returned only the vendor page and accounting firms' sites; no independent reviews found — [zvit.vchasno.ua](https://zvit.vchasno.ua/)

### Inferences
- The 950 UAH complaint (Sep 2025) predates the 1,450 UAH price, so the rise most likely took effect around January 2026; price sensitivity among self-service FOPs without employees is real even below 100 UAH/month.
- Recurring themes are edge cases (currency differences, rare forms, employees) and support quality, not core ledger or filing. Edge-case correctness and human support are plausible differentiators for a small vendor.
- The review base is thin (8 reviews, one forum thread); treat these as anecdotes, not measured sentiment.

### Gaps
- App Store / Google Play reviews were not read for any product.
- No complaints data for Вчасно.Звіт, UniTax, SMARTFIN, iFin, Checkbox or bank FOP apps.
- The speka.ua comparison "Taxer, Вчасно.Звіт і СОТА … у 2026 році" and theprofit.com.ua Taxer review returned 403 and could not be read.

## Which products have partner/affiliate/referral programs a small site could earn from?

### Takeaway
Checkbox and Dilovod publish concrete commission terms; UniTax pays 10% cashback to consulting firms; Вчасно has partner programmes but publishes no rates and has none for Звіт; Taxer runs a bank co-marketing link with ПУМБ. Checkbox is the only one with a self-serve referral link and stated payout history.

### Cited Findings
- Checkbox: partners (integrators, accountants, consulting firms, developers, resellers) get a personal referral link; commission is 100% for the first three months, 25% for the rest of year one, 15% in year two, 5% in year three; withdrawal "at any time". Vendor claims 1,800+ active partners, 50,000,000+ UAH paid out, top partner earned 3,616,330 UAH. The page does not state what base the percentage applies to — [checkbox.ua/partnerska-programa](https://checkbox.ua/partnerska-programa/)
- Dilovod: cashback of 50% of each client payment in the first 12 months if the partner refers at least 2 clients a month, then 20% in later years with at least 5 active clients; paid by bank transfer against a signed act; free-forever partner plan for 1 company/FOP — [dilovod.ua/partners](https://dilovod.ua/partners/)
- UniTax: consulting firms that bring clients get 10% of the client's tariff after a 14-day hold; clients from ads or the marketplace do not qualify — [unitax.pro/faq](https://unitax.pro/faq)
- Вчасно: partner programmes focus on ЕДО, КЕП and Кадри for accountants, integrators, agencies and B2B providers; terms "depend on the service, your audience and how you work with clients"; Каса has separate terms; "EDI, ТТН and Звіт have no separate public partner programmes" — [vchasno.ua/partner-programs](https://vchasno.ua/partner-programs/)
- Taxer/ПУМБ: a partner link inside the Taxer cabinet gives a new ПУМБ business client a year of Taxer Premium and free account maintenance to end of 2027 — [finance.ua](https://news.finance.ua/ua/pumb-i-takser-zapustyly-avtomatychnu-synhronizaciyu-vypysky-dlya-fop-menshe-rutyny-bil-she-chasu-na-biznes)
- OneB invites accountants and consultants to become partners with "passive income" from connected clients; no terms published — [oneb.app](https://oneb.app/)
- monobank has FOP account invitation (referral) links [Snippet only; reward not confirmed] — [monobank.ua](https://monobank.ua/en/fop/invitation)

### Inferences
- If Checkbox's percentages apply to the 348 UAH monthly fee, one referred register would yield roughly 3 x 348 + 9 x 87 = about 1,827 UAH in year one. This is my calculation on an assumed base; the page does not confirm the base.
- For a content site with FOP traffic, Checkbox is the most direct earner (the user's repo already has a ПРРО guide with a Checkbox partner link per the latest commits). Dilovod's 2-clients-a-month threshold suits a bureau more than a content site.
- The absence of a Вчасно.Звіт partner programme means accountants are not paid to recommend the cheapest incumbent, which leaves room for a competitor to buy distribution with a revenue share.

### Gaps
- No public partner terms found for Taxer, SMARTFIN, iFin, M.E.Doc dealers, Finmap or the banks (ПУМБ, PrivatBank referral rewards).
- Вчасно.Каса partner terms sit on a separate page I did not open.
- Checkbox commission base and minimum payout are not stated.
