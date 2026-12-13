# Fact check: unemployment-by-country

Claims to verify (README "What stands out", intro, view descriptions in datapackage.json; PACK.md lives at releases/datasets/unemployment-by-country/PROMOTION.md in the Factory repo and repeats the same numbers). Edition: ILOEST Nov. 2026 (ILOSTAT last update 4 December 2026, retrieved 2026-12-06). National data run to 2025; 2026-2029 are projections.

- World aggregate (area_code X01), both sexes, age 15+: unemployment rate 5.0% in 2025 (4.952), just above the low of 4.9% in 2024 (4.901, lowest of 1991-2025) and 2023 (4.904); 6.1% in 2000, 6.4% in 2009, 5.6% in 2019, 6.6% in 2020; near 5% in the projections to 2029 (5.042).
- Youth (15-24) 12.7% in 2025 ("nearly 13%"), 10.2% in 1991, 15.3% in 2020; adults 25+ 3.7% in 2025, 3.45 in 1991; youth is "about three and a half times" adults in 2025 (3.48) and "about three times" in 1991 (2.94); gap 6.7 points (1991) to 9.1 (2025).
- 2025 unemployment: women 5.1%, men 4.8%.
- 2025, countries only: 175 have an estimate; youth rate above the all-ages rate in 172; at least twice it in 117.
- Participation, world, age 15+: total 65.2% (1991) to 61.0% (2025); women 51.1% to 49.0%; men 79.5% to 73.0%; gap 28 points (1991) to 24 (2025).
- Qatar 0.1% and Cambodia 0.3% unemployment in 2025; youth above 50% in Djibouti, Eswatini, South Africa.
- Counts: 182 countries and territories in the files, 88 aggregates (270 areas); 94,167 and 125,556 rows; latest.csv 263 rows (175 countries); observed (R) values for 122 of 180 countries in 2019 and 83 of 175 in 2025; seven areas stop early (Syria 2012, South Sudan 2014, Afghanistan and Ukraine 2021, Sudan 2022, Lebanon and the occupied Palestinian territory 2023).
- Licence quote and the 4 December 2026 ILOSTAT update date; the claims that no unemployment value after 2025 carries an R flag and that ILO's R flag in the participation file sits only on AGE_AGGREGATE series.

Recompute from the CSVs (run in the dataset root):

```sh
node scripts/factcheck.js
```

Output:

```
{"lastObservedYear":2025,"years":[1991,2029],"projectionYears":[2026,2027,2028,2029],"latestYear":["2025"],"uneWorld":{"y1991":5.088,"y2000":6.104,"y2009":6.395,"y2019":5.599,"y2020":6.579,"y2024":4.901,"Y":4.952},"lowestYearsToY":[[2024,4.901],[2023,4.904],[2025,4.952]],"youth":{"y1991":10.15,"y2020":15.347,"Y":12.739},"adults25":{"y1991":3.45,"Y":3.665},"ratio":{"y1991":2.942028985507246,"Y":3.4758526603001365},"gap":{"y1991":6.7,"Y":9.074000000000002},"uneBySexY":{"f":5.144,"m":4.822},"countriesWithY":175,"youthAboveAllAges":172,"youthAtLeastTwice":117,"lfpr":{"tot":[65.213,61.002],"f":[51.134,49.02],"m":[79.475,73.033],"gap":[28.340999999999994,24.012999999999998]},"lowestTotalY":[["Qatar",0.103],["Cambodia",0.253],["Niger",0.393],["Thailand",0.604]],"youth50plus":[["Djibouti",75.881],["Eswatini",54.074],["South Africa",60.379]],"observedCountries2019":122,"countries2019":180,"observedCountriesY":83,"countriesY":175,"countriesInFiles":182,"areas":270,"stopEarly":[["Afghanistan",2021],["Lebanon",2023],["Occupied Palestinian Territory",2023],["Sudan",2022],["South Sudan",2014],["Syrian Arab Republic",2012],["Ukraine",2021]],"rows":{"une":94167,"lfp":125556,"latest":263,"latestCountries":175},"view1labels":[15.347,12.739,3.665],"view2labels":[79.475,73.033,51.134,49.02]}
```

Check against the archive too: `gzip -dc archive/UNE_2EAP_SEX_AGE_RT_A.csv.gz | grep '^"X01","XA:[0-9]*","UNE_2EAP_SEX_AGE_RT","SEX_T","AGE_YTHADULT_Y15-24","2025"'` should show 12.739 (and similarly for the other X01 values); the licence quote against https://www.ilo.org/rights-and-permissions (archive/ilo-rights-and-permissions.html); `node scripts/build.mjs` reruns with its checks passing.
