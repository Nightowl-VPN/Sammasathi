# Sammasati Meditation Center – Padua, Italy

Official bilingual (**Italian 🇮🇹** & **English 🇬🇧**) static website for **Sammasati Meditation Center Padua Italy**, a Theravada Buddhist temple established in 2016 by **Rev. Gammedagama Piyadassi Thero** (`BA Hon. | MA | PANDITH`).

Built with pure **HTML5**, **CSS3**, and **Vanilla JavaScript** — zero frameworks, zero build step, and ready for instant static deployment on **GitHub Pages** or **Vercel**.

---

## Project Structure

```text
sammasati-temple/
├── index.html          # Semantic HTML5 markup with full IT/EN data-i18n attributes
├── style.css           # Responsive mobile-first stylesheet (Warm Ivory, Deep Burgundy, Gold)
├── script.js           # Bilingual dictionary, localStorage persistence, lightbox, animations
├── favicon.png         # Circular favicon generated from the official temple logo
├── README.md           # Deployment & maintenance guide
└── assets/
    ├── temple-logo.jpg             # Official Sammasati Meditation Center logo
    ├── founder-piyadassi-thero.jpg # Portrait of Rev. Gammedagama Piyadassi Thero
    ├── gallery-01.jpg              # Buddha statue & temple altar
    ├── gallery-02.jpg              # Temple & community photograph
    ├── gallery-03.jpg              # Temple religious activity photograph
    ├── gallery-04.jpg              # Monks at a religious gathering
    ├── gallery-05.jpg              # Temple event photograph
    └── gallery-06.jpg              # Traditional Buddhist ceremonial fans
```

---

## Key Features

- **Full Bilingual Support (Italian Default & English)**: Instant client-side language switching without page reloads, persisted via `localStorage`, updating `<html lang>`, metadata, navigation, biography, timeline, service cards, gallery captions, accessibility labels, and language-specific WhatsApp messages.
- **Responsive Mobile-First Design**: Optimized for smartphones, tablets, laptops, and large displays with a slide-in mobile navigation drawer and no horizontal overflow.
- **Interactive Photo Gallery Lightbox**: Supports click, Previous/Next controls, keyboard navigation (`ArrowLeft`, `ArrowRight`, `Escape`), and mobile touch swipe.
- **Direct Official Channels**: Pre-filled bilingual WhatsApp links for both general enquiries and donations (`+39 327 778 6511`), plus official Facebook and YouTube links.
- **Accessible & Fast**: Subtle scroll-reveal animations using `IntersectionObserver` with full `prefers-reduced-motion` support and optimized progressive JPEG assets.

---

## Deploy to GitHub Pages (Beginner-Friendly)

1. Sign in to [GitHub](https://github.com/) and create a **New Repository** (for example, `sammasati-temple`).
2. Upload all files and the `assets/` folder from inside `sammasati-temple/` directly to the **root** of your repository (so `index.html` is at the top level).
3. Open your repository **Settings** → **Pages** (in the left sidebar).
4. Under **Build and deployment** → **Source**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then click **Save**.
6. Wait 1–2 minutes and open the live URL shown at the top of the Pages settings panel.

---

## Deploy to Vercel (Beginner-Friendly)

1. Push the `sammasati-temple/` project files to a GitHub repository (with `index.html` in the root).
2. Sign in to [Vercel](https://vercel.com/) and click **Add New… → Project**.
3. Import your GitHub repository.
4. Under **Framework Preset**, choose **Other** (static site).
5. Leave **Build Command** empty and set **Output Directory** to `.` (or leave default).
6. Click **Deploy**. Your site will be live in seconds and automatically update whenever you push changes to GitHub.

---

## Local Preview

No installation or server is required — simply double-click `index.html` to open it in any web browser.
