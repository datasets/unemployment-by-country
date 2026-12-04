# Fact check: unemployment-by-country

Claims to verify (README "What stands out", intro, view descriptions in datapackage.json; PACK.md lives at releases/datasets/unemployment-by-country/PROMOTION.md in the Factory repo and repeats the same numbers):

- World aggregate (area_code X01), both sexes, age 15+: unemployment rate 4.9% in 2024 (4.883), lowest of any year 1991-2024 (2023 was 4.896); 6.1% in 2000, 6.4% in 2009, 5.6% in 2019, 6.6% in 2020.
- Youth (15-24) 12.3% in 2024, 10.2% in 1991, 15.4% in 2020; adults 25+ 3.6% in 2024, 3.4% in 1991; youth is "more than three times" adults in 2024 (3.37) and "near three" in 1991 (2.95).
- 2024 unemployment: women 5.1%, men 4.8%.
- 2024, countries only: 184 have an estimate; youth rate above the all-ages rate in 181; at least twice it in 124.
- Participation, world, age 15+: total 65.4% (1991) to 61.0% (2024); women 51.2% to 48.9%; men 79.9% to 73.1%; gap 29 points (1991) to 24 (2024).
- Qatar 0.1% and Cambodia 0.3% unemployment in 2024; youth above 50% in Djibouti, Eswatini, Libya, South Africa.
- Counts: 189 countries and territories in the files, 87 aggregates (276 areas); 91,692 and 122,256 rows; latest.csv 271 rows; observed (R) values for 124 of 189 countries in 2019 and 64 of 184 in 2024.
- Licence quote and the 2 December 2025 ILOSTAT update date; the claims that years after 2024 carry no R flag and that ILO's R flag in the participation file sits only on AGE_AGGREGATE series.

Recompute from the CSVs (run in the dataset root):

```sh
node scripts/factcheck.js
```

Output:

```
{"uneWorld":{"y2024":4.883,"y2000":6.109,"y2009":6.408,"y2019":5.587,"y2020":6.587},"lowestYearsIn1991to2024":[[2024,4.883],[2023,4.896]],"youth":{"y1991":10.183,"y2024":12.284,"y2020":15.398},"adults25":{"y1991":3.449,"y2024":3.64},"ratio":{"y1991":2.9524499855030446,"y2024":3.3747252747252747},"uneBySex2024":{"f":5.071,"m":4.757},"countriesWith2024":184,"youthAboveAllAges":181,"youthAtLeastTwice":124,"lfpr":{"tot":[65.443,60.978],"f":[51.22,48.887],"m":[79.852,73.121],"gap":[28.632000000000005,24.233999999999995]},"qatarCambodia":[{"n":"Cambodia","t":0.254,"y":0.704},{"n":"Qatar","t":0.13,"y":0.573}],"youth50plus":[["Djibouti",76.494],["Libya",50.586],["Eswatini",54.37],["South Africa",60.248]],"observedCountries2019":124,"countries2019":189,"observedCountries2024":64,"countriesInFiles":189,"areas":276,"rows":{"une":91692,"lfp":122256,"latest":271},"view1labels":[15.398,12.284,3.64],"view2labels":[79.852,73.121,51.22,48.887]}
```

Check against the archive too: `gzip -dc archive/UNE_2EAP_SEX_AGE_RT_A.csv.gz | grep '^"X01","XA:[0-9]*","UNE_2EAP_SEX_AGE_RT","SEX_T","AGE_YTHADULT_Y15-24","2024"'` should show 12.284 (and similarly for the other X01 values); the licence quote against https://www.ilo.org/rights-and-permissions (archive/ilo-rights-and-permissions.html); `node scripts/build.mjs` reruns with its checks passing.
