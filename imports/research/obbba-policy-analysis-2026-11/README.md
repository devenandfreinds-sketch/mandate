# The Big Beautiful Bill: who gains, who pays (policy analysis, November 2026)

**Scope:** United States, national. Public Law 119-21, the "One Big Beautiful Bill Act", signed July 4, 2025.
**Written:** 2026-11-29. **Published as:** the finding [`big-beautiful-bill-who-gains-who-pays`](https://mandate.city/findings/big-beautiful-bill-who-gains-who-pays). The finding's text lives in `client/src/content/findings.ts`.
**Status:** published analysis. Nothing in the seed data or import CSVs was changed.

**Sources:** this analysis mixes government sources (CBO, CRS, GAO, USDA) with think tanks, advocacy groups and news reports. The table below says which kind backs each claim. Where a figure also appears in an earlier Mandate brief, the table points to the CSV, so it can be checked offline.

Related briefs, whose data this analysis reuses:
- [`obbba-ledger-2026-11`](../obbba-ledger-2026-11/README.md): government-only ledger of the law's cost, distribution, SNAP and immigration enforcement.
- [`tax-jobs-obbba-brief-2026-11`](../tax-jobs-obbba-brief-2026-11/README.md): earlier brief with the Medicaid and SNAP savings chart.

---

## Charts

**Who receives the 2027 tax cut** (`charts/who_receives_the_2027_tax_cut.png`), from the ledger page. Joint Committee on Taxation, JCX-33-25. It scores the Senate-passed version of the bill, not the enacted law.

![Who receives the 2027 tax cut](charts/who_receives_the_2027_tax_cut.png)

**Change in household resources, poorest, middle and richest tenth** (CBO, as reported). The full ten-decile version is `cbo_household_resources_all_deciles.csv` in the ledger.

![Household resources by decile](../tax-jobs-obbba-brief-2026-11/charts/08_obbba_cbo_change_by_decile.png)

**Where the Medicaid and SNAP savings come from** (CRS, citing CBO).

![Medicaid and SNAP savings](../tax-jobs-obbba-brief-2026-11/charts/09_obbba_medicaid_snap_savings.png)

---

## Claims and sources

| Claim | Figure | Source | Kind | Mandate data |
|---|---|---|---|---|
| Bottom tenth loses, per year, 2026–2034 average | −$1,214 (−3.1%) | CBO distribution tool, Aug. 2025 | Government | `obbba-ledger-2026-11/data/cbo_household_resources_all_deciles.csv` |
| Top tenth gains, per year | +$13,622 (+2.7%) | CBO distribution tool | Government | same CSV |
| Middle-income households gain | about $800 to $1,200 | CBO distribution tool (5th decile $797, 6th $1,211) | Government | same CSV |
| Revenue lost to tax cuts, FY2025–2034 | $4.5 trillion | CBO publication 61570 | Government | `obbba-ledger-2026-11/data/cbo_budget_totals.csv` |
| Direct spending cuts | $1.1 trillion | CBO publication 61570 | Government | same CSV |
| Added to deficits | $3.394 trillion | CBO publication 61570 | Government | same CSV (rounded to 3,400) |
| Interest on added debt | $718 billion | CBO publication 61466 | Government | same CSV |
| Total with interest | $4.1 trillion | CBO publication 61466 | Government | same CSV |
| Total if temporary provisions made permanent | $5.0 trillion | CBO publication 61466 | Government | same CSV |
| Debt limit raised | +$5 trillion, to $41.1 trillion | CRS IF10292 (ledger cites CRS R48611) | Government | same CSV |
| SNAP cut over ten years | $187 billion ($186.65 billion), about 20% | CBO, via CRS R48552; the 20% share via CBPP | Government; advocacy source for the 20% | `tax-jobs-obbba-brief-2026-11/data/obbba_budget_and_coverage_effects.csv` |
| Medicaid cut over ten years | $990 billion ($989.7 billion) | CBO, via CRS R48633 and Georgetown CCF | Government | same CSV |
| Medicaid work requirement savings | $326 billion | CBO, via CRS R48633 | Government | chart 09 |
| More uninsured in 2034 | 10 million | CBO, via Georgetown CCF and Healthcare Dive | Government figure, secondary sources | ledger README |
| SNAP enrollment | 41.6 million (July 2025) to 36.1 million (July 2026) | USDA FNS monthly data | Government | `obbba-ledger-2026-11/data/usda_snap_monthly_participation.csv` |
| Neighborhood Access and Equity grants taken back | $2.4 billion | Transportation for America | Advocacy group | none |
| Environmental and Climate Justice grants | unspent balance of $2.8 billion rescinded | Sidley Austin; GAO B-337485 | Law firm; government | none |
| ICE funding through FY2029 | $74.85 billion vs. about $10 billion a year | CRS R48704 (in the ledger) | Government | `obbba-ledger-2026-11/data/immigration_enforcement.csv` |
| ICE detention | $45 billion | CRS R48704 | Government | same CSV |
| Detention capacity | about 59,000 to 100,000 beds | Brennan Center; Reason | Think tank; magazine | none |
| Staffing and operations | about $30 billion, 10,000 more officers | Brennan Center; Reason | Think tank; magazine | none |
| 287(g) agreements | about $2 billion | Brennan Center; Reason | Think tank; magazine | none |
| Border wall | $46.5 billion | Axios (CRS R48704 gives $46.55 billion) | News; government | same CSV |
| Daily ICE detention population | up 71%, to 67,204 (Jan. 2025 to Apr. 2026) | GAO-26-108886 | Government | same CSV |
| Boyle quote | "would be one of the largest transfers of wealth…" | House Budget Committee Democrats press release, June 12, 2025 | Congressional office | checked against the release |
| Smith quote | "the legislation doubles down on pro-growth, pro-family policies…" | Roll Call, June 12, 2025 | News | checked against the article |

Both quotes were checked word for word against the sources above on 2026-11-29.

---

## Limits

- **CBO's household figures are projections.** They are averages for 2026–2034 in 2025 dollars, not changes that have already happened.
- **CBO's distribution leaves things out:** tariffs, interest on the added debt, and effects on economic growth.
- **The June 12, 2025 CBO analysis quoted in the conclusion** covered the House-passed bill. The household figures in the body come from CBO's August 2025 analysis of the enacted law.
- **Several figures come from non-government sources.** The ICE breakdown (detention beds, staffing, 287(g)), the Neighborhood Access and Equity amount and the 20% SNAP share come from think tanks, advocacy groups and law firms. They should be checked against the law's text or a CRS report before they are reused elsewhere.
