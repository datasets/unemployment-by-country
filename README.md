Unemployment rates and labour-force participation rates for 189 countries and territories and 87 regional, income-group and other aggregates, every year from 1991 (five conflict-affected areas stop early), by sex and age, from the International Labour Organization's modelled estimates (ILOEST, November 2025 edition) on ILOSTAT. In 2024 the world unemployment rate was 4.9%, the lowest of any year since 1991, but for people aged 15-24 it was 12.3%, more than three times the 3.6% for adults 25 and over.

**Modelled estimates, one edition at a time.** ILO uses statistical models to fill gaps in national survey data and make countries comparable. Its own caveat: "Imputed observations are not based on national data, are subject to high uncertainty and should not be used for country comparisons or rankings." Years after 2024 are projections. ILO revises the whole series in each edition, so do not mix these values with other editions or with national statistics.

## What stands out

- **World unemployment is at its lowest since 1991, near 5%.** The world rate was 4.9% in 2024, against 6.1% in 2000, 6.4% in 2009 and 5.6% in 2019. The pandemic lifted it to 6.6% in 2020.
- **The youth unemployment rate is more than three times the adult rate.** In 2024 the world youth (15-24) rate was 12.3% and the rate for adults 25 and over was 3.6%. In 1991 the figures were 10.2% and 3.4%: the ratio went from 3.0 to 3.4, and the gap from 6.7 to 8.6 points.
- **The youth rate is higher than the all-ages rate in 181 of the 184 countries with a 2024 estimate.** It was at least twice the all-ages rate in 124 of them.
- **Women are less likely to be in the labour force, and more likely to be unemployed.** Worldwide, 48.9% of women of working age took part in 2024, against 73.1% of men: a gap of 24 points, down from 29 in 1991. The world unemployment rate was 5.1% for women and 4.8% for men.
- **Participation has fallen.** The world participation rate fell from 65.4% in 1991 to 61.0% in 2024 (men from 79.9% to 73.1%, women from 51.2% to 48.9%).

## Data

Three tables. All values are percentages.

`data/unemployment-rate.csv`: one row per area, year, sex and age group (91,692 rows). Columns:

- `area_code`, `area`, `area_type`: ILOSTAT's area code and name. `area_type` is `country` (189 countries and territories), `world` (code X01), `world_income_group`, `region`, `region_income_group` or `other_grouping` (EU, G20, BRICS and so on). Aggregates overlap, so filter to `country` before counting or ranking countries.
- `year`: 1991 to 2027.
- `sex`: `total`, `female` or `male`.
- `age_group`: `15+` (the headline rate), `15-24` (youth) or `25+`.
- `unemployment_rate_pct`: the unemployed as a percentage of the labour force.
- `basis`: `observed` (ILO flags the value R, "Real value": national survey data), `estimate` (no ILO flag: model-based or imputed) or `projection` (2025 to 2027).

`data/labour-force-participation-rate.csv`: one row per area, year, sex and age group (122,256 rows). Same columns, with `participation_rate_pct` (the labour force as a percentage of the working-age population) and age groups `15+`, `15-24`, `25+` and `15-64`. ILO flags observed values only on this indicator's `AGE_AGGREGATE` series (15+ and the 10-year bands 15-24, 25-54, 55-64, 65+), which are in the archived source file but not in this CSV, so here `basis` is `estimate` or `projection`.

`data/latest.csv`: one row per area (271 rows: 184 countries and 87 aggregates) for 2024, the last year with national data, with unemployment (total, female, male, youth 15-24) and participation (total, female, male) side by side. Handy for a first look or a map; the modelled-estimates caveat above applies to any country comparison.

Both long tables run 1991 to 2027 (ILO also publishes participation for 1990, left out for symmetry). Source file layout and the other age bands are in `archive/`.

## Caveats

- **These are modelled estimates, not national statistics.** Where a country has no usable survey for a year, ILO imputes the value; how much of each series is imputed varies. The unemployment table's `basis` column shows which values rest on national survey data (for 124 of 189 countries in 2019, but only 64 of 184 in 2024), but not the quality of the rest. ILO advises against using imputed values for country comparisons or rankings.
- **Years after 2024 are projections.** No value for 2025 to 2027 carries ILO's R flag, and ILO's table of contents lists the series to 2027. We label them `projection`; that label is our inference, not an ILO designation. The headline figures here use 2024.
- **Definitions.** Unemployed means without work, available for work and seeking work (13th International Conference of Labour Statisticians definition, which ILO uses for comparability across years). National figures use national definitions and often differ. The youth rate is a share of young people in the labour force, not of all young people, so it is not "the share of young people without a job".
- **Five conflict-affected areas stop early.** ILO publishes no estimate for Lebanon after 2023, the occupied Palestinian territory and Sudan after 2022, South Sudan after 2023 and Ukraine after 2021. They have no later rows and are not in `latest.csv`.
- **Very low and very high rates need care.** The model gives 2024 unemployment rates near zero for Qatar (0.1%) and Cambodia (0.3%), and youth rates above 50% for Djibouti, Eswatini, Libya and South Africa. These are model output; check national statistics before quoting them.
- **Each ILO edition revises past years.** Values here are the November 2025 edition. For the employment side (employed people by sector and sex) see the sister dataset [employment-by-sector](https://github.com/datasets/employment-by-sector), built the same way from the same ILOSTAT service.

## Source and licence

International Labour Organization, ILO Modelled Estimates (ILOEST), November 2025 edition, via ILOSTAT: "Unemployment rate by sex and age -- ILO modelled estimates, Nov. 2025 (%)" (indicator UNE_2EAP_SEX_AGE_RT_A, ILOSTAT last update 2 December 2025) and "Labour force participation rate by sex and age -- ILO modelled estimates, Nov. 2025 (%)" (EAP_2WAP_SEX_AGE_RT_A, last update 2 December 2025), from the bulk download service https://rplumber.ilo.org, retrieved 2026-12-04. ILOSTAT's own "Unemployment rate by sex and age (%)" (UNE_DEAP_SEX_AGE_RT_A) is a different series, harmonised from national surveys with gaps; we use the modelled one because it covers nearly every country and year (five conflict-affected areas stop early, see Caveats) and has world aggregates.

Terms: ILO Rights and permissions, https://www.ilo.org/rights-and-permissions, section Data: "As of 3 May 2023, databases and datasets together with the accompanying referential metadata are covered by the Creative Commons CC BY 4.0 licence. This licence does not apply to microdata submitted by or obtained from constituents and partner institutions that is restricted solely to the ILO's use." Elsewhere on the page: "All ILO knowledge products published on or after 3 May 2023 by the ILO or on its behalf will be available for use or reuse without needing to request permission – as long as the ILO is cited as the source of material."

Licence: Creative Commons Attribution 4.0 International (CC BY 4.0), https://creativecommons.org/licenses/by/4.0/. These are aggregate estimates, not restricted microdata, and the edition was published after 3 May 2023.

Please cite: International Labour Organization, ILO Modelled Estimates (ILOEST), Nov. 2025: Unemployment rate by sex and age (UNE_2EAP_SEX_AGE_RT_A) and Labour force participation rate by sex and age (EAP_2WAP_SEX_AGE_RT_A), ILOSTAT. Changes made: two long files and one wide file, labels and area types added, age groups selected, basis column added. This is not an ILO product and is not endorsed by the ILO.

## Upkeep

This dataset is updated annually, when ILO publishes a new modelled estimates edition. A monthly job (`.github/workflows/update.yml`) downloads both indicators from ILOSTAT's bulk service and rebuilds the CSVs, committing only when the data change; a new edition also opens an issue to update this README and the view text in `datapackage.json`, which name specific figures. Earlier editions remain in the git history. `scripts/fetch.mjs` and `scripts/build.mjs` rebuild everything from the archive (`node scripts/fetch.mjs && node scripts/build.mjs`); the build stops if the data break its checks (no missing years inside a series, rates between 0 and 100, the all-sexes rate between the female and male rates).
