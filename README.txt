PATRICIOUS DIGITAL - Website
============================
Open index.html in any browser. No installation needed.
Live preview: https://rahihosen.github.io/Patricius-IT-Digital/

PAGES
  index.html       Home (landing page)
  services.html    Services - 7 services, 85 detailed services with prices
  pricing.html     Pricing - monthly plans + "Build your growth plan" form
  why-us.html      Why Us - story, foundation, approach, founder message
  our-work.html    Our Work - work cards with filters
  resources.html   Resources - 3 articles + SEO ROI calculator + Ad budget planner
  contact.html     Contact - consultation / free trial form (contact.html#trial opens the trial tab)
  privacy.html     Privacy Policy (draft template)
  terms.html       Terms & Conditions (draft template)

CHANGE THE COMPANY NAME (or tagline, contacts, social links, founder)
  Edit ONE file:  assets/js/config.js
  The name updates everywhere: header, footer, chat, browser tab, copyright.

CHANGE THE COLOUR PALETTE (all pages)
  Edit ONE line in assets/css/palette.css:
    @import url("palettes/option-4-charcoal-orange.css");
  Change the file name to another palette:
    option-1-midnight-blue-amber.css
    option-2-deep-teal-coral.css
    option-3-indigo-mint.css
    option-4-charcoal-orange.css   (current)
    option-5-royal-blue-sky.css
  To make a new palette, copy any palette file and change the 7 colour values.

CHANGE SERVICES OR PRICES
  Edit assets/js/data/catalog.js (service names, BDT/USD prices, scope, monthly plans).
  Services and Pricing pages update automatically.

CHANGE THE HEADER, MENU OR FOOTER
  Edit assets/js/layout.js once - every page uses it.

FOLDER
  *.html                      the pages
  assets/css/palette.css      which colour palette is used (one line)
  assets/css/styles.css       layout and components (no brand colours inside)
  assets/css/palettes/        the 5 colour palettes
  assets/js/config.js         company settings
  assets/js/layout.js         shared header, footer, icons, assistant, pop-up
  assets/js/main.js           menu, chat, forms, pop-ups, currency switch
  assets/js/data/catalog.js   services + prices + monthly plans
  assets/js/pages/            page scripts (services, pricing, resources)

NOTES
  - Content follows the client Final PDF + With_Free_Trial HTML.
    Plan names follow the Final PDF (Starter / Growth / Scale).
  - Free Trial = initial SEO and AI visibility audit, eligibility confirmed by the team, no free ad spend.
  - Prices are proposed starting fees from the client prototype. Confirm before launch.
  - Founder name (Why Us) comes from the client PDF. Confirm before launch.
  - Privacy Policy and Terms are layouts with placeholders, NOT legal text.
  - Forms, the AI assistant and the SEO audit are in PREVIEW mode:
    nothing is sent anywhere until a form endpoint is set in config.js.
  - All images are placeholder illustrations. Replace with approved assets.
  - Articles open in a reading pop-up on the Resources page.
