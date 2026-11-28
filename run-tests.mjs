import fs from "fs"; import vm from "vm";
var c={}; vm.createContext(c); vm.runInContext(fs.readFileSync("data.js","utf8")+";this.P=PROJECTS;this.S=STATUS;this.G=GROUPS;",c);
var ok=true; function t(n,v){console.log((v?"PASS ":"FAIL ")+n); if(!v) ok=false;}
t("11 projects",c.P.length===11);
t("unique ids",new Set(c.P.map(p=>p.id)).size===11);
t("every status known",c.P.every(p=>c.S[p.status]));
t("every group known",c.P.every(p=>c.G.some(g=>g.id===p.group)));
t("only live projects have a page url",c.P.every(p=>(p.status==="live")===!!p.url));
t("live urls are the three checked pages",c.P.filter(p=>p.url).map(p=>p.url).sort().join()===["https://hazemyt55.github.io/Dev-Guide/","https://hazemyt55.github.io/RoadMap/","https://hazemyt55.github.io/The-WebLang/IDE.html"].sort().join());
t("all links https",c.P.every(p=>[p.url,p.repo].filter(Boolean).every(u=>u.startsWith("https://"))));
var h=fs.readFileSync("index.html","utf8"); t("no external scripts or fonts",!/src="https?:|href="https?:[^"]*\.css|fonts\./.test(h));
t("viewport and lang",h.includes("viewport")&&h.includes('lang="en"'));
t("no certificate claims",!/certificate/i.test(fs.readFileSync("data.js","utf8")+h));
process.exit(ok?0:1);
