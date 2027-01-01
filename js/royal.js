/** Tema keraton: foto cover, gerbang pendopo, parallax ringan. */
(function () {
  "use strict";
  if (!window.EternalElegance) return;
  const src = new URL(window.EternalElegance.data.images.hero, document.baseURI).href;
  document.getElementById("cover").style.setProperty("--cover-photo", `url("${src}")`);
  const motion = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!motion) return;

  document.addEventListener("invitation:open", () => {
    const gate = document.createElement("div");
    gate.className = "gate";
    gate.setAttribute("aria-hidden", "true");
    gate.append(document.createElement("i"), document.createElement("i"));
    document.body.append(gate);
    setTimeout(() => gate.remove(), 2000);
  });

  const photo = document.querySelector(".hero__content");
  addEventListener("scroll", () => {
    if (scrollY < innerHeight) photo.style.translate = `0 ${scrollY * .12}px`;
  }, { passive: true });
})();

/** Unsur adat: weton, sapaan Jawa, joglo, dan ronce melati. */
(function () {
  "use strict";
  if (!window.EternalElegance || new URLSearchParams(location.search).has("cek")) return;
  const { data } = window.EternalElegance;
  function make(tag, cls, text) {
    const el = document.createElement(tag);
    el.className = cls;
    if (text) el.textContent = text;
    return el;
  }
  function img(cls, name) {
    const el = make("img", cls);
    el.src = `assets/icons/${name}.svg`;
    el.alt = "";
    return el;
  }

  // Weton: hari + pasaran, dihitung dari 17 Agustus 1945 (Jumat Legi)
  function weton(iso) {
    const date = new Date(iso);
    const ymd = new Intl.DateTimeFormat("en-CA", { timeZone: data.site.timeZone }).format(date);
    const utc = new Date(`${ymd}T00:00:00Z`);
    const days = Math.round((utc - Date.UTC(1945, 7, 17)) / 864e5);
    const pasaran = ["Legi", "Pahing", "Pon", "Wage", "Kliwon"][((days % 5) + 5) % 5];
    const day = ["Ahad", "Senin", "Selasa", "Rebo", "Kemis", "Jemuwah", "Setu"][utc.getUTCDay()];
    return `${day} ${pasaran}`;
  }
  document.querySelector(".cover__date").after(make("p", "weton", weton(data.weddingDate)));
  document.querySelectorAll("#events .event").forEach((card, i) => {
    card.querySelector("h3").after(make("p", "sub", weton(data.events[i].start)));
    card.querySelector(".sub").style.margin = "0";
  });

  const subtitles = {
    "couple-title": "Temanten kakung lan putri",
    "story-title": "Lelampahan katresnan",
    "countdown-title": "Ngentosi dinten rahayu",
    "event-title": "Pahargyan temanten",
    "gallery-title": "Gambar kenangan",
    "rsvp-title": "Atur rawuh",
    "wish-title": "Donga pangestu",
    "gift-title": "Tandha tresna"
  };
  Object.entries(subtitles).forEach(([id, text]) => {
    const p = make("p", "sub", text);
    p.lang = "jv";
    document.getElementById(id).after(p);
  });
  document.getElementById("closing-title").after(make("p", "weton", "Matur nuwun"));

  document.querySelector(".hero").after(img("joglo", "joglo"));
  document.querySelector(".closing").append(img("joglo", "joglo"));
  document.querySelectorAll("#cover, [aria-labelledby=event-title]").forEach((host) => {
    [12, 20, 80, 88].forEach((x, i) => {
      const strand = img("melati", "melati");
      strand.style.cssText = `left:${x}%;height:${i === 1 || i === 2 ? 5 : 8}rem;margin:0;z-index:0`;
      if (host.id === "cover") strand.style.position = "fixed";
      host.append(strand);
    });
  });
})();
