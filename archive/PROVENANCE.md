# Provenance

All files were fetched on 2026-12-04 by `scripts/fetch.mjs` with the User-Agent `datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)`. Every request below answered HTTP 200. `archive/sources.json` lists the files of the latest fetch with sizes and SHA-256 hashes; each refresh may replace them. The table is the first release (ILOEST Nov. 2025 edition; ILOSTAT last update 02/12/2025 13:33:47 for unemployment and 02/12/2025 17:36:06 for participation).

| File | URL | sha256 |
|---|---|---|
| `UNE_2EAP_SEX_AGE_RT_A.csv.gz` | https://rplumber.ilo.org/data/indicator?id=UNE_2EAP_SEX_AGE_RT_A&format=.csv.gz | `798a48432590eaedde9e4986a5723bf280cf8641e5f52621f3c713facfe7778b` |
| `EAP_2WAP_SEX_AGE_RT_A.csv.gz` | https://rplumber.ilo.org/data/indicator?id=EAP_2WAP_SEX_AGE_RT_A&format=.csv.gz | `e61ada2f71828cafe99f4e8add5ed3681e579fc8e2faca7dd0af7a66246950ee` |
| `toc-indicator.csv` | https://rplumber.ilo.org/metadata/toc/indicator/?lang=en&format=.csv | `a37a1d5d8873c6951cdb21797d054600dd9c108268e7b464fded740cafc485a5` |
| `dic-ref_area.csv` | https://rplumber.ilo.org/metadata/dic/?var=ref_area&lang=en&format=.csv | `290a5c5879713826646803136bca8fdce9ae5fc4ddedc3956c8c2a9c3369dd8f` |
| `dic-classif1.csv` | https://rplumber.ilo.org/metadata/dic/?var=classif1&lang=en&format=.csv | `96c35bce59b46dfa88df360b90df9e008fcc0c8ff09e5e05beb9d396860fe91d` |
| `dic-obs_status.csv` | https://rplumber.ilo.org/metadata/dic/?var=obs_status&lang=en&format=.csv | `4f78a0a382c92e52fca71e94ef8f544fafb8bb3f877d1fcc5cb0de838eb9424a` |
| `dataflow-DF_UNE_2EAP_SEX_AGE_RT.xml` | https://sdmx.ilo.org/rest/dataflow/ILO/DF_UNE_2EAP_SEX_AGE_RT?detail=full | `912b6627506644a2cc8f8a9d5d25b369775747d4645863e7440047fde4a20c2f` |
| `dataflow-DF_EAP_2WAP_SEX_AGE_RT.xml` | https://sdmx.ilo.org/rest/dataflow/ILO/DF_EAP_2WAP_SEX_AGE_RT?detail=full | `d82dfdca3bf349d17d52fd2e4fc444ff000a6382b9d827ad4594e98eafae3e07` |
| `ilo-rights-and-permissions.html` | https://www.ilo.org/rights-and-permissions | `3f1205516cdbaf24fe39f27d7a1b02cdf9a21fd91b4e55d5b1d31cee6ad0a365` |

Notes:

- Data come from ILOSTAT's keyless bulk download service (rplumber.ilo.org), the documented machine route (https://rplumber.ilo.org/files/website/bulk/indicator.html). No API key is needed. The fetch pattern is the one in https://github.com/datasets/employment-by-sector.
- Two indicators: `UNE_2EAP_SEX_AGE_RT_A` (Unemployment rate by sex and age, ILO modelled estimates) and `EAP_2WAP_SEX_AGE_RT_A` (Labour force participation rate by sex and age, ILO modelled estimates). The ILOSTAT survey-based series `UNE_DEAP_SEX_AGE_RT_A` and `EAP_DWAP_SEX_AGE_RT_A` (database LFS, updated 29/11/2026) are different indicators: harmonised national survey figures with gaps. We use the modelled series for near-complete country coverage (five conflict-affected areas stop early) and world aggregates.
- The ILOSTAT website (ilostat.ilo.org, including the ILOEST description page) answers HTTP 403 to the house User-Agent, so it is not archived. We did not work around the block. The licence is taken from the ILO's own Rights and permissions page on www.ilo.org (archived); definitions and caveats come from the SDMX dataflows (archived).
- `toc-indicator.csv` keeps only the header and the two indicators' rows of ILOSTAT's table of contents. Years: unemployment 1991-2027, participation 1990-2027; 276 areas each.
- Source CSV columns: ref_area, source, indicator, sex, classif1, time, obs_value, obs_status. Classifications kept: AGE_YTHADULT_YGE15 (15+), Y15-24, YGE25 (25+) and, for participation only, Y15-64. Left in the archived participation file: the age bands AGE_AGGREGATE_Y15-24, Y25-54, Y55-64 and YGE65, and 15+ again as AGE_AGGREGATE_YGE15.
- Status flags in the source: only `R` ("Real value" in ILO's code list, `dic-obs_status.csv`) and empty. In the unemployment file R appears on 1991-2024 only (never on 2025-2027); in the participation file R appears only on the AGE_AGGREGATE series (including 15+, AGE_AGGREGATE_YGE15), also never after 2024. On that basis `basis` is `projection` after 2024 (publisher inference; the dataflow annotations end at 2027). A blank flag has no ILO label; we call it `estimate`.
- Five countries stop early (no rows in ILO's file after): LBN 2023, PSE 2022, SDN 2022, SSD 2023, UKR 2021.
- Build-time checks (`scripts/build.mjs`, every build): known indicator ids and sexes, flags only R or blank, rates between 0 and 100, no duplicates, every area has the same unbroken run of years in every series, the all-sexes rate lies between the female and male rates (0.05 point tolerance), every area code has a name and a type.

## Licence

From the ILO's Rights and permissions page, https://www.ilo.org/rights-and-permissions (archived copy above, re-read 2026-12-04), quoted verbatim:

> Data
>
> Published as of 3 May 2023
>
> As of 3 May 2023, databases and datasets together with the accompanying referential metadata are covered by the Creative Commons CC BY 4.0 licence. This licence does not apply to microdata submitted by or obtained from constituents and partner institutions that is restricted solely to the ILO's use.

and, from the same page:

> All ILO knowledge products published on or after 3 May 2023 by the ILO or on its behalf will be available for use or reuse without needing to request permission – as long as the ILO is cited as the source of material. The policy also covers all materials published or made available by the ILO ranging from reports and publications to videos and datasets.

The Nov. 2025 ILOEST edition (updated 2 December 2025) was published after 3 May 2023 and these are aggregate modelled estimates, not restricted microdata, so CC BY 4.0 applies. The page sets no restriction on automated or bulk download, redistribution or commercial reuse. Licence label: `CC-BY-4.0`. This is not an ILO product and is not endorsed by the ILO.

Citation: International Labour Organization. ILO Modelled Estimates (ILOEST), Nov. 2025: Unemployment rate by sex and age (UNE_2EAP_SEX_AGE_RT_A); Labour force participation rate by sex and age (EAP_2WAP_SEX_AGE_RT_A). ILOSTAT. Retrieved 4 December 2026.

## Definitions (SDMX dataflows, quoted)

> Imputed observations are not based on national data, are subject to high uncertainty and should not be used for country comparisons or rankings. This series is based on the 13th ICLS definitions. The unemployment rate conveys the number of persons who are unemployed as a percent of the labour force (i.e., the employed plus the unemployed). The unemployed comprise all persons of working age who were: a) without work during the reference period, i.e. were not in paid employment or self-employment; b) currently available for work, i.e. were available for paid employment or self-employment during the reference period; and c) seeking work, i.e. had taken specific steps in a specified recent period to seek paid employment or self-employment.

> [Participation] ... The labour force participation rate is the labour force as a percent of the working-age population. The labour force is the sum of all persons of working age who are employed and those who are unemployed.
