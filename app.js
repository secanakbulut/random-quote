(function () {
  const quoteEl = document.getElementById("quote");
  const authorEl = document.getElementById("author");
  const statusEl = document.getElementById("status");
  const anotherBtn = document.getElementById("another");
  const todayBtn = document.getElementById("today");
  const copyBtn = document.getElementById("copy");

  let current = null;

  function show(q, note) {
    current = q;
    quoteEl.textContent = q.t;
    authorEl.textContent = "— " + q.a;
    statusEl.textContent = note || "";
  }

  function pickRandom() {
    const i = Math.floor(Math.random() * QUOTES.length);
    show(QUOTES[i], "");
  }

  // deterministic quote of the day.
  // dayHash = year * 366 + dayOfYear, then modulo. same all day.
  function dayOfYear(d) {
    const start = new Date(d.getFullYear(), 0, 0);
    const diff = d - start;
    return Math.floor(diff / 86400000);
  }

  function pickToday() {
    const now = new Date();
    const dayHash = now.getFullYear() * 366 + dayOfYear(now);
    const idx = dayHash % QUOTES.length;
    show(QUOTES[idx], "quote of the day for " + now.toDateString());
  }

  function copy() {
    if (!current) return;
    const text = current.t + " — " + current.a;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        statusEl.textContent = "copied";
      }, function () {
        fallbackCopy(text);
      });
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); statusEl.textContent = "copied"; }
    catch (e) { statusEl.textContent = "could not copy"; }
    document.body.removeChild(ta);
  }

  anotherBtn.addEventListener("click", pickRandom);
  todayBtn.addEventListener("click", pickToday);
  copyBtn.addEventListener("click", copy);

  // start with today, feels nicer than a random one on load
  pickToday();
})();
