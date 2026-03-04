const POEMS = [
  {
    id: "small-words-of-light",
    title: "Small Words of Light",
    accent: "a3",
    stanzas: [
      [
        "Between the keys, a quiet hum,",
        "Ideas wake and start to run.",
        "Night folds back; the screen stays bright,",
        "Small words learning how to light.",
      ],
    ],
  },
  {
    id: "the-cup-of-morning",
    title: "The Cup of Morning",
    accent: "a2",
    stanzas: [
      [
        "A kettle sings in silver threads,",
        "Steam writes vowels above the sink;",
        "The day arrives on soft-footed steps,",
        "And pauses—just to watch me think.",
      ],
      [
        "I hold the warmth like borrowed sun,",
        "A small permission to begin;",
        "Before the hurry, before the noise—",
        "A quiet yes, poured in.",
      ],
    ],
  },
  {
    id: "city-of-glass",
    title: "City of Glass",
    accent: "a1",
    stanzas: [
      [
        "Windows stack like polished lakes,",
        "Each one holding someone’s sky;",
        "Elevators count the seconds,",
        "Traffic teaches light to fly.",
      ],
      [
        "In crosswalks, strangers rhyme in passing,",
        "Shoulders brushing, then released;",
        "A thousand stories blink and vanish—",
        "And still the street feels close to peace.",
      ],
    ],
  },
  {
    id: "after-the-rain",
    title: "After the Rain",
    accent: "a4",
    stanzas: [
      [
        "The world smells newly spelled,",
        "Pavement dark as velvet ink;",
        "Leaves applaud in little drips,",
        "As if the clouds forgot to think.",
      ],
      [
        "A puddle keeps a private dusk,",
        "Then breaks it when I step;",
        "From every gutter, sunlight climbs—",
        "A ladder the storm left.",
      ],
    ],
  },
  {
    id: "six-things-to-keep",
    title: "Six Things to Keep",
    accent: "a3",
    stanzas: [
      [
        "Keep a door that opens slow,",
        "Keep a song you don’t outgrow,",
        "Keep one spoon that stirs the sweet,",
        "Keep the courage in your feet,",
      ],
      [
        "Keep a friend who tells the truth,",
        "Keep your laughter, clean-toothed,",
        "Keep a window—morning wide,",
        "Keep a place where fears can hide.",
      ],
    ],
  },
  {
    id: "orbit",
    title: "Orbit",
    accent: "a2",
    stanzas: [
      [
        "I watched my thoughts go planetary,",
        "Circling the same bright doubt;",
        "Then you said, “Come back to breathing,”",
        "And the whole room let me out.",
      ],
      [
        "Now even worries have a shoreline,",
        "Where they stop and turn to foam;",
        "I learn a gentler gravity—",
        "The way your voice feels like home.",
      ],
    ],
  },
];

function $(selector) {
  return document.querySelector(selector);
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function setTodayDate() {
  const el = $("#todayDate");
  if (!el) return;
  const d = new Date();
  el.textContent = d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function normalizeHash(hash) {
  const h = (hash || "").trim();
  if (!h || h === "#" || h === "#/") return "#/";
  return h.startsWith("#") ? h : `#${h}`;
}

function getRoute() {
  const h = normalizeHash(location.hash);
  const poemMatch = h.match(/^#\/poem\/([^/]+)$/);
  if (poemMatch) return { name: "poem", id: poemMatch[1] };
  return { name: "home" };
}

function renderHome() {
  const app = $("#app");
  if (!app) return;

  const cards = POEMS.map((p, idx) => {
    const preview = buildPreview(p);
    const delayClass = `delay-${Math.min(idx + 1, 6)}`;
    return `
      <a class="card fade-in ${delayClass}" href="#/poem/${escapeHtml(p.id)}" aria-label="Read ${escapeHtml(p.title)}">
        <div class="card-inner">
          <h2 class="card-title">${escapeHtml(p.title)}</h2>
          <p class="card-preview">${escapeHtml(preview)}</p>
          <div class="pill-row" aria-hidden="true">
            <span class="pill"><span class="dot ${escapeHtml(p.accent)}"></span>Poem</span>
            <span class="pill">Read</span>
          </div>
        </div>
      </a>
    `;
  }).join("");

  app.innerHTML = `
    <section class="container">
      <h1 class="page-title">Six poems, bright as morning.</h1>
      <p class="page-lede">
        Click a card to read a poem, or choose <strong>Random Poem</strong> for a surprise.
      </p>
      <div class="grid" role="list">
        ${cards}
      </div>
    </section>
  `;
}

function renderPoem(poemId) {
  const app = $("#app");
  if (!app) return;

  const poem = POEMS.find((p) => p.id === poemId);
  if (!poem) {
    app.innerHTML = `
      <section class="container">
        <div class="poem-shell fade-in delay-1">
          <div class="poem-header">
            <h1 class="poem-title">Not found</h1>
            <a class="link" href="#/">Back to Home</a>
          </div>
          <p class="page-lede">That poem doesn’t exist. Try another card.</p>
        </div>
      </section>
    `;
    return;
  }

  const stanzasHtml = poem.stanzas
    .map((lines, idx) => {
      const delayClass = `delay-${Math.min(idx + 1, 6)}`;
      const stanzaLines = lines
        .map((line) => `<p>${escapeHtml(line)}</p>`)
        .join("");
      return `<div class="stanza fade-in ${delayClass}">${stanzaLines}</div>`;
    })
    .join("");

  app.innerHTML = `
    <section class="container">
      <article class="poem-shell">
        <div class="poem-header">
          <h1 class="poem-title">${escapeHtml(poem.title)}</h1>
          <a class="link" href="#/">Back to Home</a>
        </div>
        <div class="stanzas" aria-label="Poem text">
          ${stanzasHtml}
        </div>
      </article>
    </section>
  `;
}

function buildPreview(poem) {
  const firstLines = poem.stanzas.flat().slice(0, 2);
  const preview = firstLines.join(" ").trim();
  return preview.length > 120 ? `${preview.slice(0, 117)}…` : preview;
}

function goToRandomPoem() {
  const idx = Math.floor(Math.random() * POEMS.length);
  const poem = POEMS[idx];
  location.hash = `#/poem/${poem.id}`;
}

function renderRoute() {
  const route = getRoute();
  if (route.name === "poem") renderPoem(route.id);
  else renderHome();
}

function wireUi() {
  const btn = $("#randomPoemBtn");
  if (btn) {
    btn.addEventListener("click", () => {
      goToRandomPoem();
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setTodayDate();
  wireUi();
  renderRoute();
});

window.addEventListener("hashchange", () => {
  renderRoute();
});

