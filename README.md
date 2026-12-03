# dawi.kra – Artist-Website

Reines HTML/CSS/JS, keine Installation nötig. Öffne `index.html` im Browser.

## Was du anpassen kannst – alles in `config.js`
- **Bilder**: Lege deine Bilder in `images/` (z. B. `images/hero.jpg`) und trage den Dateinamen in `config.js` ein.
  Für die Galerie bei jedem Bild `size` setzen: `"wide"`, `"tall"` oder `"square"`.
- **Preise**: unter `styles` (Preis pro Headshot/Halfbody/Fullbody), `extras` und `usage`.
- **Status**: `commissionsOpen: true/false`, optional `slotsText: "3 Plätze frei"`.
- **FAQ und Texte**: `hero` und `faq`.

## Live-Chat einschalten (kostenlos, Besucher brauchen keine E-Mail)
1. Auf https://crisp.chat einen kostenlosen Account anlegen.
2. Settings → Website Settings → Setup instructions → **Website ID** kopieren.
3. In `config.js` bei `crispWebsiteId: "..."` einfügen.
4. In Crisp unter *Chatbox & Email Settings* die E-Mail-Abfrage (Ask visitor email) ausschalten.
5. Crisp-App aufs Handy laden → du bekommst jede Anfrage als Push.

Ohne Website ID zeigt die Seite nur „Per Instagram senden“: Die Anfrage wird kopiert und dein DM (ig.me/m/dawi.kra) öffnet sich.

## Kostenlos online stellen
- **Netlify Drop**: https://app.netlify.com/drop öffnen und den Ordner `dawikra-website` hineinziehen. Fertig.
- **GitHub Pages**: Repository anlegen, Dateien hochladen, Settings → Pages → Branch `main` wählen.

## Goldener Schnitt (φ = 1.618) im Design
- Schriftgrößen-Skala: 1 → 1.618 → 2.618 → 4.236 → 6.854 rem
- Abstände: 0.382 / 0.618 / 1 / 1.618 / 2.618 / 4.236 rem, Zeilenhöhe 1.618
- Layouts 1 : 1.618 (Goldener-Schnitt-Bereich, Konfigurator), Preisbilder als goldene Rechtecke
- Hero-Text sitzt auf der 61.8 %-Linie, animierte goldene Spirale
