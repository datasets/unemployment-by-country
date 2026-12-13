// Recomputes every number quoted in README.md and datapackage.json from data/*.csv.
// Y is the last year with national data (the last year any value is "observed"); latest.csv is that year.
// Run from the dataset root: node scripts/factcheck.js
const fs=require("fs");
const rd=f=>fs.readFileSync(f,"utf8").trim().split("\n").slice(1).map(l=>{const f=[];let c="",q=false;for(const ch of l){if(ch=='"')q=!q;else if(ch==","&&!q){f.push(c);c=""}else c+=ch}f.push(c);return f});
const U=rd("data/unemployment-rate.csv").map(f=>({a:f[0],n:f[1],t:f[2],y:+f[3],s:f[4],g:f[5],v:+f[6],b:f[7]}));
const L=rd("data/labour-force-participation-rate.csv").map(f=>({a:f[0],n:f[1],t:f[2],y:+f[3],s:f[4],g:f[5],v:+f[6],b:f[7]}));
const LAT=rd("data/latest.csv");
const Y=Math.max(...U.filter(r=>r.b=="observed").map(r=>r.y));
const years=[...new Set(U.map(r=>r.y))].sort((a,b)=>a-b);
const w=(R,y,s,g)=>R.find(r=>r.a=="X01"&&r.y==y&&r.s==s&&r.g==g).v;
const lat=LAT.filter(f=>f[2]=="country").map(f=>({n:f[1],y0:+f[3],t:+f[4],y:+f[7]}));
const worldTotal=years.filter(y=>y<=Y).map(y=>[y,w(U,y,"total","15+")]);
const ctry=U.filter(r=>r.t=="country");
const lastYearBy={};for(const r of ctry)lastYearBy[r.n]=Math.max(lastYearBy[r.n]||0,r.y);
const tot=(y,b)=>ctry.filter(r=>r.y==y&&r.s=="total"&&r.g=="15+"&&(!b||r.b==b)).length;
console.log(JSON.stringify({
 lastObservedYear:Y,years:[years[0],years.at(-1)],projectionYears:[...new Set(U.filter(r=>r.b=="projection").map(r=>r.y))],latestYear:[...new Set(LAT.map(f=>f[3]))],
 uneWorld:{y1991:w(U,1991,"total","15+"),y2000:w(U,2000,"total","15+"),y2009:w(U,2009,"total","15+"),y2019:w(U,2019,"total","15+"),y2020:w(U,2020,"total","15+"),y2024:w(U,2024,"total","15+"),Y:w(U,Y,"total","15+")},
 lowestYearsToY:worldTotal.slice().sort((a,b)=>a[1]-b[1]).slice(0,3),
 youth:{y1991:w(U,1991,"total","15-24"),y2020:w(U,2020,"total","15-24"),Y:w(U,Y,"total","15-24")},
 adults25:{y1991:w(U,1991,"total","25+"),Y:w(U,Y,"total","25+")},
 ratio:{y1991:w(U,1991,"total","15-24")/w(U,1991,"total","25+"),Y:w(U,Y,"total","15-24")/w(U,Y,"total","25+")},
 gap:{y1991:w(U,1991,"total","15-24")-w(U,1991,"total","25+"),Y:w(U,Y,"total","15-24")-w(U,Y,"total","25+")},
 uneBySexY:{f:w(U,Y,"female","15+"),m:w(U,Y,"male","15+")},
 countriesWithY:lat.length,youthAboveAllAges:lat.filter(c=>c.y>c.t).length,youthAtLeastTwice:lat.filter(c=>c.y>=2*c.t).length,
 lfpr:{tot:[w(L,1991,"total","15+"),w(L,Y,"total","15+")],f:[w(L,1991,"female","15+"),w(L,Y,"female","15+")],m:[w(L,1991,"male","15+"),w(L,Y,"male","15+")],gap:[w(L,1991,"male","15+")-w(L,1991,"female","15+"),w(L,Y,"male","15+")-w(L,Y,"female","15+")]},
 lowestTotalY:lat.slice().sort((a,b)=>a.t-b.t).slice(0,4).map(c=>[c.n,c.t]),
 youth50plus:lat.filter(c=>c.y>50).map(c=>[c.n,c.y]),
 observedCountries2019:tot(2019,"observed"),countries2019:tot(2019),observedCountriesY:tot(Y,"observed"),countriesY:tot(Y),
 countriesInFiles:new Set(ctry.map(r=>r.a)).size,areas:new Set(U.map(r=>r.a)).size,
 stopEarly:Object.entries(lastYearBy).filter(([,y])=>y<years.at(-1)),
 rows:{une:U.length,lfp:L.length,latest:LAT.length,latestCountries:lat.length},
 view1labels:[w(U,2020,"total","15-24"),w(U,Y,"total","15-24"),w(U,Y,"total","25+")],view2labels:[w(L,1991,"male","15+"),w(L,Y,"male","15+"),w(L,1991,"female","15+"),w(L,Y,"female","15+")]
}));
