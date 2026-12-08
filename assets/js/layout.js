/* ============================================================
   LAYOUT - the parts every page shares: icons, header, footer,
   AI assistant, WhatsApp button, pop-up dialog.
   Edit the header / footer HERE and every page updates.

   How a page uses it:
     <body data-nav="services" data-title="Services">
       <script src="assets/js/layout.js"></script>   <- first thing in <body>
       ... page content in <main id="main"> ...
       <script src="assets/js/config.js"></script>
       <script src="assets/js/main.js"></script>     <- adds the footer etc.
   data-nav  = which main-menu item is highlighted (home, services, why-us, our-work, pricing, resources)
   data-title = browser-tab title (the company name is added from config.js)
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Palette preview (the "Colours" button, bottom-left) ----------
     The site's real palette is the one line in assets/css/palette.css.
     The button only lets someone try another palette in THEIR browser.
     Turn the button off with paletteSwitcher:false in config.js.
     swatch = primary, accent, soft, primary-dark (keep in step with the palette file) */
  var PALETTES = [
    { file: 'option-1-midnight-blue-amber.css',       name: 'Midnight blue & amber', swatch: ['#1E3A8A', '#F59E0B', '#E0E9FA', '#0F1F4D'] },
    { file: 'option-2-deep-teal-coral.css',           name: 'Deep teal & coral',     swatch: ['#0F766E', '#FF7A59', '#D9F0EA', '#0B3B3A'] },
    { file: 'option-3-indigo-mint.css',               name: 'Indigo & mint',         swatch: ['#4F46E5', '#2DD4A7', '#E4E3FD', '#25206B'] },
    { file: 'option-4-charcoal-orange.css',           name: 'Charcoal & orange',     swatch: ['#1F2937', '#F97316', '#FDE7D6', '#111827'] },
    { file: 'option-5-royal-blue-sky.css',            name: 'Royal blue & sky',      swatch: ['#2563EB', '#06B6D4', '#DBE8FE', '#0B2A6F'] },
    { file: 'option-6-petronas-emerald-purple.css',   name: 'Emerald & purple',      from: 'petronas.com',  swatch: ['#007F7A', '#00A19C', '#DDF2F1', '#763F98'] },
    { file: 'option-7-factorkpi-espresso-orange.css', name: 'Espresso & orange',     from: 'factorkpi.com', swatch: ['#2A1C12', '#F97316', '#F8EBDF', '#1A110A'] },
    { file: 'option-8-growth-studio.css',             name: 'Growth Studio',         swatch: ['#0B1530', '#2B5CFF', '#E8EEFF', '#7C5CFF'] }
  ];
  window.PD_PALETTES = PALETTES;
  // apply a palette picked earlier, before the page is painted (no colour flash)
  try {
    var picked = localStorage.getItem('pdPalette');
    if (picked && PALETTES.some(function (p) { return p.file === picked; })) {
      var pl = document.createElement('link');
      pl.rel = 'stylesheet'; pl.id = 'pdPaletteLink'; pl.href = 'assets/css/palettes/' + picked;
      document.head.appendChild(pl);
    }
  } catch (e) { /* storage blocked - keep the default palette */ }

  var SPRITE = `<!-- ===== Icons + illustrations (shared, reused with <use>) ===== -->
<svg class="art-hidden" aria-hidden="true" focusable="false">
  <defs>
    <symbol id="logo-mark" viewBox="0 0 48 48"><path d="M6 42l16.5-16.5v-18L6 24z" style="fill:var(--logo-a,var(--color-primary));stroke:none"/><path d="M24 6h15.9L24 21.9z" style="fill:var(--logo-b,var(--color-accent));stroke:none"/><path d="M24 24L42 6v18L24 42z" style="fill:var(--logo-a,var(--color-primary));stroke:none;opacity:.55"/></symbol>
    <symbol id="i-linkedin" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></symbol>
    <symbol id="i-facebook" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></symbol>
    <symbol id="i-instagram" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.4A4 4 0 1 1 12.6 8 4 4 0 0 1 16 11.4z"/><path d="M17.5 6.5h.01"/></symbol>
    <symbol id="i-youtube" viewBox="0 0 24 24"><path d="M22.5 6.4a2.8 2.8 0 0 0-1.9-2C18.9 4 12 4 12 4s-6.9 0-8.6.5a2.8 2.8 0 0 0-1.9 2A29 29 0 0 0 1 12a29 29 0 0 0 .5 5.6 2.8 2.8 0 0 0 1.9 2c1.7.4 8.6.4 8.6.4s6.9 0 8.6-.5a2.8 2.8 0 0 0 1.9-2A29 29 0 0 0 23 12a29 29 0 0 0-.5-5.6z"/><path d="M9.8 15.5l5.7-3.5-5.7-3.5z"/></symbol>
    <symbol id="i-pin" viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></symbol>
    <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
    <symbol id="i-check" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></symbol>
    <symbol id="i-star" viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.3 5.9.9-4.25 4.1 1 5.8L12 16.9l-5.25 2.7 1-5.8L3.5 9.7l5.9-.9z"/></symbol>
    <symbol id="i-check-circle" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/></symbol>
    <symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
    <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></symbol>
    <symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></symbol>
    <symbol id="i-chevron" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></symbol>
    <symbol id="i-play" viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/></symbol>
    <symbol id="i-send" viewBox="0 0 24 24"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/></symbol>
    <symbol id="i-sparkle" viewBox="0 0 24 24"><path d="M12 3l1.9 5.4L19.5 10l-5.6 1.7L12 17l-1.9-5.3L4.5 10l5.6-1.6z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/></symbol>
    <symbol id="i-chart" viewBox="0 0 24 24"><path d="M4 20V11M10 20V4M16 20v-7M2 20h20"/></symbol>
    <symbol id="i-layers" viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5"/></symbol>
    <symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18.5 14.5A6.5 6.5 0 0 1 21.5 20"/></symbol>
    <symbol id="i-target" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/></symbol>
    <symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></symbol>
    <symbol id="i-phone" viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></symbol>
    <symbol id="i-whatsapp" viewBox="0 0 24 24"><path d="M3 21l1.6-4.8A8.5 8.5 0 1 1 8 19.5L3 21z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1.1-1.4-2.2-1.1-.9.8a4 4 0 0 1-2.1-2.1l.8-.9L11 8.1z"/></symbol>
    <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></symbol>
    <symbol id="i-chat" viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/></symbol>
    <symbol id="i-code" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M10 9l-2 2 2 2M14 9l2 2-2 2M8 21h8"/></symbol>
    <symbol id="i-rocket" viewBox="0 0 24 24"><path d="M12 3c3 2 5 5 5 9l-2 3H9l-2-3c0-4 2-7 5-9z"/><circle cx="12" cy="9.5" r="1.6"/><path d="M9 15l-2 5 5-2M15 15l2 5-5-2"/></symbol>
    <symbol id="i-cursor" viewBox="0 0 24 24"><path d="M5 3l13 7-5.5 2L10 18z"/><path d="M14 14l5 5"/></symbol>
    <symbol id="i-sliders" viewBox="0 0 24 24"><path d="M4 6h8M18 6h2M4 12h2M12 12h8M4 18h10M20 18h0"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/></symbol>
    <symbol id="i-tag" viewBox="0 0 24 24"><path d="M3 12V4h8l10 10-8 8L3 12z"/><circle cx="7.5" cy="8.5" r="1.2"/></symbol>
    <symbol id="i-doc" viewBox="0 0 24 24"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/></symbol>
    <symbol id="i-megaphone" viewBox="0 0 24 24"><path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></symbol>

    <!-- Laptop with dashboard (Who we help) -->
    <symbol id="art-dashboard" viewBox="0 0 520 340">
      <circle cx="268" cy="156" r="150" style="fill:var(--color-soft)"/>
      <rect x="70" y="40" width="380" height="240" rx="14" style="fill:var(--color-primary-dark)"/>
      <rect x="82" y="52" width="356" height="216" rx="8" style="fill:#fff"/>
      <rect x="82" y="52" width="88" height="216" rx="8" style="fill:var(--color-primary)"/>
      <rect x="160" y="52" width="10" height="216" style="fill:var(--color-primary)"/>
      <text x="95" y="76" style="fill:#fff;font:700 15px 'Segoe UI',Arial,sans-serif">HRMS</text>
      <rect x="95" y="94" width="62" height="8" rx="4" style="fill:var(--color-accent)"/>
      <rect x="95" y="112" width="56" height="8" rx="4" style="fill:#fff;opacity:.35"/>
      <rect x="95" y="130" width="60" height="8" rx="4" style="fill:#fff;opacity:.35"/>
      <rect x="95" y="148" width="48" height="8" rx="4" style="fill:#fff;opacity:.35"/>
      <text x="186" y="74" style="fill:var(--color-primary);font:700 12px 'Segoe UI',Arial,sans-serif">Welcome back</text>
      <rect x="186" y="84" width="76" height="40" rx="7" style="fill:var(--color-soft)"/>
      <rect x="276" y="84" width="76" height="40" rx="7" style="fill:var(--color-soft)"/>
      <rect x="366" y="84" width="62" height="40" rx="7" style="fill:var(--color-soft)"/>
      <text x="196" y="106" style="fill:var(--color-primary);font:700 16px 'Segoe UI',Arial,sans-serif">245</text>
      <text x="286" y="106" style="fill:var(--color-primary);font:700 16px 'Segoe UI',Arial,sans-serif">98%</text>
      <text x="376" y="106" style="fill:var(--color-primary);font:700 16px 'Segoe UI',Arial,sans-serif">12</text>
      <rect x="196" y="112" width="44" height="5" rx="2.5" style="fill:var(--color-primary);opacity:.3"/>
      <rect x="286" y="112" width="44" height="5" rx="2.5" style="fill:var(--color-primary);opacity:.3"/>
      <rect x="376" y="112" width="36" height="5" rx="2.5" style="fill:var(--color-primary);opacity:.3"/>
      <rect x="186" y="134" width="242" height="122" rx="7" style="fill:#fff;stroke:var(--color-border);stroke-width:1.5"/>
      <path d="M198 238 L228 222 L258 230 L290 202 L322 212 L354 184 L386 192 L420 158" style="fill:none;stroke:var(--color-accent);stroke-width:4;stroke-linecap:round;stroke-linejoin:round"/>
      <circle cx="420" cy="158" r="5" style="fill:var(--color-accent)"/>
      <path d="M38 280H482L464 298Q462 302 456 302H64Q58 302 56 298Z" style="fill:var(--color-border)"/>
      <rect x="226" y="280" width="68" height="6" rx="3" style="fill:var(--color-primary);opacity:.18"/>
    </symbol>

    <!-- Laptop with tailored plan (Pricing) -->
    <symbol id="art-plan" viewBox="0 0 560 360">
      <circle cx="330" cy="170" r="165" style="fill:var(--color-soft)"/>
      <rect x="100" y="40" width="400" height="250" rx="14" style="fill:var(--color-primary-dark)"/>
      <rect x="112" y="52" width="376" height="226" rx="8" style="fill:#fff"/>
      <text x="135" y="92" style="fill:var(--color-primary);font:700 19px 'Segoe UI',Arial,sans-serif">Your Tailored Marketing Plan</text>
      <g style="fill:none;stroke:var(--color-primary);stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round">
        <circle cx="148" cy="132" r="11"/><path d="M143 132l4 4 7-8"/>
        <circle cx="148" cy="176" r="11"/><path d="M143 176l4 4 7-8"/>
        <circle cx="148" cy="220" r="11"/><path d="M143 220l4 4 7-8"/>
      </g>
      <text x="172" y="138" style="fill:var(--color-text);font:600 16px 'Segoe UI',Arial,sans-serif">Your product</text>
      <text x="172" y="182" style="fill:var(--color-text);font:600 16px 'Segoe UI',Arial,sans-serif">Your goals</text>
      <text x="172" y="226" style="fill:var(--color-text);font:600 16px 'Segoe UI',Arial,sans-serif">Your budget</text>
      <rect x="340" y="190" width="30" height="58" rx="3" style="fill:var(--color-soft)"/>
      <rect x="380" y="164" width="30" height="84" rx="3" style="fill:var(--color-accent);opacity:.55"/>
      <rect x="420" y="130" width="30" height="118" rx="3" style="fill:var(--color-accent)"/>
      <path d="M338 150 Q390 120 440 96" style="fill:none;stroke:var(--color-primary);stroke-width:3;stroke-linecap:round"/>
      <path d="M426 92l16 2-4 15" style="fill:none;stroke:var(--color-primary);stroke-width:3;stroke-linecap:round;stroke-linejoin:round"/>
      <path d="M70 290H530L510 312Q508 316 502 316H98Q92 316 90 312Z" style="fill:var(--color-border)"/>
      <rect x="260" y="290" width="80" height="7" rx="3.5" style="fill:var(--color-primary);opacity:.18"/>
    </symbol>

    <!-- Speech bubbles (FAQ) -->
    <symbol id="art-faq" viewBox="0 0 340 220">
      <ellipse cx="170" cy="200" rx="120" ry="12" style="fill:var(--color-soft)"/>
      <rect x="150" y="62" width="150" height="100" rx="22" style="fill:var(--color-soft)"/>
      <path d="M270 160l18 30-40-22z" style="fill:var(--color-soft)"/>
      <circle cx="198" cy="112" r="7" style="fill:var(--color-primary);opacity:.55"/>
      <circle cx="226" cy="112" r="7" style="fill:var(--color-primary);opacity:.55"/>
      <circle cx="254" cy="112" r="7" style="fill:var(--color-primary);opacity:.55"/>
      <rect x="40" y="24" width="150" height="120" rx="26" style="fill:var(--color-primary)"/>
      <path d="M70 140l-10 40 44-30z" style="fill:var(--color-primary)"/>
      <text x="115" y="116" text-anchor="middle" style="fill:#fff;font:700 78px Georgia,serif">?</text>
      <path d="M26 20l12 12M48 8l5 16M70 4l-2 16" style="stroke:var(--color-accent);stroke-width:5;stroke-linecap:round;fill:none"/>
    </symbol>

    <symbol id="i-home" viewBox="0 0 24 24"><path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/></symbol>
    <symbol id="i-calc" viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/></symbol>
    <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></symbol>
    <symbol id="i-ban" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/></symbol>
    <symbol id="i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/></symbol>
    <symbol id="i-box" viewBox="0 0 24 24"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/></symbol>
    <symbol id="i-calendar" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></symbol>
    <symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></symbol>

    <!-- Team around a laptop (Why Us) -->
    <symbol id="art-team" viewBox="0 0 520 340">
      <circle cx="260" cy="170" r="155" style="fill:var(--color-soft)"/>
      <circle cx="150" cy="118" r="30" style="fill:var(--color-primary)"/>
      <path d="M92 250c0-48 26-82 58-82s58 34 58 82z" style="fill:var(--color-primary)"/>
      <circle cx="370" cy="118" r="30" style="fill:var(--color-accent)"/>
      <path d="M312 250c0-48 26-82 58-82s58 34 58 82z" style="fill:var(--color-accent)"/>
      <circle cx="260" cy="92" r="34" style="fill:var(--color-primary-dark)"/>
      <path d="M194 236c0-54 30-92 66-92s66 38 66 92z" style="fill:var(--color-primary-dark)"/>
      <rect x="170" y="196" width="180" height="104" rx="10" style="fill:#fff;stroke:var(--color-border);stroke-width:3"/>
      <path d="M192 274l34-26 26 14 40-36 34 16" style="fill:none;stroke:var(--color-accent);stroke-width:5;stroke-linecap:round;stroke-linejoin:round"/>
      <path d="M130 300h260l-14 14H144z" style="fill:var(--color-border)"/>
      <path d="M96 60l12 12M120 44l4 16M444 60l-12 12M420 44l-4 16" style="stroke:var(--color-accent);stroke-width:5;stroke-linecap:round;fill:none"/>
    </symbol>

    <!-- Laptop with project list (Software development) -->
    <symbol id="art-it" viewBox="0 0 520 340">
      <circle cx="268" cy="156" r="150" style="fill:var(--color-soft)"/>
      <rect x="70" y="40" width="380" height="240" rx="14" style="fill:var(--color-primary-dark)"/>
      <rect x="82" y="52" width="356" height="216" rx="8" style="fill:#fff"/>
      <rect x="82" y="52" width="96" height="216" rx="8" style="fill:var(--color-primary)"/>
      <rect x="168" y="52" width="10" height="216" style="fill:var(--color-primary)"/>
      <rect x="96" y="74" width="62" height="9" rx="4" style="fill:#fff"/>
      <rect x="96" y="104" width="54" height="7" rx="3.5" style="fill:var(--color-accent)"/>
      <rect x="96" y="124" width="58" height="7" rx="3.5" style="fill:#fff;opacity:.35"/>
      <rect x="96" y="144" width="46" height="7" rx="3.5" style="fill:#fff;opacity:.35"/>
      <text x="196" y="82" style="fill:var(--color-primary);font:700 15px 'Segoe UI',Arial,sans-serif">Projects</text>
      <g style="fill:var(--color-soft)"><rect x="196" y="100" width="226" height="30" rx="6"/><rect x="196" y="140" width="226" height="30" rx="6"/><rect x="196" y="180" width="226" height="30" rx="6"/><rect x="196" y="220" width="226" height="30" rx="6"/></g>
      <g style="fill:var(--color-primary);opacity:.35"><rect x="208" y="111" width="100" height="8" rx="4"/><rect x="208" y="151" width="84" height="8" rx="4"/><rect x="208" y="191" width="110" height="8" rx="4"/><rect x="208" y="231" width="90" height="8" rx="4"/></g>
      <g style="fill:var(--color-accent)"><rect x="370" y="108" width="40" height="14" rx="7"/><rect x="370" y="188" width="40" height="14" rx="7"/></g>
      <g style="fill:var(--color-primary);opacity:.55"><rect x="370" y="148" width="40" height="14" rx="7"/><rect x="370" y="228" width="40" height="14" rx="7"/></g>
      <path d="M38 280H482L464 298Q462 302 456 302H64Q58 302 56 298Z" style="fill:var(--color-border)"/>
    </symbol>

    <!-- Tablet with product video + brochure (Creative) -->
    <symbol id="art-creative" viewBox="0 0 520 340">
      <circle cx="250" cy="170" r="150" style="fill:var(--color-soft)"/>
      <rect x="60" y="70" width="300" height="200" rx="16" style="fill:var(--color-primary-dark)"/>
      <rect x="74" y="84" width="272" height="172" rx="8" style="fill:var(--color-primary)"/>
      <path d="M74 220l70-56 50 34 60-48 92 70v36H74z" style="fill:var(--color-primary-dark);opacity:.6"/>
      <circle cx="210" cy="170" r="30" style="fill:#fff"/>
      <path d="M201 154v32l26-16z" style="fill:var(--color-primary)"/>
      <rect x="330" y="46" width="130" height="176" rx="10" style="fill:#fff;stroke:var(--color-border);stroke-width:3"/>
      <rect x="330" y="46" width="130" height="90" rx="10" style="fill:var(--color-primary)"/>
      <text x="344" y="80" style="fill:#fff;font:700 17px Georgia,serif">Software</text>
      <text x="344" y="102" style="fill:#fff;font:700 17px Georgia,serif">for real</text>
      <text x="344" y="124" style="fill:var(--color-accent);font:700 17px Georgia,serif">operations</text>
      <g style="fill:var(--color-border)"><rect x="344" y="152" width="96" height="8" rx="4"/><rect x="344" y="170" width="80" height="8" rx="4"/><rect x="344" y="188" width="88" height="8" rx="4"/></g>
      <path d="M470 40l14-10M476 62h16M462 24l4-14" style="stroke:var(--color-accent);stroke-width:5;stroke-linecap:round;fill:none"/>
    </symbol>

    <!-- Laptop with growth chart (Articles) -->
    <symbol id="art-growth" viewBox="0 0 520 340">
      <circle cx="268" cy="156" r="150" style="fill:var(--color-soft)"/>
      <rect x="70" y="40" width="380" height="240" rx="14" style="fill:var(--color-primary-dark)"/>
      <rect x="82" y="52" width="356" height="216" rx="8" style="fill:#fff"/>
      <g style="fill:var(--color-primary)"><rect x="130" y="206" width="36" height="40" rx="3"/><rect x="186" y="186" width="36" height="60" rx="3"/><rect x="242" y="164" width="36" height="82" rx="3"/><rect x="298" y="136" width="36" height="110" rx="3"/></g>
      <rect x="354" y="100" width="36" height="146" rx="3" style="fill:var(--color-accent)"/>
      <path d="M124 176Q240 150 380 76" style="fill:none;stroke:var(--color-accent);stroke-width:5;stroke-linecap:round"/>
      <path d="M362 70l22 4-8 21" style="fill:none;stroke:var(--color-accent);stroke-width:5;stroke-linecap:round;stroke-linejoin:round"/>
      <path d="M38 280H482L464 298Q462 302 456 302H64Q58 302 56 298Z" style="fill:var(--color-border)"/>
    </symbol>

    <!-- Signpost SEO / AEO / GEO -->
    <symbol id="art-signs" viewBox="0 0 520 340">
      <circle cx="260" cy="170" r="150" style="fill:var(--color-soft)"/>
      <rect x="250" y="40" width="20" height="270" rx="6" style="fill:var(--color-primary-dark)"/>
      <path d="M150 60h200l30 26-30 26H150z" style="fill:var(--color-accent)"/>
      <path d="M370 132H170l-30 26 30 26h200z" style="fill:var(--color-primary)"/>
      <path d="M150 204h200l30 26-30 26H150z" style="fill:var(--color-accent)"/>
      <text x="250" y="96" text-anchor="middle" style="fill:var(--color-primary-dark);font:700 30px Georgia,serif">SEO</text>
      <text x="270" y="168" text-anchor="middle" style="fill:#fff;font:700 30px Georgia,serif">AEO</text>
      <text x="250" y="240" text-anchor="middle" style="fill:var(--color-primary-dark);font:700 30px Georgia,serif">GEO</text>
      <ellipse cx="260" cy="312" rx="90" ry="10" style="fill:var(--color-border)"/>
    </symbol>

    <!-- Search ads vs professional network ads -->
    <symbol id="art-ads" viewBox="0 0 520 340">
      <circle cx="260" cy="170" r="150" style="fill:var(--color-soft)"/>
      <rect x="90" y="80" width="190" height="170" rx="22" style="fill:#fff;stroke:var(--color-border);stroke-width:3" transform="rotate(-6 185 165)"/>
      <circle cx="170" cy="150" r="34" style="fill:none;stroke:var(--color-primary);stroke-width:9"/>
      <path d="M195 175l30 30" style="stroke:var(--color-primary);stroke-width:11;stroke-linecap:round"/>
      <text x="150" y="232" style="fill:var(--color-primary);font:700 22px 'Segoe UI',Arial,sans-serif" transform="rotate(-6 185 165)">Search</text>
      <rect x="250" y="110" width="180" height="160" rx="22" style="fill:var(--color-primary)" transform="rotate(5 340 190)"/>
      <text x="340" y="210" text-anchor="middle" style="fill:#fff;font:700 64px Georgia,serif" transform="rotate(5 340 190)">in</text>
      <text x="340" y="250" text-anchor="middle" style="fill:var(--color-accent);font:700 18px 'Segoe UI',Arial,sans-serif" transform="rotate(5 340 190)">B2B ads</text>
    </symbol>
  </defs>
</svg>
`;

  var SKIP = `<a class="skip" href="#main">Skip to content</a>
`;

  var HEADER = `<!-- ===================== HEADER ===================== -->
<header class="siteheader">
  <div class="head-inner">
    <a href="index.html" class="brand" aria-label="Home"><svg class="brand-mark" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><use href="#logo-mark"/></svg><span class="brand-name" data-site="logo-name"></span></a>
    <button class="menu-toggle" id="menuToggle" aria-label="Open menu" aria-expanded="false" aria-controls="nav"><svg class="ic" aria-hidden="true"><use href="#i-menu"/></svg></button>
    <nav class="mainnav" id="nav" aria-label="Main navigation">
      <a href="index.html" data-nav="home">Home</a>
      <div class="navservice">
        <a href="services.html" data-page data-nav="services">Services</a>
        <button id="megaToggle" aria-label="Open services menu" aria-expanded="false" aria-controls="mega"><svg class="ic" aria-hidden="true"><use href="#i-chevron"/></svg></button>
        <div class="mega" id="mega">
          <h4>Explore our services</h4>
          <div class="mega-grid">
            <a href="services.html#social" data-page><strong>Social Media Marketing</strong><span>Reach the right people where they already spend time.</span></a>
            <a href="services.html#search" data-page><strong>SEO, AEO &amp; GEO</strong><span>Help people and AI tools discover your software.</span></a>
            <a href="services.html#google-ads" data-page><strong>Google Ads</strong><span>Capture demand from people already searching for solutions.</span></a>
            <a href="services.html#content" data-page><strong>Content &amp; Creative Production</strong><span>Explain your value with clear content and strong visuals.</span></a>
            <a href="services.html#youtube" data-page><strong>YouTube Marketing</strong><span>Show what your software does and build trust.</span></a>
            <a href="services.html#website" data-page><strong>Website &amp; Conversion Optimization</strong><span>Turn traffic into demos, trials and enquiries.</span></a>
            <a href="services.html#automation" data-page><strong>Marketing &amp; AI Automation</strong><span>Save time and keep follow-up moving.</span></a>
          </div>
          <div class="mega-foot">
            <a class="link" href="services.html" data-page>View All Services <svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg></a>
            <span class="btn-pair"><button class="btn btn-sm" data-open="consult">Book a Strategy Call</button></span>
          </div>
        </div>
      </div>
      <a href="why-us.html" data-page data-nav="why-us">Why Us</a>
      <a href="our-work.html" data-page data-nav="our-work">Our Work</a>
      <a href="pricing.html" data-page data-nav="pricing">Pricing</a>
      <a href="resources.html" data-page data-nav="resources">Resources</a>
      <div class="mobile-actions">
        <button class="btn" data-open="consult">Book a Free Strategy Call</button>
        <button class="btn btn-out" data-open="trial">Request Free Trial</button>
      </div>
    </nav>
    <div class="head-actions">
      <button class="btn btn-accent" data-open="consult">Book a Strategy Call <svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg></button>
    </div>
  </div>
</header>
`;

  var FOOTER = `<!-- ===================== FOOTER ===================== -->
<footer class="footer">
  <div class="wrap">
    <div class="audit">
      <div><h3><svg class="ic" aria-hidden="true"><use href="#i-search"/></svg>Free SEO audit</h3><p>See where your website could improve. Enter your address and we'll take a look.</p></div>
      <form id="auditForm" novalidate>
        <input type="text" id="auditUrl" placeholder="yourwebsite.com" aria-label="Your website address" inputmode="url" autocomplete="url">
        <button class="btn btn-light" type="submit">Check my site</button>
      </form>
      <p class="err" id="auditErr" role="alert" hidden></p>
    </div>
    <div class="footergrid">
      <div>
        <a href="index.html" class="brand"><svg class="brand-mark" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><use href="#logo-mark"/></svg><span class="brand-name" data-site="logo-name"></span></a>
        <p class="footer-about" data-site="description"></p>
        <div class="socials" id="socials"></div>
      </div>
      <div>
        <h4>Services</h4>
        <ul>
          <li><a href="services.html#social" data-page>Social Media Marketing</a></li>
          <li><a href="services.html#google-ads" data-page>Google Ads</a></li>
          <li><a href="services.html#youtube" data-page>YouTube Marketing</a></li>
          <li><a href="services.html#search" data-page>SEO, AEO &amp; GEO</a></li>
          <li><a href="services.html#content" data-page>Content &amp; Creative Production</a></li>
          <li><a href="services.html#website" data-page>Website &amp; Conversion Optimization</a></li>
          <li><a href="services.html#automation" data-page>Marketing &amp; AI Automation</a></li>
        </ul>
      </div>
      <div>
        <h4>Company</h4>
        <ul>
          <li><a href="why-us.html" data-page>Why Us</a></li>
          <li><a href="our-work.html" data-page>Our Work</a></li>
          <li><a href="pricing.html" data-page>Pricing</a></li>
          <li><a href="resources.html" data-page>Resources</a></li>
          <li><a href="contact.html" data-page>Contact</a></li>
        </ul>
      </div>
      <div>
        <h4>Get in touch</h4>
        <ul class="contact-lines" id="contactLines">
          <li><svg class="ic" aria-hidden="true"><use href="#i-whatsapp"/></svg><a href="#" data-whatsapp>Talk to our team on WhatsApp</a></li>
        </ul>
        <div class="foot-cta"><button class="btn btn-sm" data-open="consult">Book a free strategy call</button></div>
      </div>
    </div>
    <div class="footbottom">
      <nav aria-label="Legal"><a href="privacy.html" data-page>Privacy Policy</a><a href="terms.html" data-page>Terms</a></nav>
      <span>&copy; <span data-site="year"></span> <span data-site="name"></span>. All rights reserved.</span>
      <a href="#main" class="to-top">Back to top <svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg></a>
    </div>
  </div>
</footer>

<!-- ===================== FLOATING: AI ASSISTANT + WHATSAPP ===================== -->
<div class="floating">
  <button class="ai-btn" id="chatToggle" aria-expanded="false" aria-controls="chat"><svg class="ic" aria-hidden="true"><use href="#i-chat"/></svg>AI Growth Assistant</button>
  <button class="wa-btn" data-whatsapp aria-label="Chat on WhatsApp"><svg class="ic" aria-hidden="true"><use href="#i-whatsapp"/></svg></button>
</div>

<aside class="chat" id="chat" aria-label="AI Growth Assistant">
  <div class="chat-head">
    <svg class="ic" aria-hidden="true"><use href="#i-sparkle"/></svg>
    <div><strong>AI Growth Assistant</strong><small>Your marketing guide for software businesses</small></div>
    <button id="chatClose" aria-label="Close assistant"><svg class="ic" aria-hidden="true"><use href="#i-close"/></svg></button>
  </div>
  <div class="lang" role="group" aria-label="Language">
    <button class="on" data-lang="en">English</button><button data-lang="bn">বাংলা</button>
  </div>
  <div class="chat-log" id="chatLog" aria-live="polite"></div>
  <form class="chat-form" id="chatForm">
    <input id="chatInput" aria-label="Type your message" autocomplete="off">
    <button aria-label="Send"><svg class="ic" aria-hidden="true"><use href="#i-send"/></svg></button>
  </form>
</aside>

<dialog id="dlg" aria-labelledby="dlgTitle">
  <button class="dlg-close" id="dlgClose" aria-label="Close"><svg class="ic" aria-hidden="true"><use href="#i-close"/></svg></button>
  <div id="dlgBody"></div>
</dialog>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
`;

  // Top of the page: icons + header (runs while the page is loading, so there is no flash)
  document.body.insertAdjacentHTML('afterbegin', SPRITE + SKIP + HEADER);
  var current = document.body.getAttribute('data-nav');
  if (current) {
    var link = document.querySelector('.mainnav [data-nav="' + current + '"]');
    if (link) { link.classList.add('active'); link.setAttribute('aria-current', 'page'); }
  }

  // Bottom of the page: called by main.js once the page content is in place
  window.PDLayout = {
    end: function () {
      if (!document.querySelector('.footer')) document.body.insertAdjacentHTML('beforeend', FOOTER);
    }
  };
})();
