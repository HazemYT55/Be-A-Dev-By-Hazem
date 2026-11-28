window.addEventListener("load",function(){function r(n,o){var d=document.createElement("div");d.className="ui-test";d.textContent=(o?"PASS ":"FAIL ")+n;document.body.appendChild(d)}
try{r("11 cards",document.querySelectorAll(".card").length===11);
var q=document.getElementById("q");q.value="IDE";q.dispatchEvent(new Event("input"));r("search narrows",document.querySelectorAll(".card").length>0&&document.querySelectorAll(".card").length<11);
q.value="zzzz";q.dispatchEvent(new Event("input"));r("empty state",document.querySelector(".empty"));q.value="";q.dispatchEvent(new Event("input"));
document.querySelectorAll(".chip")[1].click();r("live filter shows 3",document.querySelectorAll(".card").length===3);
document.querySelectorAll(".chip")[3].click();r("draft filter shows 6",document.querySelectorAll(".card").length===6&&!document.querySelector(".card .actions a[href*='github.io']"));
document.querySelectorAll(".chip")[0].click();r("draft cards have no open link",[].every.call(document.querySelectorAll(".badge.draft"),function(b){return !b.closest(".card").querySelector("a[href*='github.io']")}));
r("no horizontal overflow",document.documentElement.scrollWidth<=innerWidth);
}catch(e){r("crash "+e.message,false)}});
