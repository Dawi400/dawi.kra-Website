/* =========================================================================
   ALLES, WAS DU ÄNDERN MUSST, STEHT HIER.
   Texte immer als { de: "...", en: "..." } – Deutsch und Englisch.
   ========================================================================= */
window.SITE = {
  artist: "dawi.kra",
  instagram: "dawi.kra",

  // true = grüner Punkt „Commissions offen“, false = „Warteliste“
  commissionsOpen: true,
  slotsText: { de: "", en: "" },   // z. B. { de: "3 Plätze frei", en: "3 slots left" }

  currency: "€",

  /* Live-Chat (kostenlos): https://crisp.chat → Account → Settings → Website Settings
     → Setup instructions → „Website ID“. Leer lassen = nur Instagram-DM. */
  crispWebsiteId: "5a3c7b6d-7d56-4847-a8df-0900c4178ac9",

  hero: {
    image: "images/hero-cafe.webp",
    eyebrow: { de: "Digital Artist", en: "Digital Artist" },
    title: { de: "Deine Idee.<br>Meine Linien.", en: "Your idea.<br>My lines." },
    subtitle: {
      de: "Portraits, Fantasy-Welten und Edits – digital gemalt von dawi.kra.",
      en: "Portraits, fantasy worlds and edits – digitally painted by dawi.kra.",
    },
  },

  // Bilder werden im Original-Format gezeigt (nicht beschnitten)
  gallery: [
    { src: "images/hero-forest.webp", title: { de: "Nachtwald", en: "Night forest" } },
    { src: "images/art-illysia.webp", title: { de: "Team Illysia", en: "Team Illysia" } },
    { src: "images/art-violet.webp", title: { de: "Violettes Licht", en: "Violet light" } },
    { src: "images/art-peach.webp", title: { de: "Sommer", en: "Summer" } },
    { src: "images/art-mountain.webp", title: { de: "Über den Wolken", en: "Above the clouds" } },
    { src: "images/art-me.webp", title: { de: "Me – Limited Edition", en: "Me – Limited Edition" } },
    { src: "images/art-peaky.webp", title: { de: "Rauch", en: "Smoke" } },
    { src: "images/art-sakura.webp", title: { de: "Kirschblüte", en: "Cherry blossom" } },
    { src: "images/art-snorkel.webp", title: { de: "Unter Wasser", en: "Underwater" } },
    { src: "images/art-portrait.webp", title: { de: "Portrait", en: "Portrait" } },
    { src: "images/art-nails.webp", title: { de: "Details", en: "Details" } },
  ],

  /* ---------- PREISE (aus deinen Instagram-Highlights) ---------- */
  products: [
    {
      id: "edit", price: 30, image: "images/price-edit.webp",
      name: { de: "Edit", en: "Edit" },
      tagline: { de: "Dein Bild, verwandelt in eine magische Szene.", en: "Your picture, turned into a magical scene." },
      features: {
        de: ["Bearbeitung deines Bildes", "Atmosphäre, Licht & Effekte", "Digital gemalt"],
        en: ["Editing of your picture", "Atmosphere, light & effects", "Digitally painted"],
      },
    },
    {
      id: "fullbody", price: 45, image: "images/price-fullbody.webp",
      name: { de: "Fullbody Selfdraw", en: "Fullbody Selfdraw" },
      tagline: { de: "Eine ganze Figur, komplett selbst gezeichnet.", en: "A full character, drawn entirely by hand." },
      features: {
        de: ["Ganze Figur", "Komplett selbst gezeichnet", "Digital gemalt"],
        en: ["Full body", "Drawn from scratch", "Digitally painted"],
      },
    },
    {
      id: "banner", price: 60, image: "images/price-banner.webp",
      name: { de: "Banner", en: "Banner" },
      tagline: { de: "Breitformat für Profile, Kanäle und Header.", en: "Wide format for profiles, channels and headers." },
      features: {
        de: ["Breites Panorama-Format", "Detaillierte Szene", "Digital gemalt"],
        en: ["Wide panorama format", "Detailed scene", "Digitally painted"],
      },
    },
  ],

  priceNote: {
    de: "Je nach Aufwand können die Preise leicht variieren. Bezahlung über PayPal.",
    en: "Prices may vary slightly depending on the level of effort. Payment via PayPal.",
  },

  faq: [
    {
      q: { de: "Wie bezahle ich?", en: "How do I pay?" },
      a: { de: "Über PayPal. Alle Details besprechen wir vorher im Chat.", en: "Via PayPal. We'll go over all details in the chat first." },
    },
    {
      q: { de: "Ist der Preis fix?", en: "Is the price fixed?" },
      a: { de: "Die Preise sind Richtwerte und können je nach Aufwand leicht variieren. Du erfährst den finalen Preis, bevor ich anfange.", en: "Prices are a guide and may vary slightly depending on the effort. You'll know the final price before I start." },
    },
    {
      q: { de: "Wie lange dauert es?", en: "How long does it take?" },
      a: { de: "Das hängt vom Umfang ab. Schreib mir – ich sage dir den aktuellen Zeitrahmen.", en: "It depends on the scope. Message me and I'll tell you the current timeframe." },
    },
    {
      q: { de: "Muss ich meine E-Mail angeben?", en: "Do I need to give my email?" },
      a: { de: "Nein. Du schreibst mir direkt im Chat auf dieser Seite oder per Instagram-DM.", en: "No. Just message me in the chat on this page or via Instagram DM." },
    },
  ],
};
