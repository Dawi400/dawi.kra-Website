(() => {
  "use strict";
  const S = window.SITE;
  const PHI = (1 + Math.sqrt(5)) / 2;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  // Bei „Animationen reduzieren“ (z. B. Windows-Einstellung) bleiben sanfte Effekte erhalten,
  // nur große Bewegungen (Parallax, Zoom) entfallen.
  const lessMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reduced = false;
  const igUrl = `https://instagram.com/${S.instagram}`;
  const igDm = `https://ig.me/m/${S.instagram}`;
  const money = (n) => `${Math.round(n)} ${S.currency}`;
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const hasChat = !!S.crispWebsiteId;

  /* ---------------- Sprache ---------------- */
  const T = {
    de: {
      navWork: "Arbeiten", navPrices: "Preise", navProcess: "Ablauf", navCta: "Anfragen",
      open: "Commissions offen", closed: "Commissions geschlossen · Warteliste",
      heroCta: "Commission anfragen", heroPrices: "Preise ansehen",
      statement: "Jedes Bild beginnt mit einer Idee. Mit deiner Idee. Ich verwandle sie in eine Welt aus Licht, Farbe und Gefühl – Strich für Strich, bis sie sich anfühlt wie deine.",
      workTitle: "Ausgewählte Werke.", moreIg: "Mehr auf Instagram",
      goldEyebrow: "Nebenbei", goldTitle: "Diese Seite folgt dem Goldenen Schnitt.",
      goldText: "Schriftgrößen, Abstände und Proportionen dieser Website basieren auf dem Verhältnis 1 : 1,618 – dem Maß, das das Auge seit Jahrhunderten als harmonisch empfindet.",
      pricesTitle: "Was darf’s sein?", choose: "Auswählen",
      processTitle: "In vier Schritten zu deinem Bild.",
      s1t: "Anfrage", s1p: "Stell dir unten deine Commission zusammen und schick sie per Chat oder Instagram.",
      s2t: "Absprache", s2p: "Wir klären Details und den finalen Preis. Bezahlt wird über PayPal.",
      s3t: "Zeichnen", s3p: "Ich male dein Bild – Linien, Farben, Licht.",
      s4t: "Übergabe", s4p: "Du bekommst die fertige Datei, bereit für alles, was du vorhast.",
      cfgEyebrow: "Commission anfragen", cfgTitle: "Stell sie dir zusammen.",
      cfgLead: "Keine E-Mail, kein Account. Einfach auswählen und abschicken.",
      cfgSummary: "Deine Commission", step1: "Was möchtest du?", step2: "Deine Idee", step3: "Wer bist du?", optional: "optional",
      descLabel: "Beschreibung",
      descPh: "Wer oder was soll zu sehen sein? Pose, Stimmung, Farben, Referenzen (Links) …",
      nameLabel: "Dein Name oder Instagram",
      price: "Preis", varies: "kann je nach Aufwand leicht variieren",
      sendChat: "Im Chat senden", sendIgSecondary: "Per Instagram", sendIgPrimary: "Per Instagram senden",
      needDesc: "Beschreib kurz deine Idee – dann kann’s losgehen ✍️",
      copied: "Anfrage kopiert ✓ – füge sie im Instagram-Chat ein.",
      notCopied: "Öffne Instagram und beschreibe deine Anfrage.",
      sent: "Gesendet ✓ – ich antworte dir hier im Chat.",
      faqTitle: "Gut zu wissen.", rights: "Alle Rechte an den Werken vorbehalten.",
      msgHello: "Hey {a}! Ich möchte eine Commission anfragen 🎨", msgIdea: "Idee", msgFrom: "Von", msgNoIdea: "(noch keine Beschreibung)",
    },
    en: {
      navWork: "Work", navPrices: "Prices", navProcess: "Process", navCta: "Request",
      open: "Commissions open", closed: "Commissions closed · Waitlist",
      heroCta: "Request a commission", heroPrices: "See prices",
      statement: "Every picture starts with an idea. With your idea. I turn it into a world of light, colour and feeling – stroke by stroke, until it feels like yours.",
      workTitle: "Selected works.", moreIg: "More on Instagram",
      goldEyebrow: "By the way", goldTitle: "This page follows the golden ratio.",
      goldText: "Font sizes, spacing and proportions of this website are based on the ratio 1 : 1.618 – the measure the eye has found harmonious for centuries.",
      pricesTitle: "What would you like?", choose: "Choose",
      processTitle: "Four steps to your artwork.",
      s1t: "Request", s1p: "Put together your commission below and send it via chat or Instagram.",
      s2t: "Details", s2p: "We sort out the details and the final price. Payment via PayPal.",
      s3t: "Painting", s3p: "I paint your picture – lines, colours, light.",
      s4t: "Delivery", s4p: "You get the finished file, ready for whatever you have in mind.",
      cfgEyebrow: "Request a commission", cfgTitle: "Build your commission.",
      cfgLead: "No email, no account. Just choose and send.",
      cfgSummary: "Your commission", step1: "What would you like?", step2: "Your idea", step3: "Who are you?", optional: "optional",
      descLabel: "Description",
      descPh: "Who or what should be in it? Pose, mood, colours, references (links) …",
      nameLabel: "Your name or Instagram",
      price: "Price", varies: "may vary slightly depending on effort",
      sendChat: "Send in chat", sendIgSecondary: "Via Instagram", sendIgPrimary: "Send via Instagram",
      needDesc: "Briefly describe your idea – then you're good to go ✍️",
      copied: "Request copied ✓ – paste it into the Instagram chat.",
      notCopied: "Open Instagram and describe your request.",
      sent: "Sent ✓ – I'll reply to you here in the chat.",
      faqTitle: "Good to know.", rights: "All rights to the artworks reserved.",
      msgHello: "Hey {a}! I'd like to request a commission 🎨", msgIdea: "Idea", msgFrom: "From", msgNoIdea: "(no description yet)",
    },
  };
  const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
  let lang = store.get("lang") || ((navigator.language || "de").toLowerCase().startsWith("de") ? "de" : "en");
  const t = (k) => T[lang][k] ?? T.de[k] ?? k;
  const L = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] ?? v.de : v);

  /* ---------------- Statische Teile ---------------- */
  $("#heroImg").src = S.hero.image;
  $("#igLink").href = igUrl;
  $("#footerIg").href = igUrl;
  $("#footerIg").textContent = `Instagram @${S.instagram}`;
  $("#year").textContent = new Date().getFullYear();

  /* ---------------- Galerie ---------------- */
  const gallery = $("#gallery");
  // Masonry: Bilder werden reihenweise auf die jeweils kürzeste Spalte verteilt,
  // sehr breite Bilder bekommen eine eigene Zeile in voller Breite.
  const colCount = () => (innerWidth <= 860 ? 2 : 3);
  let galleryCols = 0;
  const renderGallery = () => {
    galleryCols = colCount();
    const fig = (g, i, wide) =>
      `<figure class="reveal${gallery.dataset.ready ? " in" : ""}${wide ? " wide" : ""}" style="--d:${(i % galleryCols) * 0.08}s" data-src="${esc(g.src)}">
         <img src="${esc(g.src)}" alt="${esc(L(g.title))}" width="${g.w || ""}" height="${g.h || ""}" loading="lazy" decoding="async">
         <figcaption>${esc(L(g.title))}</figcaption>
       </figure>`;
    let html = "", block = [];
    const flush = () => {
      if (!block.length) return;
      const cols = Array.from({ length: galleryCols }, () => ({ h: 0, items: [] }));
      block.forEach((g, i) => {
        const c = cols.reduce((a, b) => (b.h < a.h - 0.01 ? b : a));
        c.items.push(fig(g, i)); c.h += (g.h || 5) / (g.w || 4);
      });
      html += `<div class="gallery__cols">${cols.map((c) => `<div class="gallery__col">${c.items.join("")}</div>`).join("")}</div>`;
      block = [];
    };
    S.gallery.forEach((g) => {
      if (g.w && g.h && g.w / g.h > 1.6) { flush(); html += fig(g, 0, true); }
      else block.push(g);
    });
    flush();
    gallery.innerHTML = html;
    fitGallery();
  };
  // Galerie unten anschneiden, damit die letzte Reihe im Verlauf verschwindet (wirkt endlos)
  const fitGallery = () => {
    const cut = Math.min(innerHeight * 0.32, 300);
    gallery.parentElement.style.maxHeight = Math.max(600, gallery.scrollHeight - cut) + "px";
  };
  addEventListener("resize", () => fitGallery());
  addEventListener("resize", () => {
    if (colCount() !== galleryCols) { renderGallery(); $$(".reveal:not(.in)", gallery).forEach((el) => io.observe(el)); }
  });
  const lb = $("#lightbox");
  gallery.addEventListener("click", (e) => {
    const f = e.target.closest("figure"); if (!f) return;
    lb.querySelector("img").src = f.dataset.src;
    lb.classList.add("open"); lb.setAttribute("aria-hidden", "false");
  });
  const closeLb = () => { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); };
  lb.addEventListener("click", closeLb);
  addEventListener("keydown", (e) => e.key === "Escape" && closeLb());

  /* ---------------- Preise ---------------- */
  const pricing = $("#pricing");
  const renderPricing = () => {
    pricing.innerHTML = S.products.map((p, i) => `
      <article class="price reveal${pricing.dataset.ready ? " in" : ""}" style="--d:${i * 0.1}s">
        <div class="price__img"><img class="bg" src="${esc(p.image)}" alt=""><img class="fg" src="${esc(p.image)}" alt="${esc(L(p.name))}" loading="lazy"></div>
        <h3>${esc(L(p.name))}</h3>
        <p class="price__tag">${esc(L(p.tagline))}</p>
        <p class="price__amount">${money(p.price)}</p>
        <ul>${L(p.features).map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
        <a href="#anfrage" class="btn btn--small" data-pick="${esc(p.id)}">${esc(t("choose"))}</a>
      </article>`).join("");
    $("#priceNote").textContent = L(S.priceNote);
  };
  pricing.addEventListener("click", (e) => {
    const b = e.target.closest("[data-pick]"); if (!b) return;
    state.product = b.dataset.pick; renderConfig();
  });

  /* ---------------- FAQ (weich animiert) ---------------- */
  const faqList = $("#faqList");
  const renderFaq = () => {
    faqList.innerHTML = S.faq.map((f) =>
      `<details class="reveal${faqList.dataset.ready ? " in" : ""}"><summary>${esc(L(f.q))}</summary><div class="faq__body"><p>${esc(L(f.a))}</p></div></details>`).join("");
    $$("details", faqList).forEach((d) => {
      const sum = d.querySelector("summary"), body = d.querySelector(".faq__body");
      sum.addEventListener("click", (e) => {
        e.preventDefault();
        if (d.open) {
          body.style.height = body.scrollHeight + "px";
          requestAnimationFrame(() => requestAnimationFrame(() => (body.style.height = "0px")));
          body.addEventListener("transitionend", () => (d.open = false), { once: true });
        } else {
          d.open = true;
          body.style.height = body.scrollHeight + "px";
          body.addEventListener("transitionend", () => (body.style.height = "auto"), { once: true });
        }
      });
    });
  };

  /* ---------------- Konfigurator ---------------- */
  const state = { product: S.products[Math.min(1, S.products.length - 1)].id };
  const product = () => S.products.find((p) => p.id === state.product) || S.products[0];

  const renderTiles = () => {
    $("#cfgProducts").innerHTML = S.products.map((p) =>
      `<button type="button" class="tile" data-id="${esc(p.id)}">
         <img class="tile__thumb" src="${esc(p.image)}" alt="" loading="lazy">
         <span class="tile__text"><span class="tile__name">${esc(L(p.name))}</span><span class="tile__hint">${esc(L(p.tagline))}</span></span>
         <span class="tile__price">${money(p.price)}</span>
       </button>`).join("");
  };

  let shown = 0, anim;
  const countTo = (target) => {
    const el = $("#cfgTotal");
    if (reduced || !shown) { el.textContent = money(target); shown = target; return; }
    cancelAnimationFrame(anim);
    const from = shown, t0 = performance.now(), dur = 600;
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 4);
      shown = from + (target - from) * e;
      el.textContent = money(shown);
      if (p < 1) anim = requestAnimationFrame(step);
    };
    anim = requestAnimationFrame(step);
  };

  let lastImg = "";
  const renderConfig = () => {
    const p = product();
    $$("#cfgProducts .tile").forEach((el) => {
      const on = el.dataset.id === p.id;
      el.classList.toggle("selected", on); el.setAttribute("aria-pressed", on);
    });
    $("#cfgSummary").innerHTML =
      `<li><span>${esc(L(p.name))}</span><b>${money(p.price)}</b></li>
       <li class="small"><span>${esc(t("varies"))}</span></li>`;
    $("#buyLabel").textContent = `${t("price")} · ${L(p.name)}`;
    countTo(p.price);

    if (p.image !== lastImg) {
      const img = $("#cfgImg"), bg = $("#cfgImgBg");
      const swap = () => { img.src = p.image; bg.src = p.image; };
      if (!lastImg || reduced) swap();
      else {
        img.classList.add("fade"); bg.classList.add("fade");
        setTimeout(() => { swap(); img.onload = () => { img.classList.remove("fade"); bg.classList.remove("fade"); }; }, 300);
      }
      lastImg = p.image;
    }
  };
  $("#cfgProducts").addEventListener("click", (e) => {
    const el = e.target.closest(".tile"); if (!el) return;
    state.product = el.dataset.id; renderConfig();
  });

  const buildMessage = () => {
    const p = product();
    const name = $("#cfgName").value.trim();
    const desc = $("#cfgDesc").value.trim();
    return [
      t("msgHello").replace("{a}", S.artist),
      "",
      `• ${L(p.name)} – ${money(p.price)}`,
      "",
      `${t("msgIdea")}: ${desc || t("msgNoIdea")}`,
      name ? `${t("msgFrom")}: ${name}` : "",
    ].join("\n").trim();
  };

  /* ---------------- Toast ---------------- */
  let toastT;
  const toast = (msg) => {
    const el = $("#toast"); el.textContent = msg; el.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("show"), 4200);
  };
  const needDesc = () => {
    if ($("#cfgDesc").value.trim().length >= 5) return false;
    toast(t("needDesc"));
    $("#cfgDesc").focus({ preventScroll: true });
    $("#cfgDesc").scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
    return true;
  };

  /* ---------------- Instagram-DM ---------------- */
  const copy = async (text) => {
    try { await navigator.clipboard.writeText(text); return true; }
    catch {
      const ta = Object.assign(document.createElement("textarea"), { value: text });
      document.body.append(ta); ta.select();
      let ok = false; try { ok = document.execCommand("copy"); } catch {}
      ta.remove(); return ok;
    }
  };
  $("#sendIg").addEventListener("click", async () => {
    if (needDesc()) return;
    const ok = await copy(buildMessage());
    toast(ok ? t("copied") : t("notCopied"));
    setTimeout(() => { const w = window.open(igDm, "_blank", "noopener"); if (!w) location.href = igDm; }, 700);
  });

  /* ---------------- Live-Chat (Crisp) ---------------- */
  if (hasChat) {
    window.$crisp = []; window.CRISP_WEBSITE_ID = S.crispWebsiteId;
    window.$crisp.push(["safe", true]);
    window.$crisp.push(["config", "position:reverse", [true]]); // Chat-Blase links unten
    const sc = document.createElement("script"); sc.src = "https://client.crisp.chat/l.js"; sc.async = true;
    document.head.appendChild(sc);
  } else {
    $("#sendChat").hidden = true;
    $("#sendIg").classList.remove("btn--ghost");
  }
  $("#sendChat").addEventListener("click", () => {
    if (needDesc()) return;
    window.$crisp.push(["do", "chat:show"]);
    const name = $("#cfgName").value.trim();
    if (name) window.$crisp.push(["set", "user:nickname", [name]]);
    window.$crisp.push(["set", "session:data", [[["auftrag", L(product().name)], ["preis", money(product().price)]]]]);
    window.$crisp.push(["do", "chat:open"]);
    window.$crisp.push(["do", "message:send", ["text", buildMessage()]]);
    toast(t("sent"));
  });

  /* ---------------- Statement-Wörter ---------------- */
  const scrub = $("#scrub");
  let words = [];
  const renderScrub = () => {
    scrub.innerHTML = t("statement").split(/\s+/).map((w) => `<span class="w">${esc(w)}</span> `).join("");
    words = $$(".w", scrub);
  };

  /* ---------------- Alles in der aktuellen Sprache rendern ---------------- */
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

  const applyLang = () => {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
    $$("[data-i18n-html]").forEach((el) => (el.innerHTML = t(el.dataset.i18nHtml)));
    $("#langBtn").textContent = lang === "de" ? "EN" : "DE";
    $("#heroEyebrow").textContent = L(S.hero.eyebrow);
    $("#heroTitle").innerHTML = L(S.hero.title);
    $("#heroSub").textContent = L(S.hero.subtitle);
    const st = $("#status"), slots = L(S.slotsText);
    st.querySelector("span").textContent = S.commissionsOpen ? t("open") + (slots ? ` · ${slots}` : "") : t("closed");
    st.classList.toggle("is-closed", !S.commissionsOpen);
    $("#cfgDesc").placeholder = t("descPh");
    $("#sendIg").textContent = hasChat ? t("sendIgSecondary") : t("sendIgPrimary");

    renderScrub(); renderGallery(); renderPricing(); renderFaq(); renderTiles();
    renderConfig();
    $$(".reveal:not(.in)").forEach((el) => io.observe(el));
    gallery.dataset.ready = pricing.dataset.ready = faqList.dataset.ready = "1";
    onScroll();
  };

  $("#langBtn").addEventListener("click", () => {
    lang = lang === "de" ? "en" : "de"; store.set("lang", lang);
    document.body.classList.add("lang-swap");
    setTimeout(() => { applyLang(); document.body.classList.remove("lang-swap"); }, reduced ? 0 : 220);
  });

  /* ---------------- Bestell-Leiste ---------------- */
  const buybar = $("#buybar");
  new IntersectionObserver(([en]) => {
    buybar.classList.toggle("show", en.isIntersecting);
    // Solange die Preisleiste unten sichtbar ist, die geschlossene Chat-Blase ausblenden
    // (dort gibt es ja den Knopf „Im Chat senden“), damit sich nichts überdeckt.
    if (hasChat && window.$crisp && window.$crisp.is) {
      if (en.isIntersecting && !window.$crisp.is("chat:opened")) window.$crisp.push(["do", "chat:hide"]);
      else if (!en.isIntersecting) window.$crisp.push(["do", "chat:show"]);
    }
  }, { rootMargin: "-30% 0px -10% 0px" })
    .observe($("#anfrage"));

  /* ---------------- Goldene Spirale ---------------- */
  (() => {
    let x = 0, y = 0, w = 1618, h = 1000, d = "M 0 1000", squares = "";
    for (let i = 0; i < 10; i++) {
      const dir = i % 4; let s, ex, ey;
      if (dir === 0) { s = h; squares += `<rect x="${x}" y="${y}" width="${s}" height="${s}"/>`; ex = x + s; ey = y; x += s; w -= s; }
      else if (dir === 1) { s = w; squares += `<rect x="${x}" y="${y}" width="${s}" height="${s}"/>`; ex = x + s; ey = y + s; y += s; h -= s; }
      else if (dir === 2) { s = h; squares += `<rect x="${x + w - s}" y="${y}" width="${s}" height="${s}"/>`; ex = x + w - s; ey = y + s; w -= s; }
      else { s = w; squares += `<rect x="${x}" y="${y + h - s}" width="${s}" height="${s}"/>`; ex = x; ey = y + h - s; h -= s; }
      d += ` A ${s.toFixed(2)} ${s.toFixed(2)} 0 0 1 ${ex.toFixed(2)} ${ey.toFixed(2)}`;
    }
    $("#spiralSquares").innerHTML = squares;
    $("#spiralPath").setAttribute("d", d);
  })();
  const spiral = $("#spiralPath");
  const spiralLen = spiral.getTotalLength();
  spiral.style.strokeDasharray = spiralLen;
  spiral.style.strokeDashoffset = spiralLen;
  const rects = $$("#spiralSquares rect");

  /* ---------------- Scroll-Loop: ein rAF, nur transform/opacity ---------------- */
  const nav = $("#nav");
  const hero = $("#hero"), heroMedia = $(".hero__media"), heroContent = $(".hero__content");
  const golden = $("#golden"), phiNum = $("#phiNum");
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  let ticking = false;

  function frame() {
    ticking = false;
    const y = scrollY, vh = innerHeight;
    nav.classList.toggle("is-scrolled", y > 10);

    if (!lessMotion) {
      const p = clamp(y / hero.offsetHeight);
      if (p < 1) {
        heroMedia.style.transform = `translate3d(0, ${p * 18}%, 0) scale(${1.12 - 0.12 * p})`;
        heroContent.style.transform = `translate3d(0, ${-p * 80}px, 0)`;
        heroContent.style.opacity = String(clamp(1 - p * PHI));
      }
    }

    const r = scrub.getBoundingClientRect();
    const sp = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35));
    const n = Math.round(sp * words.length);
    words.forEach((w, i) => w.classList.toggle("on", reduced || i < n));

    const g = golden.getBoundingClientRect();
    const gp = clamp((vh * 0.9 - g.top) / (vh * 0.75));
    const ease = 1 - Math.pow(1 - gp, 2);
    spiral.style.strokeDashoffset = reduced ? 0 : spiralLen * (1 - ease);
    rects.forEach((rc, i) => rc.classList.toggle("on", reduced || ease > i / rects.length));
    phiNum.textContent = (1 + (PHI - 1) * (reduced ? 1 : ease)).toFixed(3);
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);

  applyLang();
})();
