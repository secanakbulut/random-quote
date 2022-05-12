(function () {
  const quoteEl = document.getElementById("quote");
  const authorEl = document.getElementById("author");
  const anotherBtn = document.getElementById("another");

  function show(q) {
    quoteEl.textContent = q.t;
    authorEl.textContent = "— " + q.a;
  }

  function pickRandom() {
    const i = Math.floor(Math.random() * QUOTES.length);
    show(QUOTES[i]);
  }

  anotherBtn.addEventListener("click", pickRandom);

  pickRandom();
})();
