(function () {
  var state = { q: "", status: "all" };
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function link(text, href) { var a = el("a", "", text); a.href = href; a.target = "_blank"; a.rel = "noopener"; return a; }
  function match(p) {
    if (state.status !== "all" && p.status !== state.status) return false;
    var q = state.q.toLowerCase(); if (!q) return true;
    return (p.name + " " + p.what + " " + p.detail).toLowerCase().indexOf(q) >= 0;
  }
  function card(p) {
    var c = el("article", "card"); c.id = "p-" + p.id;
    var h = el("div", "row"); h.appendChild(el("h3", "", p.name));
    var b = el("span", "badge " + p.status, STATUS[p.status].label); h.appendChild(b); c.appendChild(h);
    c.appendChild(el("p", "what", p.what));
    var d = document.createElement("details"); d.appendChild(el("summary", "", "More about this project"));
    d.appendChild(el("p", "", p.detail)); d.appendChild(el("p", "note", STATUS[p.status].note)); c.appendChild(d);
    var a = el("div", "actions");
    if (p.url) a.appendChild(link("Open " + p.name, p.url)); else a.appendChild(el("span", "na", "No page to open yet"));
    if (p.repo) a.appendChild(link(p.status === "draft" ? "GitHub repo (app not pushed)" : "GitHub repo", p.repo));
    c.appendChild(a); return c;
  }
  function render() {
    var list = document.getElementById("list"); list.textContent = ""; var n = 0;
    GROUPS.forEach(function (g) {
      var items = PROJECTS.filter(function (p) { return p.group === g.id && match(p); }); if (!items.length) return;
      var s = el("section", "group"); s.appendChild(el("h2", "", g.name)); var grid = el("div", "grid");
      items.forEach(function (p) { grid.appendChild(card(p)); n++; }); s.appendChild(grid); list.appendChild(s);
    });
    if (!n) list.appendChild(el("p", "empty", "No projects match."));
    document.getElementById("count").textContent = n + " of " + PROJECTS.length + " projects";
  }
  var f = document.getElementById("filters");
  [["all", "All"], ["live", "Live"], ["repo", "Public repo only"], ["draft", "Draft, not published"]].forEach(function (s) {
    var b = el("button", "chip", s[1]); b.type = "button"; b.setAttribute("aria-pressed", s[0] === "all");
    b.addEventListener("click", function () { state.status = s[0]; [].forEach.call(f.children, function (x) { x.setAttribute("aria-pressed", x === b); }); render(); });
    f.appendChild(b);
  });
  document.getElementById("q").addEventListener("input", function (e) { state.q = e.target.value; render(); });
  document.getElementById("chk").textContent = CHECKED;
  render();
})();
