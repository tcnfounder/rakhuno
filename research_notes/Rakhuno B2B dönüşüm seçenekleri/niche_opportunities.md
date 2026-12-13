# Narrow product niches in Ukrainian FOP bookkeeping (state as of December 2026)

Reading notes for the report writer:
- "Snippet only" means the fact came from a search-result summary and the page itself was not opened; treat as lower confidence.
- Taxer's and Вчасно's own product pages did not render for the fetch tool (JS-only / 404), so their feature lists come from third-party articles and promo pieces. Monobank's corporate API docs and the ДПС cabinet API docs were read directly.
- No YouTube view counts, forum thread counts or search-volume data were collected. Demand evidence below is mostly "professional media keep writing how-to articles" plus "vendors ship features for it", which is indirect evidence.

## 1. Bank statement → книга обліку доходів / quarterly declaration figures

### Takeaway
The job is real and still legally required (free-form monthly income record), but it is the most crowded niche: PrivatBank, Taxer, Вчасно.Звіт and a PDF-to-1C tool (JDOC) already automate it, mostly free or about 1,450 UAH/year. What remains unsolved is not parsing but classification (double counting with ПРРО, own transfers, returns in another period, gross vs net of commission).

### Cited Findings
**Legal status of the ledger**
- FOPs on single tax groups 1-3 (non-VAT) must keep income records in free form, by monthly entries of income received (п. 296.1 ПКУ); paper or electronic, including via the Електронний кабінет — [Дебет-Кредит, 30.01.2026](https://news.dtkt.ua/simple/individual-single-tax/107638-iak-u-2026-roci-oblikovuvati-doxodi-fopa-platnika-jedinogo-podatku-i-iii-grup-ne-platnika-pdv)
- The old typed "Книга обліку доходів" (Minfin order No. 579) lost force on 01.01.2021; ДПС (ІПК 81/ІПК/20-40-24-06-09) allows keeping it voluntarily — [Дебет-Кредит, 30.01.2026](https://news.dtkt.ua/simple/individual-single-tax/107638-iak-u-2026-roci-oblikovuvati-doxodi-fopa-platnika-jedinogo-podatku-i-iii-grup-ne-platnika-pdv)
- Group 3 VAT payers use a fixed form (Minfin order No. 405 of 30.11.2022); registration of the book with the tax office is no longer required — [7eminar, 11.08.2025](https://7eminar.ua/news/10935-kniga-obliku-doxodiv-bankivska-vipiska-z-zviti-povernennya-yak-uniknuti)
- Fine for not keeping records (п. 121.1 ПКУ): 1,020 UAH, repeat within a year 2,040 UAH — [Дебет-Кредит, 30.01.2026](https://news.dtkt.ua/simple/individual-single-tax/107638-iak-u-2026-roci-oblikovuvati-doxodi-fopa-platnika-jedinogo-podatku-i-iii-grup-ne-platnika-pdv)
- Simplified accounting does not remove the duty to hold and keep primary documents (snippet only) — [Дебет-Кредит](https://news.dtkt.ua/simple/individual-single-tax/116311-oblik-doxodiv-fop-na-jedinomu-podatku-u-2026-roci-dps-pro-zberigannia-dokumentiv)

**What is and is not income (the classification rules an accountant applies)**
- Not income: transfers between the FOP's own accounts (payment purpose should say "Переказ власних коштів між рахунками"); returned advances when returned in the same period; repayable loans (returned within 365 days); targeted state/social-insurance funds; passive income (interest, dividends, royalties); insurance payouts; budget grants; refunds of overpaid tax/ЄСВ; VAT for VAT payers — [7eminar, 11.08.2025](https://7eminar.ua/news/10935-kniga-obliku-doxodiv-bankivska-vipiska-z-zviti-povernennya-yak-uniknuti)
- Money a FOP moves from a personal account to the business account is generally treated by the tax office as income — [7eminar, 11.08.2025](https://7eminar.ua/news/10935-kniga-obliku-doxodiv-bankivska-vipiska-z-zviti-povernennya-yak-uniknuti)
- Acquiring: income is the gross sale amount including the bank's withheld commission, dated by the fiscal receipt, not by the bank credit (example: 1,000 UAH sale on Aug 1 is income on Aug 1; the 998 UAH credit on Aug 2 is ignored) — [7eminar, 11.08.2025](https://7eminar.ua/news/10935-kniga-obliku-doxodiv-bankivska-vipiska-z-zviti-povernennya-yak-uniknuti)
- Returns in a later tax period require correcting the earlier period's declaration, not netting in the current one — [7eminar, 11.08.2025](https://7eminar.ua/news/10935-kniga-obliku-doxodiv-bankivska-vipiska-z-zviti-povernennya-yak-uniknuti)
- Typical mistakes listed: double counting (Z-report plus bank credit), booking net instead of gross, counting own transfers, returns in the wrong period, unfiscalized card receipts visible in the statement — [7eminar, 11.08.2025](https://7eminar.ua/news/10935-kniga-obliku-doxodiv-bankivska-vipiska-z-zviti-povernennya-yak-uniknuti)
- Вчасно.Звіт handles double counting by letting the user switch off balance-account codes per account (2924 POS with receipts, 2654 NovaPay, 2600 client payments) — [7eminar, 26.06.2025](https://7eminar.ua/news/9426-kontrol-limitu-fop-2025-novi-pidxodi-do-knigi-obliku-doxodiv)

**Existing tools**
- PrivatBank (Privat24 for Business): income ledger filled automatically from statements; since April 2026 accepts uploaded statements "from any other Ukrainian bank"; single-tax declaration is pre-filled from receipts — [Дебет-Кредит, 28.04.2026](https://news.dtkt.ua/accounting/reposts/110517-privatbank-onoviv-servis-kniga-obliku-doxodiv-ta-vitrat-dlia-fopiv); [PrivatBank](https://privatbank.ua/business/tax-help)
- Taxer: free base tariff (e-reporting, tax requisites, calendar, online bookkeeping); Premium 1,450 UAH/year per profile, any number of profiles in one account (snippet only) — [Taxer](https://taxer.ua/uk/); [Taxer FAQ](https://taxer.ua/uk/kb/faq)
- Taxer + ПУМБ: automatic statement sync via API launched October 2026; service "receives only the data needed for accounting"; 40% off first payment for ПУМБ clients — [Finance.ua, 08.10.2026](https://news.finance.ua/ua/pumb-i-takser-zapustyly-avtomatychnu-synhronizaciyu-vypysky-dlya-fop-menshe-rutyny-bil-she-chasu-na-biznes)
- Taxer had monobank FOP-account sync by late 2023 according to a DOU commenter — [DOU forum, 21.12.2023](https://dou.ua/forums/topic/46755/)
- Вчасно.Звіт: freemium; syncs bank accounts and Вчасно.Каса; builds the monthly income book for any year, export to Excel/PDF (snippet only for the freemium claim) — [Factor promo](https://i.factor.ua/ukr/promo/yak-fopu-ne-zagupitisya-u-zvitnosti.html); [7eminar, 06.10.2025](https://7eminar.ua/news/13030-yak-legko-vesti-kilka-fopiv-i-ne-zaplutatisya-sekreti-efektivnoyi)
- JDOC (jdoc.net.ua): AI/OCR service that turns PDF bank statements (and 58 document types; PDF, JPG, PNG, DOCX, XLSX, photos) into JSON or 1C/BAS documents; 10 free test documents; files kept at most 24 hours; pitched at accountants who "often receive statements as PDF from clients by email or messenger" where bank API access is not possible — [Дебет-Кредит partner news, 22.05.2026](https://news.dtkt.ua/debet-kredit/partner-news/111300-zavantazennia-bankivskix-vipisok-z-pdf-u-1sbas-bez-rucnogo-vvedennia); [JDOC](https://jdoc.net.ua/service-description)

**Data formats and access**
- monobank corporate ("provider") API: returns personal and FOP accounts with balances and statements with client consent; access only for companies authorised by the bank; the contract is signed inside the monobank app by a FOP owner or an LLC director; manual review about 3 working days; client confirms via link in the app; access lasts 90 days then must be renewed; statement max 31 days per request, 500 transactions per response — [monobank API docs](https://api.monobank.ua/docs/corporate.html)
- PrivatBank "Автоклієнт" API gives statements as JSON (endpoints for balances and transactions, paginated up to 500 records) (snippet only) — [PrivatBank integration page](https://privatbank.ua/business/intehratsiya)
- Raiffeisen publishes import/export instructions with CSV and DBF statement export (snippet only) — [Raiffeisen](https://raiffeisen.ua/storage/files/instruktsiya-shchodo-importu-ta-eksportu-danikh-z-01042023-1-1.pdf)
- Open banking: as of September 2026 no Ukrainian bank had opened full production API access and the NBU had not approved a unified technical standard; third-party providers are non-bank payment service providers regulated under Law No. 1591-IX — [Юридична газета, 24.09.2026](https://yur-gazeta.com/publications/practice/bankivske-ta-finansove-pravo/bankivska-taemnicya-v-umovah-open-banking-dostup-tretih-osib-do-danih-klienta.html)

**Demand evidence**
- Promo article for Вчасно.Звіт states one accountant handles 50 to 150 FOPs and lists the pains: hand-kept income book, requesting statements and cash-register extracts from clients, separate cabinets, manual payment slips, tracking limits and debts — [7eminar, 06.10.2025](https://7eminar.ua/news/13030-yak-legko-vesti-kilka-fopiv-i-ne-zaplutatisya-sekreti-efektivnoyi)
- DOU thread "Порадьте щось замість 1С, щоб вести декілька ФОП-ів": answers are Taxer, Privat24 for business, the tax cabinet, Google Sheets/Excel; one commenter notes that for Prom/Rozetka trade with NovaPay, lack of an integration module means hundreds of documents by hand daily — [DOU forum, 21.12.2023](https://dou.ua/forums/topic/46755/)

**What people pay**
- Taxer markets itself against "an accountant from about 10,000 UAH per year (minimum)" (vendor claim, snippet only) — [Taxer](https://taxer.ua/uk/samo)
- One outsourcing firm lists FOP group 2-3 bookkeeping from 3,000 UAH/month (snippet only) — [bip.net.ua](https://bip.net.ua/landing-page-ved-fop/)
- OLX listing "Звіти ФОП (500 грн.)" for report filing only (snippet only) — [OLX](https://www.olx.ua/uslugi/delovye-uslugi/buhgalterskie/q-супровід/)

### Inferences
- The "accountants send statements, we return the ledger" direction competes head-on with free bank features (PrivatBank accepts other banks' statements since April 2026), Taxer at 1,450 UAH/year, Вчасно.Звіт's multi-FOP dashboard and JDOC's PDF parsing. A newcomer has no price room: at Taxer's price point, 2,000 USD/month would need on the order of 700 paid profiles (assuming roughly 41-42 UAH/USD).
- Direct bank APIs are effectively closed to a foreign solo founder: monobank requires signing in its app as a Ukrainian FOP owner or LLC director; open banking is not live. File upload (PDF/CSV/XLSX) is the only realistic channel, which is exactly JDOC's and PrivatBank's channel.
- The defensible part is rules, not OCR: flagging own transfers, personal top-ups, returns across periods, gross-up of acquiring and marketplace commission, and ПРРО/statement double counting. No source found shows a tool that explains each classification decision to the accountant.

### Gaps
- Exact statement export formats for ПУМБ, Sense, A-Bank, Ukrsibbank, OTP and whether any offer MT940 to FOPs: not found in one search pass; needs checking inside each bank's web cabinet.
- Taxer's current list of synced banks, number of users and any accountant-specific tariff: Taxer pages did not render.
- Whether PrivatBank's ledger and declaration features are free: page does not say.
- No measurement of how many accountants still key statements by hand; all evidence is vendor copy.

## 2. Foreign-currency income for IT/freelance FOPs (group 3)

### Takeaway
Rules are intricate and were re-stated by ДПС in September 2026 (income arises on the day money lands on Payoneer/Wise, at the NBU rate of that day, gross of fees, and must reach a Ukrainian FOP account within the period). Professional media publish on it constantly, which signals confusion, but no dedicated paid tool for Payoneer/Wise/Upwork statements was found and users on DOU describe doing it in Excel.

### Cited Findings
**Rules**
- Foreign-currency income is converted at the official NBU rate on the date of receipt (п. 292.5-292.6 ПКУ) — [Дебет-Кредит, 04.11.2026](https://news.dtkt.ua/simple/individual-single-tax/115959-iak-fop-platniku-jep-raxuvati-ta-opodatkovuvati-zed-doxodi-u-2026-roci-roziasnennia-dps)
- ДПС ІПК of 14.09.2026 (No. 5439/ІПК/99-00-24-03-03 and No. 5445/ІПК/17-00-24-01-06): for Payoneer/Wise the income date is the credit to the platform account, not the later transfer to a Ukrainian bank — [Дебет-Кредит, 04.11.2026](https://news.dtkt.ua/simple/individual-single-tax/115959-iak-fop-platniku-jep-raxuvati-ta-opodatkovuvati-zed-doxodi-u-2026-roci-roziasnennia-dps)
- Payoneer and Wise are treated as non-resident payment service providers, not banks (NBU letter 40-009/54663 of 27.07.2023) — [Дебет-Кредит, 04.11.2026](https://news.dtkt.ua/simple/individual-single-tax/115959-iak-fop-platniku-jep-raxuvati-ta-opodatkovuvati-zed-doxodi-u-2026-roci-roziasnennia-dps)
- Funds count as FOP business income only if transferred to the FOP's Ukrainian bank account within the reporting period; money left on the platform at year-end or moved to a personal account is taxed as personal income at 18% ПДФО plus 5% military levy — [Дебет-Кредит, 04.11.2026](https://news.dtkt.ua/simple/individual-single-tax/115959-iak-fop-platniku-jep-raxuvati-ta-opodatkovuvati-zed-doxodi-u-2026-roci-roziasnennia-dps)
- Income is the full amount in the primary document; fees of Etsy, Payoneer, Wise or banks do not reduce it (example: 100 USD invoice, 85 USD received, income 100 USD) — [Дебет-Кредит, 04.11.2026](https://news.dtkt.ua/simple/individual-single-tax/115959-iak-fop-platniku-jep-raxuvati-ta-opodatkovuvati-zed-doxodi-u-2026-roci-roziasnennia-dps)
- A positive difference from selling currency above the NBU rate is not single-tax income — [Дебет-Кредит, 04.11.2026](https://news.dtkt.ua/simple/individual-single-tax/115959-iak-fop-platniku-jep-raxuvati-ta-opodatkovuvati-zed-doxodi-u-2026-roci-roziasnennia-dps)
- Group 3 non-VAT rate 5% plus 1% military levy on income since 2025 — [monobank knowledge base](https://monobank.ua/knowledge-base/fop/fop-3-grupa-2026); [Дебет-Кредит, 19.08.2025](https://news.dtkt.ua/simple/individual-single-tax/102164-data-doxodu-fopa-na-payoneer-dps-proti-nbu-xto-maje-raciiu)

**Evidence of struggle**
- A law-firm author describes the ДПС and NBU positions on the Payoneer income date as conflicting, calls booking by the Ukrainian-bank date "risky", and notes CRS automatic exchange (from September 2024) lets the tax office spot mismatches; worked example shows tax rising from 1,233 UAH to 4,726.50 UAH on 500 USD if reclassified as personal income — [Дебет-Кредит / YANKIV, 19.08.2025](https://news.dtkt.ua/simple/individual-single-tax/102164-data-doxodu-fopa-na-payoneer-dps-proti-nbu-xto-maje-raciiu)
- Typical mistakes named: leaving funds on the platform, booking net of fees, using the bank-transfer-day rate, taxing the exchange gain — [Дебет-Кредит, 04.11.2026](https://news.dtkt.ua/simple/individual-single-tax/115959-iak-fop-platniku-jep-raxuvati-ta-opodatkovuvati-zed-doxodi-u-2026-roci-roziasnennia-dps)
- DOU commenter: USD/EUR receipts "need an Excel sheet converting each receipt at the NBU rate for the receipt date" — [DOU forum, 21.12.2023](https://dou.ua/forums/topic/46755/)
- Several 2025-2026 articles exist on the same topic (titles only seen): "Валютний дохід ФОПа: як не стати жертвою власного банку", "Як включати в дохід ФОП кошти з Wise, Revolut, Payoneer" — [Дебет-Кредит](https://news.dtkt.ua/simple/individual-single-tax/102020-valiutnii-doxid-fopa-iak-ne-stati-zertvoiu-vlasnogo-banku); [Дебет-Кредит](https://news.dtkt.ua/simple/individual-single-tax/103871-iak-vkliucati-v-doxid-fop-kosti-z-wise-revolut-payoneer)

**Existing tools**
- PrivatBank's tax-help page does not describe any handling of currency income in its auto-declaration — [PrivatBank](https://privatbank.ua/business/tax-help)
- SmartFOP (iOS app): bookkeeping, reporting and documents for FOP groups 1-3, shows NBU and commercial rates, PRO subscription for invoice/act PDFs, 60-day full trial (snippet only) — [App Store](https://apps.apple.com/us/app/smartfop/id6747967004)

### Inferences
- The computation itself (NBU rate per receipt date, gross-up of fees, check that money reached the FOP IBAN in the same quarter) is deterministic and needs only user-uploaded Payoneer/Wise/Upwork CSV statements plus the public NBU rate, so no Ukrainian entity, bank partnership or КЕП is needed. That fits a foreign solo builder better than niche 1.
- It extends rakhuno's existing audience (invoice/act generator, tax calculator) rather than requiring accountant sales.
- Risk: the target user is price-sensitive and already has Taxer/bank sync for the UAH leg; willingness to pay for the platform-statement leg alone is unproven.

### Gaps
- No source found confirming whether Taxer, Вчасно.Звіт or monobank import Payoneer/Wise/Deel/Upwork statements or auto-apply the platform-date rule. This is the key competitive unknown.
- Mandatory currency sale: not researched in this pass; no current source collected.
- No data on the number of FOPs receiving income through Payoneer/Wise/Deel, nor on fines actually imposed.
- Spreadsheets sold by bloggers: none found.

## 3. Online sellers (Prom, Rozetka, OLX, Kasta, Instagram) and cash-on-delivery

### Takeaway
This segment has the sharpest live legal pain in 2026 (ДПС said marketplace commission withholding could cost single-tax status, Minfin disagreed; ДПС and courts disagree on who fiscalises NovaPay cash-on-delivery; income must be booked gross of commission). Fiscalisation is well served (Checkbox, Cashalot, Вчасно.Каса), but no tool was found that reconciles marketplace payouts, NovaPay registers and ПРРО receipts into the tax income figure.

### Cited Findings
**Tax rules that make it tricky**
- ДПС letter No. 209/2/99-00-21-01-01-02 of 26.02.2026 treated a marketplace withholding its commission and paying the seller net as a non-monetary settlement, which under п. 291.6 ПКУ would end single-tax status — [Дебет-Кредит](https://news.dtkt.ua/simple/common/111183-ci-vinikaiut-negrosovi-rozraxunki-pri-roboti-jedinnika-z-marketpleisami-u-2026-roci-minfin-nadav-roziasnennia)
- Minfin letter No. 11210-02-2/11660 of 27.04.2026 concluded such withholding is not a violation; it is a clarification, not a change in law, and the article does not say the ДПС letter was withdrawn — [Дебет-Кредит](https://news.dtkt.ua/simple/common/111183-ci-vinikaiut-negrosovi-rozraxunki-pri-roboti-jedinnika-z-marketpleisami-u-2026-roci-minfin-nadav-roziasnennia); [Бухгалтер 911](https://buhgalter911.com/uk/news/news-1096097.html)
- ДПС (ІПК of 14.09.2026): marketplaces act as commission agents; the seller's income is the full sale amount, commissions do not reduce it — [Дебет-Кредит, 04.11.2026](https://news.dtkt.ua/simple/individual-single-tax/115959-iak-fop-platniku-jep-raxuvati-ta-opodatkovuvati-zed-doxodi-u-2026-roci-roziasnennia-dps)
- Cash on delivery: per ДПС (clarification of 03.04.2025) income arises on the day the money actually reaches the seller from the operator/financial company, while the receipt is formed when the parcel is sent and marked as післяплата — [Дебет-Кредит](https://news.dtkt.ua/state/cash-handling/97699-koli-vinikaje-doxid-u-platnika-jep-u-razi-postovoyi-torgivli-na-umovax-pisliaplati); contradicted by [7eminar, 11.08.2025](https://7eminar.ua/news/10935-kniga-obliku-doxodiv-bankivska-vipiska-z-zviti-povernennya-yak-uniknuti), which says NovaPay cash-on-delivery income is dated by the receipt and the later reimbursement is not counted again
- Refused or uncollected parcels need a return receipt that removes the sale from income — [7eminar, 11.08.2025](https://7eminar.ua/news/10935-kniga-obliku-doxodiv-bankivska-vipiska-z-zviti-povernennya-yak-uniknuti)
- ДПС treats a NovaPay transfer to the FOP's account as a settlement operation needing РРО/ПРРО; the Supreme Court (16.07.2025) held the РРО duty lies with whoever settles directly with the buyer; district courts in late 2025 (cases 160/28808/25, 340/5791/25, 520/27700/25) and the Fifth Appellate Administrative Court (420/19624/24, 17.06.2025) sided with sellers on courier cash-on-delivery; appeals are pending — [Дебет-Кредит](https://news.dtkt.ua/state/cash-handling/109171-novapay-ta-rro-2026-pidstavi-dlia-fiskalizaciyi-rozraxunkiv-fopiv)
- A FOP was fined 180,000 UAH for missing receipts on the basis of NovaPay inflows (snippet only) — [YANKIV](https://yankiv.com/novapay-rro-fiskalizatsiya-fop/)
- Fines for online sales without ПРРО can reach 150% of goods value (ІПК 1684/ІПК/99-00-07-03-01; snippet only) — [YANKIV](https://yankiv.com/prro-internet-magazin-dps-2025/)

**Existing tools**
- Checkbox connects to Nova Poshta via a token set on the cash register; NovaPay integrated with Cashalot so the fiscal receipt is formed automatically from payment data (snippets only) — [7eminar](https://7eminar.ua/news/7890-yak-pracyuje-avtomaticna-fiskalizaciya-cerez-novu-postu-ta-novapay); [The Page](https://thepage.ua/ua/news/biznesu-sprostili-fiskalizaciyu-novapay-integruvali-z-cashalot/amp)
- Вчасно.Звіт pulls Вчасно.Каса receipts and bank statements and avoids double counting by disabling account codes 2924 / 2654 / 2600 per account — [7eminar, 26.06.2025](https://7eminar.ua/news/9426-kontrol-limitu-fop-2025-novi-pidxodi-do-knigi-obliku-doxodiv)

**Demand evidence**
- DOU commenter: for trade through Prom or Rozetka with NovaPay payments, a tool without an integration module means entering hundreds of documents by hand daily — [DOU forum, 21.12.2023](https://dou.ua/forums/topic/46755/)
- Unfiscalised card inflows visible in the statement "cannot be fixed retroactively" — [7eminar, 11.08.2025](https://7eminar.ua/news/10935-kniga-obliku-doxodiv-bankivska-vipiska-z-zviti-povernennya-yak-uniknuti)

### Inferences
- The job "prove that receipts, NovaPay registers, marketplace payout reports and the bank statement agree, and compute gross income per period" appears unserved; existing products each own one data source (cash register, CRM, bank).
- Sellers face larger fines than service FOPs (up to 150% of goods value, plus loss of single-tax status), so the willingness to pay for a pre-audit check should be higher than for a plain income ledger.
- Access is file-based: marketplace payout reports and NovaPay registers are downloaded by the seller. Whether their formats are stable and documented was not verified.
- The disagreement between sources on the cash-on-delivery income date means any tool must let the accountant choose the policy and must show which rule was applied.

### Gaps
- Not researched: actual export formats of Prom, Rozetka, Kasta, OLX payout/commission reports and NovaPay registers; whether APIs exist for sellers.
- KeyCRM, SalesDrive, Торгсофт, HugeProfit: no evidence collected on what they do for tax-side income; cannot state the gap as fact.
- No seller-forum threads, YouTube tutorials or paid manual reconciliation services were found in this pass, so demand evidence is thin (one forum comment plus regulatory noise).
- Text of the 2026 Supreme Court ruling on NovaPay (YANKIV headlines say it "put an end" to the question) could not be opened.

## 4. Client document / statement collection portal or Telegram bot for accountants

### Takeaway
No Ukrainian product of this type was found and, equally, no Ukrainian evidence that accountants are looking for one. The only supporting signals are a vendor article saying accountants must request statements from clients, and Russian-market analogues.

### Cited Findings
- Вчасно.Звіт promo lists "accountants have to request bank statements and cash register extracts from clients" as a pain and answers it with bank/cash-register sync, not with a collection workflow — [7eminar, 06.10.2025](https://7eminar.ua/news/13030-yak-legko-vesti-kilka-fopiv-i-ne-zaplutatisya-sekreti-efektivnoyi)
- JDOC's pitch: accountants often receive statements as PDF by email or messenger — [Дебет-Кредит partner news, 22.05.2026](https://news.dtkt.ua/debet-kredit/partner-news/111300-zavantazennia-bankivskix-vipisok-z-pdf-u-1sbas-bez-rucnogo-vvedennia)
- International analogues exist with branded client portals (TaxDome; alternatives Uku, Karbon, Canopy, Client Hub) — [TaxDome](https://taxdome.com/blog/client-portals-for-accountants); [Uku](https://getuku.com/articles/taxdome-alternatives/)
- Russian-market products for accounting firms include Telegram group integration and client cabinets (Мультибухгалтер, FinKoper) — [Klerk](https://www.klerk.ru/blogs/multibuhgalter/617262/)

### Inferences
- Vendors in Ukraine are solving the same problem by removing the need to ask (bank sync), which shrinks the collection-portal use case to clients whose banks are not synced and to non-bank documents.
- A Telegram bot is cheap to build and needs no Ukrainian entity, but it is a feature, not a product, unless bundled with processing (niche 1 or 3).

### Gaps
- Searches in Ukrainian for accountant practice-management/CRM tools returned only Russian products; no Ukrainian-market evidence of use of TaxDome, Dext, Karbon or Content Snare.
- No data on Telegram vs Viber share among Ukrainian accountants and their clients.
- No forum threads from Ukrainian accountants complaining about late documents were found; the interview list already in the repo is the right way to close this gap.

## 5. Income-limit and risk monitoring across a portfolio of FOPs

### Takeaway
Вчасно.Звіт already sells exactly this to accountants (dashboard of all FOPs, real-time limit tracker, "tax audit" of debt and single-tax status), and the ДПС cabinet API is per-taxpayer and signature-based, so an outsider cannot read debts without each client's key. Weak opening for a newcomer.

### Cited Findings
- 2026 limits: group 1 1,444,049 UAH; group 2 7,211,598 UAH; group 3 10,091,049 UAH per year (snippet only) — [Дебет-Кредит](https://news.dtkt.ua/simple/individual-single-tax/108601-iaki-limiti-doxodiv-vstanovleno-dlia-fop-na-2026-rik-nagaduvannia-vid-dps); group 3 figure confirmed by [monobank knowledge base](https://monobank.ua/knowledge-base/fop/fop-3-grupa-2026)
- Exceeding the limit cancels simplified-system status — [7eminar, 26.06.2025](https://7eminar.ua/news/9426-kontrol-limitu-fop-2025-novi-pidxodi-do-knigi-obliku-doxodiv)
- Вчасно.Звіт for accountants: central dashboard for all FOPs, real-time limit control, "податковий аудит" showing unpaid tax debt, single-tax status and registration status, auto-generated payment slips with QR — [7eminar, 06.10.2025](https://7eminar.ua/news/13030-yak-legko-vesti-kilka-fopiv-i-ne-zaplutatisya-sekreti-efektivnoyi)
- ДПС Електронний кабінет has a documented REST API for the private part (base `https://cabinet.tax.gov.ua/ws/public_api/`): budget settlements (`ta/splatp`), debt (`ta/debt`), registration card (`payer_card`, 16 blocks), filed reports (`reg_doc`), correspondence (`post/incoming`, `post/sent`); each request carries an Authorization header with the taxpayer's code signed with their signature plus certificate — [ДПС cabinet help](https://cabinet.tax.gov.ua/help/api-registers-int.html)
- The only endpoint taking another party's tax number (`ta/debt_approval/{tin}`) is documented for banks — [ДПС cabinet help](https://cabinet.tax.gov.ua/help/api-registers-int.html)
- The ДПС API was switched off without explanation in March 2020, breaking M.E.Doc's settlement feature — [M.E.Doc blog, 19.03.2020](https://medoc.ua/blog/servis-api-dostupu-do-podatkovih-pokaznikiv-dps-ne-pracju)
- Opendatabot monitoring of FOPs in registers (tax debt, single-tax group change, VAT status) was made free for FOPs in 2020; the professional account was 270 UAH/month at that time — [ITC.ua, 03.11.2020](https://itc.ua/news/servis-opendatabot-sdelali-besplatnym-dlya-vseh-ukrainskih-fop/)

### Inferences
- Technically there is an authorised API, but using it for a portfolio means holding each client's КЕП key or a delegated signature. That is a trust and security burden a foreign one-person vendor will struggle to carry against Вчасно (itself a КЕП provider).
- Limit monitoring computed only from uploaded statements is feasible without any API, but it is a by-product of niche 1 rather than a stand-alone product.

### Gaps
- VAT 1 million UAH threshold rules for group 3 and ПРРО trigger rules: only search snippets seen, not verified; not cited as fact.
- КВЕД-mismatch detection: no source or tool found.
- Вчасно.Звіт and Taxer pricing for accountants and current Opendatabot tariffs: not obtained.
- How signature delegation works for API access (page `edocuments-sign-delegation.html`) was not read.

## 6. White-label client-facing kit for private accountants

### Takeaway
No evidence of demand found. Nothing in Ukrainian sources shows accountants asking for branded invoices, reminders in their name or a client cabinet.

### Cited Findings
- Branded client portals are a selling point of international practice-management tools (TaxDome) — [TaxDome](https://taxdome.com/blog/client-portals-for-accountants)
- Вчасно.Звіт offers accountants one-click sending of tax payment slips to the client's bank, a neighbouring "serve the client from the accountant's tool" feature — [7eminar, 06.10.2025](https://7eminar.ua/news/13030-yak-legko-vesti-kilka-fopiv-i-ne-zaplutatisya-sekreti-efektivnoyi)

### Inferences
- This is the cheapest niche for rakhuno to test because the invoice/act generator and reminder emails already exist; it needs no data access and no Ukrainian entity. But it should be treated as an unvalidated hypothesis and tested in the planned accountant interviews before any build.

### Gaps
- No Ukrainian accountant forum threads, product pages or surveys found on white-label or client-cabinet needs.
- No pricing reference for such a product in Ukraine.

## 7. Other candidates checked

### Takeaway
Військовий облік is a non-niche for FOPs (they are outside the regime). Two-language documents for foreign clients and Дія.City gig-contract paperwork have plenty of media coverage but no measured unmet demand was found; FOP closing from abroad has explainer coverage.

### Cited Findings
- FOPs are not on the list of entities obliged to keep military records under Resolution No. 1487; the 59,500 UAH employer fine does not apply to them; a FOP cannot reserve (бронювати) itself or employees; bills 13331 and 11332 on economic reservation of FOPs have sat in committee since 2024 — [7eminar, 16.09.2026](https://7eminar.ua/news/24235-bronyuvannya-ta-viiskovii-oblik-fop-u-2026-2027-rokax); [Дебет-Кредит](https://news.dtkt.ua/labor/labor-relations/111503-fopi-ne-povinni-vesti-viiskovii-oblik-i-ne-mozut-broniuvati-pracivnikiv-pravila-u-2026-roci)
- Gig contracts are civil-law contracts between a Дія.City resident and a gig specialist (Law No. 1667-IX); DOU has published a contract template and explainers — [DOU](https://dou.ua/lenta/articles/how-gig-contracts-work/); [DOU](https://dou.ua/lenta/articles/cards-about-gig-contracts/)
- Closing a FOP from abroad in 2026 has a dedicated legal explainer (three methods; "Дія is not the closing of a FOP") (snippet only) — [Дебет-Кредит](https://news.dtkt.ua/simple/common/109607-zakriti-fop-z-za-kordonu-u-2026-roci-pravovii-analiz-proceduri-cerez-diiu-ta-likvidaciina-zvitnist)
- A May 2026 article covers what a FOP must consider in service contracts with non-residents (snippet only) — [Ліга Закон](https://buh.ligazakon.net/news/244320_zed-poslugi-dlya-nerezidenta-shcho-ma-vrakhuvati-fop)

### Inferences
- Gig-contract documents are produced by the Дія.City company, not the individual, so the buyer would be IT employers with legal teams; poor fit for a FOP-facing tool.
- Bilingual invoice/act for non-resident clients pairs naturally with niche 2 (the same IT/freelance FOP needs both the document and the NBU-rate income figure) and with rakhuno's current generator.

### Gaps
- No generators or templates for bilingual contracts/invoices were surfaced, and no demand data; cannot say whether this is unserved or just not found.
- e-ТТН, invoice factoring, FOP opening/closing service prices: not researched.

## 8. Generative AI on statements and photos: legal and trust issues

### Takeaway
No Ukrainian rule was found that forbids an accountant or their vendor from processing client statements with AI, but cross-border transfer of personal data is conditional under Law No. 2297-VI art. 29, a GDPR-style replacement law is in progress, and the one Ukrainian competitor (JDOC) sells on a 24-hour deletion promise. Trust, not law, is the likely blocker for a foreign vendor.

### Cited Findings
- Law No. 2297-VI art. 29: transfer of personal data to foreign parties is allowed only where the receiving state ensures adequate protection, with listed exceptions (e.g. the controller provides guarantees); the article was amended in February 2024 (snippet only) — [Law text, art. 29](https://kodeksy.com.ua/pro_zahist_personal_nih_danih/statja-29.htm)
- Draft law No. 8153 (GDPR/Convention 108+ alignment, new fines, 72-hour breach notification) passed first reading; its status at December 2026 was not confirmed (snippet only) — [Ombudsman, 14.03.2025](https://www.ombudsman.gov.ua/news_details/reformuvannya-sistemi-zahistu-personalnih-danih-yaki-osnovni-kroki-zrobleni); [Юридична газета, 05.06.2025](https://yur-gazeta.com/publications/practice/zahist-intelektualnoyi-vlasnosti-avtorske-pravo/gdpr-poukrayinski-klyuchovi-aspekti-zp-8153-pro-zahist-personalnih-danih.html)
- Bank secrecy (Law No. 2121-III arts. 60-62) binds banks: it covers information about a client that became known to the bank in servicing them; disclosure at the client's own initiative to an authorised third party is a recognised ground and must be explicit, limited in scope and purpose, and revocable — [Юридична газета, 24.09.2026](https://yur-gazeta.com/publications/practice/bankivske-ta-finansove-pravo/bankivska-taemnicya-v-umovah-open-banking-dostup-tretih-osib-do-danih-klienta.html)
- JDOC states originals, temporary copies and results are stored no more than 24 hours; it does not say where processing happens or which model is used — [JDOC](https://jdoc.net.ua/service-description)
- Taxer/ПУМБ announcement stresses the service "receives only the data needed for accounting" and has no access to account management — [Finance.ua, 08.10.2026](https://news.finance.ua/ua/pumb-i-takser-zapustyly-avtomatychnu-synhronizaciyu-vypysky-dlya-fop-menshe-rutyny-bil-she-chasu-na-biznes)
- The bar association published a November 2026 piece warning that uploading case materials to a public AI service can amount to disclosure of attorney secrecy; neither the profile law nor ethics rules contain AI-specific norms (snippet only) — [НААУ](https://unba.org.ua/publications/print/12486-zruchnist-shi-zakinchuet-sya-tam-de-nastae-vidpovidal-nist-za-rozgoloshennya-advokats-koi-taemnici.html)

### Inferences
- Bank secrecy is the bank's duty; once a client hands their own statement to an accountant, the governing regime is personal data law plus the accountant-client contract. A statement contains third parties' names, IBANs and tax numbers, so the accountant is passing on other people's personal data to the vendor and its AI sub-processor.
- Practical requirements for any of niches 1-3: a data processing clause in the offer, a named sub-processor list, EU-region processing, zero-retention API settings, short deletion windows (match JDOC's 24 hours), and an option to process deterministic formats (CSV/XLSX) without any model call.
- Incumbents signal the trust bar ("only the data needed", bank-side consent in the app). A Turkey-based solo vendor with no Ukrainian entity starts below it.

### Gaps
- No Ukrainian regulator guidance or case found on accountants using AI or foreign cloud services for client data.
- Whether Turkey or the EU/US count as providing "adequate protection" under art. 29 as currently worded was not verified against the consolidated law text.
- Current status of draft law No. 8153 (second reading, entry into force) not confirmed.
