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

  // w/h = Bildgröße (für das Layout). Sehr breite Bilder erscheinen in voller Breite.
  gallery: [
    { src: "images/art-illysia.webp", w: 1400, h: 1648, title: { de: "Team Illysia", en: "Team Illysia" } },
    { src: "images/art-sunset.webp", w: 1082, h: 1440, title: { de: "Sonnenuntergang", en: "Sunset ride" } },
    { src: "images/art-moonride.webp", w: 1400, h: 1750, title: { de: "Mondritt", en: "Moonlit ride" } },
    { src: "images/art-violet.webp", w: 1080, h: 1350, title: { de: "Violettes Licht", en: "Violet light" } },
    { src: "images/art-whitehorse.webp", w: 1400, h: 1400, title: { de: "Weißes Pferd", en: "White horse" } },
    { src: "images/art-peach.webp", w: 1400, h: 1750, title: { de: "Sommer", en: "Summer" } },
    { src: "images/art-dragons.webp", w: 1400, h: 1647, title: { de: "Drachenburg", en: "Dragon castle" } },
    { src: "images/art-mountain.webp", w: 1080, h: 1350, title: { de: "Über den Wolken", en: "Above the clouds" } },
    { src: "images/art-sunlight.webp", w: 1400, h: 1750, title: { de: "Sonnenlicht", en: "Sunlight" } },
    { src: "images/art-me.webp", w: 1080, h: 1350, title: { de: "Me – Limited Edition", en: "Me – Limited Edition" } },
    { src: "images/art-moto.webp", w: 1400, h: 1750, title: { de: "Nachtfahrt", en: "Night ride" } },
    { src: "images/art-glasses.webp", w: 1400, h: 1600, title: { de: "Brille", en: "Glasses" } },
    { src: "images/art-winter.webp", w: 2000, h: 833, title: { de: "Wintermagie", en: "Winter magic" } },
    { src: "images/art-sakura.webp", w: 1080, h: 1350, title: { de: "Kirschblüte", en: "Cherry blossom" } },
    { src: "images/art-tree.webp", w: 1400, h: 1496, title: { de: "Der alte Baum", en: "The old tree" } },
    { src: "images/art-snorkel.webp", w: 1400, h: 1750, title: { de: "Unter Wasser", en: "Underwater" } },
    { src: "images/art-western.webp", w: 1400, h: 1750, title: { de: "Western", en: "Western" } },
    { src: "images/art-peaky.webp", w: 1080, h: 1350, title: { de: "Rauch", en: "Smoke" } },
    { src: "images/art-tophat.webp", w: 1080, h: 1350, title: { de: "Zylinder", en: "Top hat" } },
    { src: "images/hero-forest.webp", w: 2800, h: 1167, title: { de: "Nachtwald", en: "Night forest" } },
    { src: "images/art-portrait.webp", w: 1400, h: 1750, title: { de: "Portrait", en: "Portrait" } },
    { src: "images/art-freckles.webp", w: 1080, h: 1350, title: { de: "Sommersprossen", en: "Freckles" } },
    { src: "images/art-shore.webp", w: 1200, h: 1500, title: { de: "Am Meer", en: "By the sea" } },
    { src: "images/art-nails.webp", w: 1080, h: 1350, title: { de: "Details", en: "Details" } },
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
    de: "Den Preis nenne ich dir je nach Aufwand persönlich – schreib mir einfach. Bezahlung über PayPal.",
    en: "I'll tell you the price personally, depending on the effort – just message me. Payment via PayPal.",
  },

  faq: [
    {
      q: { de: "Wie bezahle ich?", en: "How do I pay?" },
      a: { de: "Über PayPal. Alle Details besprechen wir vorher im Chat.", en: "Via PayPal. We'll go over all details in the chat first." },
    },
    {
      q: { de: "Was kostet eine Commission?", en: "How much does a commission cost?" },
      a: { de: "Das hängt vom Aufwand ab. Schreib mir deine Idee – du erfährst den Preis, bevor ich anfange.", en: "It depends on the effort. Send me your idea – you'll know the price before I start." },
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
