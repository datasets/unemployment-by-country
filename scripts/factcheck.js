const fs=require("fs");
const rd=f=>fs.readFileSync(f,"utf8").trim().split("\n").slice(1).map(l=>{const f=[];let c="",q=false;for(const ch of l){if(ch=='"')q=!q;else if(ch==","&&!q){f.push(c);c=""}else c+=ch}f.push(c);return f});
const U=rd("data/unemployment-rate.csv").map(f=>({a:f[0],t:f[2],y:+f[3],s:f[4],g:f[5],v:+f[6],b:f[7]}));
const L=rd("data/labour-force-participation-rate.csv").map(f=>({a:f[0],t:f[2],y:+f[3],s:f[4],g:f[5],v:+f[6],b:f[7]}));
const w=(R,y,s,g)=>R.find(r=>r.a=="X01"&&r.y==y&&r.s==s&&r.g==g).v;
const r1=x=>Math.round(x*10)/10;
const lat=rd("data/latest.csv").filter(f=>f[2]=="country").map(f=>({n:f[1],t:+f[4],y:+f[7]}));
const worldTotal=[];for(let y=1991;y<=2027;y++)worldTotal.push([y,w(U,y,"total","15+")]);
console.log(JSON.stringify({
 uneWorld:{y2024:w(U,2024,"total","15+"),y2000:w(U,2000,"total","15+"),y2009:w(U,2009,"total","15+"),y2019:w(U,2019,"total","15+"),y2020:w(U,2020,"total","15+")},
 lowestYearsIn1991to2024:worldTotal.filter(x=>x[0]<=2024).sort((a,b)=>a[1]-b[1]).slice(0,2),
 youth:{y1991:w(U,1991,"total","15-24"),y2024:w(U,2024,"total","15-24"),y2020:w(U,2020,"total","15-24")},
 adults25:{y1991:w(U,1991,"total","25+"),y2024:w(U,2024,"total","25+")},
 ratio:{y1991:w(U,1991,"total","15-24")/w(U,1991,"total","25+"),y2024:w(U,2024,"total","15-24")/w(U,2024,"total","25+")},
 uneBySex2024:{f:w(U,2024,"female","15+"),m:w(U,2024,"male","15+")},
 countriesWith2024:lat.length,youthAboveAllAges:lat.filter(c=>c.y>c.t).length,youthAtLeastTwice:lat.filter(c=>c.y>=2*c.t).length,
 lfpr:{tot:[w(L,1991,"total","15+"),w(L,2024,"total","15+")],f:[w(L,1991,"female","15+"),w(L,2024,"female","15+")],m:[w(L,1991,"male","15+"),w(L,2024,"male","15+")],gap:[w(L,1991,"male","15+")-w(L,1991,"female","15+"),w(L,2024,"male","15+")-w(L,2024,"female","15+")]},
 qatarCambodia:lat.filter(c=>["Qatar","Cambodia"].includes(c.n)),
 youth50plus:rd("data/latest.csv").filter(f=>f[2]=="country"&&+f[7]>50).map(f=>[f[1],+f[7]]),
 observedCountries2019:U.filter(r=>r.t=="country"&&r.y==2019&&r.s=="total"&&r.g=="15+"&&r.b=="observed").length,countries2019:U.filter(r=>r.t=="country"&&r.y==2019&&r.s=="total"&&r.g=="15+").length,
 observedCountries2024:U.filter(r=>r.t=="country"&&r.y==2024&&r.s=="total"&&r.g=="15+"&&r.b=="observed").length,
 countriesInFiles:new Set(U.filter(r=>r.t=="country").map(r=>r.a)).size,areas:new Set(U.map(r=>r.a)).size,
 rows:{une:U.length,lfp:L.length,latest:rd("data/latest.csv").length},
 view1labels:[w(U,2020,"total","15-24"),w(U,2024,"total","15-24"),w(U,2024,"total","25+")],view2labels:[w(L,1991,"male","15+"),w(L,2024,"male","15+"),w(L,1991,"female","15+"),w(L,2024,"female","15+")]
}));
