(function () {
  var panes = [].slice.call(document.querySelectorAll(".pane")),
    links = [].slice.call(document.querySelectorAll("nav a")),
    ids = panes.map(function (p) { return p.id });
  function show(id) {
    if (ids.indexOf(id) < 0) id = "home";
    panes.forEach(function (p) { p.classList.toggle("active", p.id === id) });
    links.forEach(function (a) {
      if (a.dataset.p === id) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    var act = document.getElementById(id); if (act) act.scrollTop = 0;
  }
  window.addEventListener("hashchange", function () { show(location.hash.slice(1)) });
  show(location.hash.slice(1));


  /* Preloader: PRELOADER.enabled=false (ou ?preloader=0) pula; window.replayPreloader() reexecuta; clique/tecla pula. */
  var PRELOADER = { enabled: true, hold: 1000 }, pre = document.getElementById("pre"), ptm;
  function finish() {
    clearTimeout(ptm);
    pre.classList.add("out");
    document.body.classList.remove("loading");
  }
  function playPreloader() {
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!PRELOADER.enabled || /[?&]preloader=0/.test(location.search)) { pre.style.display = "none"; document.body.classList.remove("loading"); return }
    pre.style.display = ""; pre.classList.remove("out", "run"); document.body.classList.add("loading");
    void pre.offsetWidth; pre.classList.add("run");
    ptm = setTimeout(finish, PRELOADER.hold);
  }
  pre.addEventListener("click", finish);
  document.addEventListener("keydown", function () { if (!pre.classList.contains("out")) finish() });
  window.replayPreloader = playPreloader;
  playPreloader();

  var btn = document.getElementById("copy"), mail = "robertabeatriz351@gmail.com", tm;
  function done() { btn.textContent = "copiado ✓"; clearTimeout(tm); tm = setTimeout(function () { btn.textContent = "copiar e-mail" }, 1800) }
  btn.addEventListener("click", function () {
    function fallback() {
      var t = document.createElement("textarea"); t.value = mail; t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); done() } catch (e) { btn.textContent = "não foi possível copiar" }
      document.body.removeChild(t);
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(mail).then(done, fallback) } else fallback();
    } catch (e) { fallback() }
  });
})();