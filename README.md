Unemployment rates and labour-force participation rates for 182 countries and territories and 88 regional, income-group and other aggregates, every year from 1991, by sex and age, from the International Labour Organization's modelled estimates (ILOEST, November 2026 edition) on ILOSTAT. In 2025 the world unemployment rate was about 5%, close to its lowest since 1991, but for people aged 15-24 it was nearly 13%, about three and a half times the rate for adults 25 and over.

**Modelled estimates, one edition at a time.** ILO uses statistical models to fill gaps in national survey data and make countries comparable. Its own caveat: "Imputed observations are not based on national data, are subject to high uncertainty and should not be used for country comparisons or rankings." Years after 2025 are projections. ILO revises the whole series in each edition, so do not mix these values with other editions or with national statistics.

## What stands out

- **World unemployment is close to its lowest since 1991, at about 5%.** The world rate was 5.0% in 2025, just above the low of 4.9% in 2023 and 2024. It was 6.1% in 2000, 6.4% in 2009 and 5.6% in 2019, and the pandemic lifted it to 6.6% in 2020. ILO projects it to stay near 5% to 2029.
- **The youth unemployment rate is about three and a half times the adult rate.** In 2025 the world rate for young people (15-24) was 12.7% and the rate for adults 25 and over was 3.7%. In 1991 the youth rate was 10.2%, about three times the adult rate; the gap has widened from 6.7 to 9.1 points.
- **The youth rate is higher than the all-ages rate in 172 of the 175 countries with a 2025 estimate.** It was at least twice the all-ages rate in 117 of them.
- **Women are less likely to be in the labour force, and more likely to be unemployed.** Worldwide, 49.0% of women of working age took part in 2025, against 73.0% of men: a gap of 24 points, down from 28 in 1991. The world unemployment rate was 5.1% for women and 4.8% for men.
- **Participation has fallen.** The world participation rate fell from 65.2% in 1991 to 61.0% in 2025 (men from 79.5% to 73.0%, women from 51.1% to 49.0%).

## Data

Three tables. All values are percentages.

`data/unemployment-rate.csv`: one row per area, year, sex and age group (94,167 rows). Columns:

- `area_code`, `area`, `area_type`: ILOSTAT's area code and name. `area_type` is `country` (182 countries and territories), `world` (code X01), `world_income_group`, `region`, `region_income_group` or `other_grouping` (EU, G20, BRICS and so on). Aggregates overlap, so filter to `country` before counting or ranking countries.
- `year`: 1991 to 2029.
- `sex`: `total`, `female` or `male`.
- `age_group`: `15+` (the headline rate), `15-24` (youth) or `25+`.
- `unemployment_rate_pct`: the unemployed as a percentage of the labour force.
- `basis`: `observed` (ILO flags the value R, "Real value": national survey data), `estimate` (no ILO flag: model-based or imputed) or `projection` (2026 to 2029).

`data/labour-force-participation-rate.csv`: one row per area, year, sex and age group (125,556 rows). Same columns, with `participation_rate_pct` (the labour force as a percentage of the working-age population) and age groups `15+`, `15-24`, `25+` and `15-64`. ILO flags observed values only on this indicator's `AGE_AGGREGATE` series (15+ and the age bands 15-24, 25-54, 55-64, 65+), which are in the archived source file but not in this CSV, so here `basis` is `estimate` or `projection`.

`data/latest.csv`: one row per area (263 rows: 175 countries and 88 aggregates) for 2025, the last year with national data, with unemployment (total, female, male, youth 15-24) and participation (total, female, male) side by side. Handy for a first look or a map; the modelled-estimates caveat above applies to any country comparison.

Both long tables run 1991 to 2029 (ILO also publishes participation for 1990, left out for symmetry). Source file layout and the other age bands are in `archive/`.

## Caveats

- **These are modelled estimates, not national statistics.** Where a country has no usable survey for a year, ILO imputes the value; how much of each series is imputed varies. The unemployment table's `basis` column shows which values rest on national survey data (for 122 of 180 countries in 2019, but only 83 of 175 in 2025), but not the quality of the rest. ILO advises against using imputed values for country comparisons or rankings.
- **Years after 2025 are projections.** No unemployment value for 2026 to 2029 carries ILO's R flag, and ILO's table of contents lists the series to 2029. We label them `projection`; that label is our inference, not an ILO designation. The headline figures here use 2025.
- **Definitions.** Unemployed means without work, available for work and seeking work (13th International Conference of Labour Statisticians definition, which ILO uses for comparability across years). National figures use national definitions and often differ. The youth rate is a share of young people in the labour force, not of all young people, so it is not "the share of young people without a job".
- **Seven conflict-affected areas stop early.** ILO publishes no estimate for Syria after 2012, South Sudan after 2014, Afghanistan and Ukraine after 2021, Sudan after 2022, and Lebanon and the occupied Palestinian territory after 2023. They have no later rows and are not in `latest.csv`.
- **Very low and very high rates need care.** The model gives 2025 unemployment rates near zero for Qatar (0.1%) and Cambodia (0.3%), and youth rates above 50% for Djibouti, Eswatini and South Africa. These are model output; check national statistics before quoting them.
- **Each ILO edition revises past years.** Values here are the November 2026 edition. For the employment side (employed people by sector and sex) see the sister dataset [employment-by-sector](https://github.com/datasets/employment-by-sector), built the same way from the same ILOSTAT service.

## Source and licence

International Labour Organization, ILO Modelled Estimates (ILOEST), November 2026 edition, via ILOSTAT: "Unemployment rate by sex and age -- ILO modelled estimates, Nov. 2026 (%)" (indicator UNE_2EAP_SEX_AGE_RT_A, ILOSTAT last update 4 December 2026) and "Labour force participation rate by sex and age -- ILO modelled estimates, Nov. 2026 (%)" (EAP_2WAP_SEX_AGE_RT_A, last update 4 December 2026), from the bulk download service https://rplumber.ilo.org, retrieved 2026-12-06. ILOSTAT's own "Unemployment rate by sex and age (%)" (UNE_DEAP_SEX_AGE_RT_A) is a different series, harmonised from national surveys with gaps; we use the modelled one because it covers nearly every country and year (seven conflict-affected areas stop early, see Caveats) and has world aggregates.

Terms: ILO Rights and permissions, https://www.ilo.org/rights-and-permissions, section Data: "As of 3 May 2023, databases and datasets together with the accompanying referential metadata are covered by the Creative Commons CC BY 4.0 licence. This licence does not apply to microdata submitted by or obtained from constituents and partner institutions that is restricted solely to the ILO's use." Elsewhere on the page: "All ILO knowledge products published on or after 3 May 2023 by the ILO or on its behalf will be available for use or reuse without needing to request permission – as long as the ILO is cited as the source of material."

Licence: Creative Commons Attribution 4.0 International (CC BY 4.0), https://creativecommons.org/licenses/by/4.0/. These are aggregate estimates, not restricted microdata, and the edition was published after 3 May 2023.

Please cite: International Labour Organization, ILO Modelled Estimates (ILOEST), Nov. 2026: Unemployment rate by sex and age (UNE_2EAP_SEX_AGE_RT_A) and Labour force participation rate by sex and age (EAP_2WAP_SEX_AGE_RT_A), ILOSTAT. Changes made: two long files and one wide file, labels and area types added, age groups selected, basis column added. This is not an ILO product and is not endorsed by the ILO.

## Upkeep

This dataset is updated annually, when ILO publishes a new modelled estimates edition. A monthly job (`.github/workflows/update.yml`) downloads both indicators from ILOSTAT's bulk service and rebuilds the CSVs, committing only when the data change; a new edition also opens an issue to update this README and the view text in `datapackage.json`, which name specific figures. Earlier editions remain in the git history. `scripts/fetch.mjs` and `scripts/build.mjs` rebuild everything from the archive (`node scripts/fetch.mjs && node scripts/build.mjs`); the build stops if the data break its checks (no missing years inside a series, rates between 0 and 100, the all-sexes rate between the female and male rates).
