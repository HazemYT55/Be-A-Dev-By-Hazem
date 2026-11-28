window.addEventListener("load",function(){function r(n,o){var d=document.createElement("div");d.className="ui-test";d.textContent=(o?"PASS ":"FAIL ")+n;document.body.appendChild(d)}
try{r("11 cards",document.querySelectorAll(".card").length===11);
var q=document.getElementById("q");q.value="IDE";q.dispatchEvent(new Event("input"));r("search narrows",document.querySelectorAll(".card").length>0&&document.querySelectorAll(".card").length<11);
q.value="zzzz";q.dispatchEvent(new Event("input"));r("empty state",document.querySelector(".empty"));q.value="";q.dispatchEvent(new Event("input"));
document.querySelectorAll(".chip")[1].click();r("live filter shows 9",document.querySelectorAll(".card").length===9);
document.querySelectorAll(".chip")[2].click();r("repo-only filter shows 2 with no open link",document.querySelectorAll(".card").length===2&&!document.querySelector(".card .actions a[href*='github.io']"));
document.querySelectorAll(".chip")[0].click();r("all filter shows 11",document.querySelectorAll(".card").length===11);
r("no horizontal overflow",document.documentElement.scrollWidth<=innerWidth);
}catch(e){r("crash "+e.message,false)}});
