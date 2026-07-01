╔══════════════════════════════════════════════════════════════╗
║               HUS. وكالة — AGENCY WEBSITE                   ║
║     Arabic-First Bilingual · Client Showcase Pages           ║
╚══════════════════════════════════════════════════════════════╝

────────────────────────────────────────────────────────────────
 FILE STRUCTURE
────────────────────────────────────────────────────────────────

  hus-agency/
  │
  ├── index.html           ← Main homepage (open this in browser)
  ├── client-1.html        ← Luminate showcase page
  ├── client-2.html        ← Orion showcase page
  ├── client-3.html        ← Nova showcase page
  │
  ├── css/
  │   ├── style.css        ← Main site styles (homepage)
  │   └── client.css       ← Showcase page styles (all 3 clients)
  │
  ├── js/
  │   ├── script.js        ← Homepage JS (lang toggle, slider, form…)
  │   └── client.js        ← Showcase JS (video, lightbox, gallery…)
  │
  ├── images/              ← ALL images go here
  │   ├── client-1-cover.jpg     ← Card thumbnail + video poster
  │   ├── client-2-cover.jpg
  │   ├── client-3-cover.jpg
  │   ├── client-1-logo.png      ← Client logo (round badge)
  │   ├── client-2-logo.png
  │   ├── client-3-logo.png
  │   ├── client-1-gallery-1.jpg ← Gallery images (4 per client)
  │   ├── client-1-gallery-2.jpg
  │   ├── client-1-gallery-3.jpg
  │   ├── client-1-gallery-4.jpg
  │   ├── client-2-gallery-1.jpg … (same pattern)
  │   ├── client-3-gallery-1.jpg … (same pattern)
  │   └── README_IMAGES.txt
  │
  ├── videos/              ← Client showcase videos
  │   ├── client-1.mp4
  │   ├── client-2.mp4
  │   ├── client-3.mp4
  │   └── README_VIDEOS.txt
  │
  └── README.txt           ← This file


────────────────────────────────────────────────────────────────
 HOW THE CLIENT PAGES WORK
────────────────────────────────────────────────────────────────

  From the homepage, clicking a client card navigates to
  its dedicated showcase page. Each page contains:

    ✔ Top bar with back arrow and lang toggle
    ✔ Hero: client logo badge, title, subtitle, tags, website button
    ✔ Video player with custom play button (16:9)
    ✔ About section with project description + 3 stats
    ✔ Image gallery (4 images, masonry-style grid)
    ✔ Lightbox (click any gallery image to enlarge + navigate)
    ✔ CTA box with "Visit Website" link button
    ✔ "Next client" navigation between pages
    ✔ Full AR / EN bilingual (shares lang setting with homepage)


────────────────────────────────────────────────────────────────
 CUSTOMISING EACH CLIENT PAGE
────────────────────────────────────────────────────────────────

  Open client-1.html (or client-2 / client-3) and edit:

  CLIENT NAME:      data-ar="…" data-en="…" on the <h1>
  DESCRIPTION:      data-ar / data-en on the <p class="cs-hero-sub">
  TAGS:             <span> elements inside .cs-hero-tags
  WEBSITE URL:      href="https://your-client.com" on the <a> buttons
  STATS:            data-target="300" on .cs-stat-num (number to count to)
  ABOUT TEXT:       data-ar / data-en on .cs-about-text paragraphs
  NEXT CLIENT LINK: href="client-2.html" in the .cs-next section


────────────────────────────────────────────────────────────────
 ADDING IMAGES
────────────────────────────────────────────────────────────────

  Drop all images into /images/ with these exact names:

  Cover / video poster:   client-1-cover.jpg  (1920×1080, 16:9)
  Client logo:            client-1-logo.png   (square, transparent bg)
  Gallery images:         client-1-gallery-1.jpg  through  -4.jpg

  Repeat the pattern for client-2 and client-3.
  Missing images show a styled placeholder automatically.


────────────────────────────────────────────────────────────────
 ADDING VIDEOS
────────────────────────────────────────────────────────────────

  Drop .mp4 files into /videos/:
    client-1.mp4  client-2.mp4  client-3.mp4

  Recommended: 1920×1080, H.264, under 50MB.
  Missing video shows a styled placeholder automatically.


────────────────────────────────────────────────────────────────
 LANGUAGE SYSTEM
────────────────────────────────────────────────────────────────

  DEFAULT: Arabic (RTL) — set in <html lang="ar" dir="rtl">
  TOGGLE: ع / EN button in every page's nav bar.
  SHARED: Language choice saved in localStorage, so switching
          on one page keeps the same language on all pages.


────────────────────────────────────────────────────────────────
 FONTS
────────────────────────────────────────────────────────────────

  Arabic:   Tajawal (headlines) · Cairo (body)
  English:  Bebas Neue (headlines) · Space Grotesk (body)
  Loaded via Google Fonts (requires internet).


════════════════════════════════════════════════════════════════
