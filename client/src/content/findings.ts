export interface FindingSource {
  label: string;
  url: string;
}

export interface FindingSection {
  heading: string;
  paragraphs: string[];
  /** A short, visually distinct aside within the section: used for flagged uncertainty, not a footnote. */
  note?: string;
}

export interface Finding {
  slug: string;
  title: string;
  dek: string;
  publishedDate: string;
  category: string;
  /** Byline. Omit for Mandate's own staff-researched findings (the default, unattributed). */
  author?: string;
  sections: FindingSection[];
  sources: FindingSource[];
}

export const findings: Finding[] = [
  {
    slug: "chicago-dc-pension-gap",
    title: "Chicago vs. DC: The 76-Point Pension Gap",
    dek: "Washington DC's pension system is 104% funded. Chicago's is 28%. They're reported the same way, in the same year, and the gap isn't quite what it looks like.",
    publishedDate: "2026-09-13",
    category: "Fiscal Health",
    sections: [
      {
        heading: "The question",
        paragraphs: ["Is DC's pension system actually better run than Chicago's, or is something else going on?"],
      },
      {
        heading: "What the data shows",
        paragraphs: [
          "Chicago has four city pension funds: general employees, laborers, police, and fire. As of FY2025 they're funded at 28%, 44%, 26%, and 25%. Combined, that's 28.1%, the number usually quoted, though it papers over the fact that the laborers' fund is funded almost twice as well as the other three.",
          "DC's retirement system, which covers teachers, police, and fire, is 104.2% funded. It holds more assets than liabilities.",
          "Both figures come from the same fiscal year and the same accounting standard. The gap between them is 76 percentage points.",
        ],
      },
      {
        heading: "Controls",
        paragraphs: [
          "A couple of things worth checking before taking that gap at face value.",
          "One is the investment-return assumption each city uses to value its liabilities. A rosier assumption makes the math easier, and that's not what's happening here: DC actually assumes a more conservative return (6.25%) than Chicago does (6.65–6.75%). If anything, matching assumptions would widen the gap, not close it.",
          "The other question is whether the two numbers even cover the same workers. Not quite. Chicago's figure includes general city employees and laborers, ordinary municipal staff. DC doesn't run a pension fund for that group at all; they're on a 401(k)-style account instead, which can't accumulate unfunded liability the way a pension can. That explains some of the gap. It's not most of it.",
        ],
      },
      {
        heading: "The complication",
        paragraphs: [
          "In 1997, Congress did something for DC that it has never done for Chicago. It took on DC's oldest pension debt directly, everything police officers, firefighters, and teachers had earned before mid-1997, and shifted responsibility for paying it to the U.S. Treasury.",
          "That left DC's pension system covering only benefits earned after that date. Instead of a decades-deep shortfall, it's had a clean run of under 30 years, with the older debt sitting on the federal government's books instead of the District's.",
          "Chicago got no equivalent deal. The full liability its four funds have built up since they were created is still on the city's own books. No other level of government has taken any of it off Chicago's hands.",
          "Given that, DC's 104% says less about superior management than about which decades of debt DC was still on the hook for in the first place.",
        ],
        note: "One thing not fully confirmed: whether judges were part of that same 1997 arrangement. They're handled through a similar federal program, but the specific language tying them to it wasn't something we could pin down from the source we had.",
      },
      {
        heading: "What this means",
        paragraphs: [
          "The takeaway probably isn't \"fund your pensions the way DC does.\" It's closer to this: past a certain depth, a city may not be able to grow or budget its way out of a pension shortfall on its own. It needs another government to absorb part of the debt. DC had that happen in 1997. Chicago hasn't, and there's no existing process for it to ask.",
        ],
      },
      {
        heading: "What this doesn't show",
        paragraphs: [
          "None of this means Chicago is managing its pensions well; there's no version of Chicago that got debt relief to compare against, because that hasn't happened. It also isn't a clean police-to-police or fire-to-fire comparison, since DC reports teachers, police, and fire as one combined figure. And it doesn't touch Chicago's teachers, who have their own separate pension fund outside the four covered here.",
        ],
      },
    ],
    sources: [
      { label: "City of Chicago, FY2025 Annual Comprehensive Financial Report (pension fund schedule)", url: "https://www.chicago.gov/content/dam/city/depts/fin/supp_info/CAFR/2025CAFR/2025%20ANNUAL%20COMPREHENSIVE%20FINANCIAL%20REPORT__v2.pdf" },
      { label: "DC Retirement Board, Actuarial Valuations as of October 1, 2025", url: "https://dcrb.dc.gov/sites/default/files/dc/sites/dcrb/DCRB%202025%20Valuation.pdf" },
      { label: "DC 401(a) Retirement Plan Summary", url: "https://dchr.dc.gov/sites/default/files/dc/sites/dchr/page_content/attachments/DC401PlanBrochure.pdf" },
      { label: "Code of the District of Columbia § 1-901.01 (the 1997 pension transfer, in DC's own words)", url: "https://code.dccouncil.gov/us/dc/council/code/sections/1-901.01" },
      { label: "GAO, \"D.C. Pensions: Plans Consuming Growing Share of District Budget,\" 1994", url: "https://www.gao.gov/products/t-hehs-94-192" },
    ],
  },
  {
    slug: "fc-barcelona-vs-citadel-miami",
    title: "FC Barcelona vs. Citadel",
    dek: "What does this say about Miami's governance strategy?",
    publishedDate: "2026-09-27",
    category: "Economic Development",
    author: "Deven Mishra",
    sections: [
      {
        heading: "What does this say about Miami's governance strategy?",
        paragraphs: [
          "In recent years, many companies have moved down to more \"lifestyle\" cities. Few cities have been affected by this boom quite as much as Miami. It has seen major moves down south, particularly from the North.",
          "Some of the most prominent moves have been FC Barcelona's North American commercial operations from NYC to Miami and Citadel from Chicago to Miami. These two moves tell us quite a bit about Miami's governance strategy.",
          "FC Barcelona was courted by Miami's business development institutions and supported by the government to move its commercial operations down to the city. FC Barcelona was given a business grant to move its commercial operations to Miami. FC Barcelona still has a soccer academy based in NYC.",
          "Citadel has been studied quite extensively, but essentially, it boils down to this: Ken Griffin, CEO of Citadel, has stated that there were two reasons that pushed the firm away from Chicago. While Miami's lifestyle and tax benefits are often discussed, Griffin stated that taxes were not a factor in his decision. His concerns instead centered on Chicago's business environment and public safety.",
        ],
      },
      {
        heading: "FC Barcelona",
        paragraphs: [
          "FC Barcelona conveys a cohesive strategy of appealing to international business very directly through sports branding and commercial partnerships.",
          "However, it is evident that, in terms of fostering and attracting talent itself, Miami is still not on the same level as its Northern counterparts.",
          "Though FC Barcelona has moved its North American commercial operations to Miami, its football club remains in Barcelona, and its academy network continues to operate in other cities, including New York.",
          "The broader question is whether Miami can translate its success in attracting international businesses into a more developed talent ecosystem.",
        ],
      },
    ],
    sources: [],
  },
  {
    slug: "durham-lowest-tax-rise-with-a-catch",
    title: "Durham's Lowest Tax Rise in 15 Years Came With a Catch",
    dek: "Reform UK's first budget for Durham County Council set council tax at 1.99%, the smallest increase in 15 years. Weeks earlier, the same administration cut rebates for roughly 26,000 of the county's lowest-income households.",
    publishedDate: "2026-09-28",
    category: "Fiscal Health",
    sections: [
      {
        heading: "The question",
        paragraphs: [
          "Reform UK campaigned on lower taxes. Its first full budget for Durham County Council delivered the smallest council tax increase in 15 years. Did every resident get the same deal?",
        ],
      },
      {
        heading: "What the data shows",
        paragraphs: [
          "On 11 February 2026, Durham County Council set its 2026/27 council tax increase at 1.99%, entirely from the adult social care precept, with 0% on the core rate. Full Fact independently verified this as the lowest increase in 15 years and found that no Reform-controlled upper-tier council in England had cut council tax in cash terms.",
          "Three months earlier, on 19 November 2025, the same Reform cabinet voted to cut the cap on the Council Tax Reduction Scheme for working-age claimants from 100% to 90%, effective 1 April 2026. The change is expected to raise about £2.161 million a year by requiring council tax support recipients to pay at least 10% of their bill themselves, pulling an estimated 26,000 low-income working-age residents into paying council tax for the first time and reducing the rebate for roughly 2,400 more.",
          "Both decisions fall in the same budget cycle and the same financial year.",
        ],
      },
      {
        heading: "Controls",
        paragraphs: [
          "The 4.99% rise for 2025/26, the year before this one, is sometimes cited as evidence of how far Reform brought the rate down. That figure was set by the outgoing Liberal Democrat-led coalition in February 2025, three months before Reform took control, not by the administration it's being compared against.",
          "Council tax support schemes have been under pressure nationally since local welfare funding was devolved to councils in 2013, and caps get tightened under councils of every party facing budget shortfalls. Whether Durham's cut is a distinctively Reform choice, or the kind of tightening most financially stretched English councils are making regardless of who runs them, isn't something this piece can settle without a wider survey of other councils' 2025/26 and 2026/27 decisions on the same scheme.",
        ],
      },
      {
        heading: "The complication",
        paragraphs: [
          "A 1.99% headline increase describes what happens to a bill that was already being paid in full. For the roughly 26,000 residents newly required to cover 10% of a bill they weren't paying at all, the relevant comparison isn't 1.99%. It's the size of a bill that didn't exist for them the year before.",
          "The council's own justification for the two decisions differs. The LCTRS cut was argued on budgetary grounds, closing part of a projected four-year deficit. The 1.99% rate was framed as tax restraint. They were debated separately, even though they land on some of the same households' finances in the same year.",
        ],
      },
      {
        heading: "What this means",
        paragraphs: [
          "A single headline tax-rate figure can describe very different experiences depending on who's asked. Durham's 2026/27 budget held the general rate about as low as an English county council can while still funding adult social care, and it did that partly by asking its lowest-income residents to start covering more of their own bill.",
        ],
      },
      {
        heading: "What this doesn't show",
        paragraphs: [
          "This isn't evidence that Reform UK's low-tax platform is insincere, or that the Council Tax Reduction Scheme cut was avoidable given the council's finances. It also doesn't establish how Durham's approach compares to other councils managing similar shortfalls, Reform-led or otherwise, which would need a broader look at English council budgets for the same two years.",
        ],
      },
    ],
    sources: [
      { label: "Durham County Council, \"Council tax increase revised to 1.99 per cent,\" 11 February 2026", url: "https://www.durham.gov.uk/article/34796/News-Council-tax-increase-revised-to-1-99-per-cent" },
      { label: "Full Fact, \"Did Reform UK break its promises on council tax?,\" 9 April 2026 (updated 6 May 2026)", url: "https://fullfact.org/politics/reform-council-tax-record/" },
      { label: "Durham County Council, \"Consultation proposed on changes to council tax support\"", url: "https://www.durham.gov.uk/article/33290/News-Consultation-proposed-on-changes-to-council-tax-support" },
      { label: "Durham County Council, \"Residents invited to take part in consultation on proposed changes to Council Tax Reduction scheme\"", url: "https://www.durham.gov.uk/article/33412/News-Residents-invited-to-take-part-in-consultation-on-proposed-changes-to-Council-Tax-Reduction-scheme" },
      { label: "North East Bylines, \"Council tax shock for thousands of Durham's poorest – thanks to Reform UK,\" 22 November 2025", url: "https://northeastbylines.co.uk/news/politics/council-tax-shock-for-thousands-of-durhams-poorest-thanks-to-reform-uk/" },
      { label: "Durham County Council, \"Councillors to agree budget for next four years,\" February 2025", url: "https://www.durham.gov.uk/article/32465/News-Councillors-to-agree-budget-for-next-four-years" },
    ],
  },
  {
    slug: "greater-manchester-schools-who-runs-what",
    title: "Greater Manchester's Schools: The Mayor Doesn't Run Them, and Absence Has Fallen Back to England's Level",
    dek: "Greater Manchester's mayor has no power over schools, so Andy Burnham's education bet was a technical-education track, the MBacc. Meanwhile persistent absence across the ten boroughs nearly doubled after COVID and is only now coming down.",
    publishedDate: "2026-11-07",
    category: "Education",
    sections: [
      {
        heading: "Who runs what",
        paragraphs: [
          "The Greater Manchester Combined Authority and its mayor don't run schools. The ten borough councils still handle admissions, attendance enforcement and support for children with special educational needs. A growing share of schools are academies run by trusts that answer to the Department for Education in London, and the DfE's regional office approves academy changes.",
          "The mayor's real lever is skills and technical education. Greater Manchester has controlled its adult skills budget since 2019, and later devolution deals gave the combined authority more say over post-16 technical education.",
          "That's the sharpest contrast with Chicago, where Chicago Public Schools and its board run schools directly and the mayor's appointees have historically controlled that board. A Greater Manchester mayor can't be judged on school attendance or test scores the way a Chicago mayor can.",
        ],
      },
      {
        heading: "The flagship policy: the MBacc",
        paragraphs: [
          "The Greater Manchester Baccalaureate (MBacc), launched under Andy Burnham, is the combined authority's technical counterpart to the national EBacc, the set of GCSE subjects (English, maths, sciences, a language, history or geography) that the government uses to measure academic breadth. Each MBacc 'gateway' points 14-year-olds toward the GCSEs, then the T Levels and apprenticeships, that the city-region's main employers say they need.",
          "The combined authority's case is that the EBacc fits only a minority: by its count, around 40% of Greater Manchester pupils study for it and about a quarter pass every subject. It describes the MBacc as a route for the other two-thirds who won't go to university.",
          "Employer buy-in is the measurable part so far. The combined authority reported more than 700 new T Level placements pledged in the MBacc's first year, and more than 1,000 from over 350 employers by late 2025.",
          "Critics argue that a separate track sorts 14-year-olds early and could harden into a two-tier system that narrows options rather than widening them.",
        ],
        note: "Placement figures are the combined authority's own pledge counts, not placements actually completed. No independent evaluation of MBacc outcomes exists yet.",
      },
      {
        heading: "Persistent absence: what the data shows",
        paragraphs: [
          "England counts a pupil as 'persistently absent' if they miss 10% or more of possible school sessions, roughly one day a fortnight. That's close to the US definition of chronic absenteeism (10% or more of enrolled days), so the two can be compared, with care.",
          "Across Greater Manchester's ten boroughs, persistent absence was about 11% before the pandemic (10.5% in 2015/16, 11.6% in 2017/18). It jumped to 21.9% in 2021/22, more than one in five pupils, and has fallen each year since: 20.8%, 19.9%, and 18.1% in 2024/25. England followed almost the same path, from 10.5% in 2015/16 to 22.5% in 2021/22 and 18.1% in 2024/25.",
          "Secondary schools are the problem. In 2024/25, 22.7% of Greater Manchester secondary pupils were persistently absent, against 13.4% in primary schools.",
          "The spread between boroughs is wide. Salford was highest in 2021/22 at 26.0% and still is in 2024/25 at 20.6%, even though it has also fallen the most since the peak (5.5 points). Trafford, the most affluent borough, is lowest at 12.6%.",
        ],
        note: "Greater Manchester's figure is total persistent absentees divided by total enrolments across the ten boroughs, not an average of borough percentages. There is no 2019/20 data, and 2020/21 (12.9%) excludes lockdown closures, so it isn't comparable with other years.",
      },
      {
        heading: "Corrections to figures in circulation",
        paragraphs: [
          "Some widely shared numbers on this topic don't match the DfE's full-year statistics. Nationally, persistent absence rose from 10.5% (2015/16) to 22.5% (2021/22), not 10.1% to 20.5%. For Manchester city, the DfE's full-year figure for 2021/22 is 21.7%. The 23.5% figure in a council committee report probably comes from a different collection period.",
          "A claim that Oldham had the worst child poverty in Greater Manchester but one of the smallest absence increases also doesn't hold up on the full-year data. Oldham's rate doubled between 2015/16 and 2021/22, from 12.0% to 24.1%, which is roughly in the middle of the ten boroughs.",
        ],
      },
      {
        heading: "Other pressures",
        paragraphs: [
          "Greater Manchester has more 16- to 19-year-olds than it has college and sixth-form places, a result of a population bulge moving through the system. The government gave Greater Manchester and Leeds GBP10 million each in capital funding to add places.",
          "Families of children with special educational needs describe a postcode lottery between boroughs, with some councils missing the 20-week legal deadline for issuing education, health and care plans.",
        ],
      },
      {
        heading: "What this doesn't show",
        paragraphs: [
          "Absence trends in Greater Manchester say little about the mayor, who has no power over schools. They reflect borough councils, academy trusts and national DfE policy. That's why Mandate shows this as context for Greater Manchester rather than as part of a mayoral scorecard.",
          "It also isn't yet a like-for-like comparison with Chicago. CPS publishes attendance rates and a 'chronic truancy' measure that counts only unexcused absences. The comparable chronic absenteeism figure comes from the Illinois Report Card, which Mandate hasn't added yet.",
        ],
      },
    ],
    sources: [
      { label: "Department for Education, \"Pupil absence in schools in England\" (Explore Education Statistics), 2015/16 to 2024/25, data set \"Absence for persistent and severe absentees\"", url: "https://explore-education-statistics.service.gov.uk/find-statistics/pupil-absence-in-schools-in-england" },
      { label: "Mandate borough-level breakdown (CSV, from the DfE data above)", url: "https://github.com/devenandfreinds-sketch/mandate/blob/main/imports/research/gm-persistent-absence-by-borough-2015-2025.csv" },
      { label: "GMCA, \"Andy Burnham unveils plan to turbocharge growth in Greater Manchester with new technical education route: the Greater Manchester Baccalaureate\"", url: "https://www.greatermanchester-ca.gov.uk/news/andy-burnham-unveils-plan-to-turbocharge-growth-in-greater-manchester-with-new-technical-education-route-the-greater-manchester-baccalaureate/" },
      { label: "GMCA, \"Mayor joins students celebrating exam results as Greater Manchester marks one year delivering the UK's first integrated technical education system\"", url: "https://greatermanchester-ca.gov.uk/news/mayor-joins-students-celebrating-exam-results-as-greater-manchester-marks-one-year-delivering-the-uk-s-first-integrated-technical-education-system" },
      { label: "GMCA, \"Landmark moment for technical education in Greater Manchester as employers pledge 1000 new industry placements\"", url: "https://www.greatermanchester-ca.gov.uk/news/landmark-moment-for-technical-education-in-greater-manchester-as-employers-pledge-1000-new-industry-placements/" },
      { label: "GMCA, MBacc introduction for educators", url: "https://www.greatermanchester-ca.gov.uk/media/5kuj4j0i/mbacc-introductionforeducators-notes-plaintext-1.pdf" },
      { label: "Oldham Chronicle, \"The new route for the two-thirds of young people who don't go to university\"", url: "https://www.oldham-chronicle.co.uk/news-features/139/main-news/151830/the-new-route-for-the-twothirds-of-young-people-who-don%E2%80%99t-go-to-university" },
      { label: "Mancunian Matters, poverty and school absence in Greater Manchester", url: "https://www.mancunianmatters.co.uk/?p=142980" },
      { label: "Manchester City Council, \"School Attendance in Manchester\"", url: "https://democracy.manchester.gov.uk/documents/s35470/School%20Attendance%20in%20Manchester.pdf" },
      { label: "FE Week, 16-19 population bulge capital funding", url: "https://feweek.co.uk/?p=145485" },
      { label: "Local Government Lawyer, \"Manchester region wins greater devolved powers\"", url: "https://localgovernmentlawyer.co.uk/governance/314-governance-a-risk-articles/655-manchester-region-wins-greater-devolved-powers" },
    ],
  },
  {
    slug: "us-farm-tariff-aid-30-percent-of-income",
    title: "Federal Aid Is Now 30% of U.S. Farm Income, and Farm Bankruptcies Are Still Rising",
    dek: "Washington's $12 billion 'bridge' payment for tariff-hit farmers is only part of a record year of federal farm payments. They hold average farm income steady, but market income is falling, debt is at a record, and Chapter 12 filings keep climbing.",
    publishedDate: "2026-11-10",
    category: "Trade & Agriculture",
    sections: [
      {
        heading: "The question",
        paragraphs: [
          "How are American farmers coping with the tariff fight, and with the aid that was meant to bridge it? This is a national question rather than a city one: none of the six cities Mandate tracks is a farm economy.",
        ],
      },
      {
        heading: "What the aid is",
        paragraphs: [
          "The Farmer Bridge Assistance program, announced in December 2025, is a $12 billion package. $11 billion goes to row crops as a one-time payment per acre planted in 2025; the rest goes to specialty crops through a separate program. Payments were capped at $155,000 per person or entity, farmers with average adjusted gross income over $900,000 were excluded, and the money was due out by February 28, 2026.",
          "It isn't a rebate. Farmers don't get back the tariffs they paid; they get a flat payment per acre, set crop by crop.",
          "The rates are very uneven. Rice gets $132.89 an acre and cotton $117.35. Corn gets $44.36, wheat $39.35, and soybeans $30.88, even though soybeans are the crop most exposed to lost Chinese demand. Flax is lowest, at $8.05.",
        ],
      },
      {
        heading: "What the data shows",
        paragraphs: [
          "USDA's Economic Research Service forecasts $47.4 billion in direct government payments to farms in 2026, up $19.5 billion (about 70%) in a year and the highest in its 2019–2026 series. That's 29.9% of the $158.4 billion forecast net farm income. In 2024 the share was 7.9%.",
          "Even with that money, net farm income is forecast to fall 2.6% in 2026, or 5.5% after inflation. Strip out government payments and net crop-insurance payments and ERS has farm income falling $34 billion, or 26%, to its lowest level since 2020.",
          "Costs and debt are both up. Total farm expenses are forecast at $492.8 billion (+4.5%) and farm debt at a record $605.1 billion (+4.6%).",
          "Chapter 12, the bankruptcy chapter for family farms, tells the same story. Filings rose from 216 in 2024 to 315 in 2025, up 46%. In the first nine months of 2026 there were 292, against 246 in the same period of 2025, up 19%.",
        ],
      },
      {
        heading: "The complication",
        paragraphs: [
          "Most of this year's jump in federal payments isn't tariff aid. ERS expects about $15 billion in 2026 from the Farm Bill's Agricultural Risk Coverage and Price Loss Coverage programs, which pay out automatically when crop prices or revenues fall. That's more than the forecast rise in the bridge payments and other ad hoc aid combined.",
          "So the headline \"30% of farm income\" is mostly a price story with tariff aid on top, not tariff aid alone.",
        ],
      },
      {
        heading: "What this means",
        paragraphs: [
          "The aid has kept average farm finances close to break-even. ERS forecasts median farm-household income at $108,460, up about 5%. But the share of farm income that now comes from Washington is back to pandemic-era levels, and debt and bankruptcies are rising underneath it. The farms most exposed are the ones that rely most on markets the trade fight has hit, soybeans above all.",
        ],
      },
      {
        heading: "What this doesn't show",
        paragraphs: [
          "Chapter 12 only covers farmers who make most of their income from farming, so it understates distress among part-time and smaller farms. ERS's 2026 figures are forecasts, not final numbers. And the per-acre rates say nothing about whether each crop's payment matches what that crop actually lost; USDA didn't publish a loss-by-crop calculation alongside the rates.",
        ],
        note: "The per-acre rates come from farmdoc daily's tabulation of USDA's December 31, 2025 announcement, because the USDA page refused automated access. The bankruptcy counts are U.S. Courts data as compiled by the American Farm Bureau Federation and the National Agricultural Law Center. Both should be checked against the primary documents.",
      },
    ],
    sources: [
      { label: "USDA Economic Research Service, U.S. farm sector financial indicators 2019–2026F (September 3, 2026 forecast)", url: "https://www.ers.usda.gov/data-products/farm-income-and-wealth-statistics/data-files-us-and-state-level-farm-income-and-wealth-statistics" },
      { label: "USDA Economic Research Service, farm income forecast webinar transcript, September 3, 2026", url: "https://www.ers.usda.gov/sites/default/files/2026_09_03%20Webinar%20Transcript_Farm%20Income.pdf" },
      { label: "USDA, \"USDA Announces Commodity Payment Rates for Farmer Bridge Assistance Program\" (December 31, 2025)", url: "https://www.usda.gov/about-usda/news/press-releases/2025/12/31/usda-announces-commodity-payment-rates-farmer-bridge-assistance-program" },
      { label: "farmdoc daily (University of Illinois), \"Farmer Bridge Assistance Program Payment Rates\" (January 6, 2026)", url: "https://farmdocdaily.illinois.edu/2026/01/farmer-bridge-assistance-program-payment-rates.html" },
      { label: "Federal Register, Farmer Bridge Assistance (FBA) Program notice (February 23, 2026)", url: "https://www.federalregister.gov/documents/2026/02/23/2026-03456/farmer-bridge-assistance-fba-program" },
      { label: "University of Arkansas System Division of Agriculture / National Agricultural Law Center, Q3 2026 Chapter 12 filings (October 22, 2026)", url: "https://www.uaex.uada.edu/media-resources/news/2026/october/10-22-2026-ark-nalc-q3-bankruptcies.aspx" },
      { label: "Investigate Midwest, \"Farm bankruptcies jumped 46% in 2025\" (AFBF analysis of U.S. Courts data)", url: "https://investigatemidwest.org/2026/02/25/farm-bankruptcies-jumped-46-in-2025-as-debt-loads-and-costs-rise/" },
      { label: "Mandate research brief with charts and CSVs (six-city social brief, November 2026)", url: "https://github.com/devenandfreinds-sketch/mandate/blob/main/imports/research/six-city-social-brief-2026-11/README.md" },
    ],
  },
  {
    slug: "school-spending-vs-test-scores-six-cities",
    title: "More School Money Doesn't Predict Higher Test Scores in Big Cities. Poverty Does.",
    dek: "Across 26 large US school districts, per-pupil spending has almost no link to NAEP scores, while child poverty explains most of the gap. Washington State and Greater Manchester show the same pattern. New York and DC beat what their poverty predicts; Chicago lands right on it.",
    publishedDate: "2026-11-10",
    category: "Education",
    sections: [
      {
        heading: "The question",
        paragraphs: [
          "Do cities that spend more per pupil get better test scores? We checked Chicago, New York City, Washington DC, Seattle and Greater Manchester against their peers, using only government data. Dublin can't be checked: Ireland doesn't publish test results by area.",
        ],
      },
      {
        heading: "What the data shows",
        paragraphs: [
          "NAEP, the national test given the same way in every US city, is the only fair way to compare Chicago, New York and DC. Across the 26 big-city districts NAEP tested in 2024, per-pupil spending and average scores are essentially unrelated (r = -0.15). Child poverty is strongly related (r = -0.82): poorer districts score lower almost without exception.",
          "New York spends $35,796 per pupil (fiscal 2024), DC Public Schools $31,529 and Chicago $24,330. On NAEP, New York averages 5.0 points below the national public-school mean across 4th and 8th grade reading and math, DC 4.7 below and Chicago 8.5 below.",
          "Seattle isn't in NAEP's city sample, so we compared it with Washington's 31 other districts over 10,000 students on the state test. Same result: spending and scores are unrelated (r = -0.15), and the share of low-income students predicts scores almost perfectly (r = -0.94). Seattle spends $22,564 per pupil and 63% of its students meet the state standard.",
          "In Greater Manchester, the boroughs that get the most school funding per pupil have the lowest GCSE scores (r = -0.56 across the ten boroughs), because England's funding formula sends more money where there is more disadvantage. Trafford gets the least (about GBP 5,900 per pupil) and scores highest, helped by its selective grammar schools.",
        ],
      },
      {
        heading: "Controls",
        paragraphs: [
          "Because funding formulas give poorer districts more money, a raw comparison makes money look useless or even harmful. Holding poverty constant, extra spending shows a small positive association with scores in all three places (partial r = +0.19 across US cities, +0.07 in Washington, +0.11 in Greater Manchester), but none is statistically significant.",
          "Against a model using both spending and poverty, New York scores about 5 points better than expected and DC about 7 better. Chicago scores almost exactly as expected.",
        ],
        note: "These are district-level correlations. They can't show whether a given dollar raises scores, and they say nothing about how money is spent inside a district. Spending isn't adjusted for local wage costs, which are much higher in New York and Seattle.",
      },
      {
        heading: "Dublin",
        paragraphs: [
          "Ireland funds schools centrally at national per-pupil rates, with extra money for disadvantaged schools under DEIS, and publishes no test results by school or county. The Educational Research Centre's 2021 national assessment found pupils in the most disadvantaged urban schools still score about 30 points below other urban pupils, the same gap as in 2014.",
        ],
      },
    ],
    sources: [
      { label: "U.S. Census Bureau, Annual Survey of School System Finances, FY2024 (Table 18 and individual unit file)", url: "https://www.census.gov/data/tables/2024/econ/school-finances/secondary-education-finance.html" },
      { label: "NCES, The Nation's Report Card: NAEP 2024 Trial Urban District Assessment (Data Service)", url: "https://www.nationsreportcard.gov/" },
      { label: "U.S. Census Bureau, Small Area Income and Poverty Estimates, school districts 2024", url: "https://www.census.gov/programs-surveys/saipe.html" },
      { label: "Washington OSPI Report Card data (assessment, per-pupil expenditure, enrollment), data.wa.gov", url: "https://data.wa.gov/" },
      { label: "Department for Education, Key stage 4 performance 2024/25 (Explore Education Statistics)", url: "https://explore-education-statistics.service.gov.uk/find-statistics/key-stage-4-performance" },
      { label: "Department for Education, National funding formula tables for schools and high needs: 2025 to 2026", url: "https://www.gov.uk/government/publications/national-funding-formula-tables-for-schools-and-high-needs-2025-to-2026" },
      { label: "Educational Research Centre, NAMER 2021 DEIS report", url: "https://www.erc.ie/wp-content/uploads/2025/12/B23572-NAMER-DEIS-report-Online.pdf" },
      { label: "Mandate research files (CSV and method notes)", url: "https://github.com/devenandfreinds-sketch/mandate/blob/main/imports/research/six-city-civic-brief-2026-11.md" },
    ],
  },
  {
    slug: "big-beautiful-bill-who-gains-who-pays",
    title: "The Big Beautiful Bill: Who Gains, Who Pays",
    dek: "CBO projects that the 2025 budget law leaves the poorest tenth of households $1,214 a year worse off while the richest tenth gain $13,622. It cuts Medicaid and SNAP, adds $3.4 trillion to deficits, and gives ICE $74.85 billion.",
    publishedDate: "2026-11-29",
    category: "Federal Budget",
    sections: [
      {
        heading: "Who gains and who pays",
        paragraphs: [
          "The One Big Beautiful Bill Act was signed by President Trump on Independence Day, July 4, 2025. The law gives most of its tax cuts to the highest earners and pays for them in part by cutting food aid, health coverage, and programs for low-income, high-need communities. It adds $3.4 trillion to federal deficits and funds record spending on immigration enforcement.",
          "The Congressional Budget Office (CBO) found that, even with the tax cuts, the Medicaid and SNAP changes leave households in the bottom tenth with about 3.1% less income, a loss of $1,214 a year. The wealthiest tenth gain about $13,622 a year on average (2.7% of income), and middle-income households gain about $800 to $1,200.",
        ],
        note: "CBO's household figures are projections, averaged over 2026–2034 in 2025 dollars, not changes that have already happened. They leave out tariffs, interest on the added debt and effects on economic growth.",
      },
      {
        heading: "Cuts to food aid, health coverage and community programs",
        paragraphs: [
          "SNAP is cut by $187 billion over ten years, about 20%. Medicaid is cut by $990 billion over ten years, and the work requirement alone accounts for $326 billion. CBO projects that 10 million more people will be uninsured in 2034. SNAP enrollment fell from 41.6 million people in July 2025 to 36.1 million in July 2026, and Medicaid work requirements begin at the turn of 2027.",
          "The law also took back $2.4 billion in Neighborhood Access and Equity grants, which often supported underserved neighborhoods and areas of need. It rescinded the unspent balance of the $2.8 billion Environmental and Climate Justice grant program, which funded community groups in disadvantaged, often low-income communities.",
          "Other cuts include programs for diesel emissions reduction, air pollution in schools, and environmental and climate data collection. Many communities rely on these resources. Cuts to Medicaid, SNAP, and community grants fall hardest on struggling low-income communities and widen the gap between high- and low-income households.",
        ],
      },
      {
        heading: "How the Big Beautiful Bill adds up",
        paragraphs: [
          "CBO estimates that the One Big Beautiful Bill Act's tax cuts will reduce federal revenue by about $4.5 trillion from 2025 to 2034. Its $1.1 trillion in spending cuts, mostly to Medicaid and SNAP, only cover about a quarter of that, so the law adds $3.394 trillion to deficits. Interest on the extra borrowing adds another $718 billion, bringing the total to $4.1 trillion. If Congress makes the temporary tax breaks for tips, overtime and seniors permanent after 2028, the cost rises to $5.0 trillion.",
          "The law also raised the debt limit by $5 trillion, to $41.1 trillion, which lets the government keep borrowing.",
        ],
      },
      {
        heading: "Immigration enforcement",
        paragraphs: [
          "ICE receives $74.85 billion through fiscal 2029, against a regular budget of about $10 billion a year. That is roughly seven years of budget in one law. It includes $45 billion for detention, enough to expand capacity from about 59,000 to 100,000 beds; about $30 billion for staffing and operations, including funding to hire 10,000 additional officers; and about $2 billion to expand 287(g) agreements, which let local police carry out federal immigration enforcement. The law also provides $46.5 billion for the border wall.",
          "Between January 2025 and April 2026, the average daily number of people in ICE detention rose 71%, to 67,204. The Big Beautiful Bill moves money away from public aid and toward immigration enforcement.",
        ],
        note: "The breakdown of ICE's money into detention beds, staffing and 287(g) agreements comes from analyses by the Brennan Center for Justice and Reason, not from a government table.",
      },
      {
        heading: "Conclusion",
        paragraphs: [
          "The One Big Beautiful Bill Act will shape federal tax and spending policy for years, and lawmakers still disagree sharply about who it helps. On June 12, 2025, the Congressional Budget Office (CBO) released an analysis finding that the bill would reduce resources for the lowest-income households, mainly because of cuts to Medicaid and SNAP, while the highest earners would gain the most. Rep. Brendan Boyle of Pennsylvania, the top Democrat on the House Budget Committee, had requested the analysis. In a statement released that day, he said it showed the bill \"would be one of the largest transfers of wealth from working families to the ultra-rich in American history.\"",
          "Republicans rejected that view. House Ways and Means Chairman Jason Smith, a Missouri Republican who helped write the bill's tax provisions, argued that \"the legislation doubles down on pro-growth, pro-family policies that directly benefit low- and middle-income families.\" Whether the law lives up to Smith's promise or Boyle's warning will depend on how its tax cuts, spending cuts and long-term costs actually play out for American families.",
        ],
      },
    ],
    sources: [
      { label: "Congressional Budget Office, \"How the 2025 Reconciliation Act (Public Law 119-21) Will Affect the Distribution of Resources Available to Households\" (August 2025)", url: "https://www.cbo.gov/interactive/2025-reconciliation-act" },
      { label: "Congressional Budget Office, \"Estimated Budgetary Effects of Public Law 119-21\" (July 21, 2025)", url: "https://www.cbo.gov/publication/61570" },
      { label: "Congressional Budget Office, \"Effects on Deficits and the Debt of Public Law 119-21\" (August 4, 2025)", url: "https://www.cbo.gov/publication/61466" },
      { label: "Congressional Research Service, \"The Debt Limit\" (IF10292, 2026)", url: "https://www.congress.gov/crs_external_products/IF/PDF/IF10292/IF10292.21.pdf" },
      { label: "USDA Food and Nutrition Service, SNAP national monthly data, FY2023–FY2026 (data as of October 9, 2026)", url: "https://www.fns.usda.gov/pd/supplemental-nutrition-assistance-program-snap" },
      { label: "U.S. Government Accountability Office, \"Immigration Detention: Waste and Performance Issues at Camp East Montana\" (GAO-26-108886, June 9, 2026)", url: "https://files.gao.gov/reports/GAO-26-108886/index.html" },
      { label: "U.S. Government Accountability Office, \"Environmental Protection Agency: Environmental and Climate Justice Block Grants Program\" (B-337485, October 7, 2026)", url: "https://www.gao.gov/products/b-337485" },
      { label: "House Budget Committee Democrats, \"CBO Analysis Shows Republican Budget Bill Sends Majority of Benefits to the Ultra-Rich\" (June 12, 2025)", url: "https://democrats-budget.house.gov/news/press-releases/cbo-analysis-shows-republican-budget-bill-sends-majority-benefits-ultra-rich" },
      { label: "Roll Call, \"CBO: GOP Budget Bill Would Take From the Poor, Give to the Rich\" (June 12, 2025)", url: "https://rollcall.com/2025/06/12/cbo-gop-budget-bill-would-take-from-the-poor-give-to-the-rich/" },
      { label: "Georgetown University Center for Children and Families, \"New CBO Health Coverage Estimates of Budget Reconciliation Law\" (August 14, 2025)", url: "https://ccf.georgetown.edu/2025/08/14/new-cbo-health-coverage-estimates-of-budget-reconciliation-law/" },
      { label: "Healthcare Dive, \"10 Million More Uninsured Under Trump, GOP Megabill: CBO\" (July 2025)", url: "https://www.healthcaredive.com/news/10-million-uninsured-trump-gop-megabill-congressional-budget-office-cbo/753739/" },
      { label: "Center on Budget and Policy Priorities, \"Republican Megabill Trades Essential Support to Low-Income People for Skewed Tax Cuts\" (2025)", url: "https://www.cbpp.org/research/federal-tax/republican-megabill-trades-essential-support-to-low-income-people-for-skewed" },
      { label: "Center on Budget and Policy Priorities, \"Congress Must Delay SNAP Cost Shift to Stanch SNAP Participation Losses\" (2026)", url: "https://www.cbpp.org/blog/congress-must-delay-snap-cost-shift-to-stanch-snap-participation-losses-which-far-exceed-cbos" },
      { label: "Committee for a Responsible Federal Budget, \"What's In the One Big Beautiful Bill Act?\" (2025)", url: "https://www.crfb.org/blogs/whats-one-big-beautiful-bill-act" },
      { label: "American Action Forum, \"CBO Estimates the Fiscal Impact of the One Big Beautiful Bill\" (August 2025)", url: "https://www.americanactionforum.org/insight/cbo-estimates-the-fiscal-impact-of-the-one-big-beautiful-bill/" },
      { label: "Transportation for America, \"Congress's New Budget Reconciliation Bill Takes Back Billions From Locally Led Projects Across the Country\" (July 8, 2025)", url: "https://t4america.org/2025/07/08/congresss-new-budget-reconciliation-bill-takes-back-billions-from-locally-led-projects-across-the-country/" },
      { label: "Sidley Austin, \"H.R.1: What You Should Know About the Environmental and Energy Provisions in the 'One Big Beautiful Bill' Act\" (July 2025)", url: "https://environmentalhealthsafetybrief.sidley.com/?p=6251" },
      { label: "Brennan Center for Justice, \"Big Budget Act Creates a 'Deportation-Industrial Complex'\" (2025)", url: "https://www.brennancenter.org/our-work/analysis-opinion/big-budget-act-creates-deportation-industrial-complex" },
      { label: "Reason, \"4 Ways the 'Big Beautiful Bill' Supercharged Trump's Immigration Crackdown\" (July 1, 2026)", url: "https://reason.com/2026/07/01/4-ways-the-big-beautiful-bill-supercharged-trumps-immigration-crackdown/" },
      { label: "Axios, \"How the GOP Spending Bill Will Fund Immigration Enforcement\" (July 3, 2025)", url: "https://www.axios.com/2025/07/03/immigration-spending-increases-trump-big-beautiful-bill" },
      { label: "Public Citizen, \"$75 Billion for ICE, Cuts for Citizens: How the Big Ugly Law Betrays Americans\" (2026)", url: "https://www.citizen.org/news/75-billion-for-ice-cuts-for-citizens-how-the-big-ugly-law-betrays-americans/" },
      { label: "Yahoo News, \"ICE Detention Funding Now 5 Times Higher Than Federal Prison System Budget\" (July 2025)", url: "https://www.yahoo.com/news/ice-detention-funding-now-5-183138907.html" },
      { label: "Mandate research files: claim-by-claim sources, charts and CSVs", url: "https://github.com/devenandfreinds-sketch/mandate/blob/main/imports/research/obbba-policy-analysis-2026-11/README.md" },
    ],
  },
];

export function getFindingBySlug(slug: string): Finding | undefined {
  return findings.find((f) => f.slug === slug);
}
