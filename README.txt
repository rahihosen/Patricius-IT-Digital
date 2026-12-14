PATRICIUS DIGITAL - Website
============================
Open index.html in any browser. No installation needed.
Live preview: https://rahihosen.github.io/Patricius-IT-Digital/

PAGES
  index.html       Home (landing page)
  services.html    Services - 7 services, 85 detailed services with prices
  pricing.html     Pricing - monthly plans + "Build your growth plan" form
  why-us.html      Why Us - story, foundation, approach, founder message
  (founder quote band: assets/css/founderquote.css + assets/js/founderquote.js, used on Why Us and Our Work)
  our-work.html    Our Work - featured stories, country filter, insights, founder note
  work-<name>.html 11 client story pages + work-technology-partnerships.html (made from the client's Our Work preview)
  insights.html    Insights list; insight-<name>.html are the 6 articles
                   All Our Work pages share assets/css/ourwork.css (scoped under .ow) and assets/js/ourwork.js.
                   Wording = Our_Work_Final_Content.docx (approved 14 Dec 2026). Featured: StudyLeap, AaronTech, Travelion.
                   E-invoicing article (insight-e-invoicing-malaysia.html): re-check LHDN dates and thresholds once or twice a year.
                   Logos are in assets/img/work/. Confirm the clients agree to their logo, name and quote before launch.
  resources.html   Resources - 3 articles + SEO ROI calculator + Ad budget planner
  contact.html     Contact - consultation / free trial form (contact.html#trial opens the trial tab)
  privacy.html     Privacy Policy (draft template)
  terms.html       Terms & Conditions (draft template)

CHANGE THE COMPANY NAME (or tagline, contacts, social links, founder)
  Edit ONE file:  assets/js/config.js
  The name updates everywhere: header, footer, chat, browser tab, copyright.

CHANGE THE COLOUR PALETTE (all pages)
  Edit ONE line in assets/css/palette.css:
    @import url("palettes/option-8-growth-studio.css");
  Change the file name to another palette:
    option-1-midnight-blue-amber.css
    option-2-deep-teal-coral.css
    option-3-indigo-mint.css
    option-4-charcoal-orange.css
    option-5-royal-blue-sky.css
    option-6-petronas-emerald-purple.css     colours from petronas.com
    option-7-factorkpi-espresso-orange.css   colours from factorkpi.com
    option-8-growth-studio.css     (current) navy, electric blue, violet, teal
  To make a new palette, copy any palette file and change the colour values.
  Option 8 adds --color-accent-2 / --color-accent-3 (growth-stage colours); other
  palettes fall back to the main accent.

  TRY PALETTES LIVE: the "Colours" button at the bottom-left of every page lists
  all 8 palettes. Clicking one recolours the whole site in that browser only (it is
  remembered while you browse). It does not change the real palette - when you have
  chosen, put that file name in assets/css/palette.css.
  Before launch, hide the button: paletteSwitcher: false in assets/js/config.js.
  A new palette file also needs a line in the PALETTES list at the top of layout.js.

LOGO
  The logo is a symbol only (no text): a folded arrow pointing up and forward.
  On the website it is drawn in assets/js/layout.js (symbol "logo-mark") and uses the
  palette colours, so it changes with the palette. The company name shown next to it
  in the header comes from config.js.
  Files to use elsewhere (charcoal & orange colours):
    assets/img/logo-mark.svg         logo for light backgrounds
    assets/img/logo-mark-white.svg   logo for dark backgrounds
    assets/img/favicon.svg           logo on a dark tile: browser tab icon, social
                                     profile picture, app icon

HOME PAGE GROWTH STAGES
  The three stages (Just launched / Growing / Established) are written in index.html
  (section "03 GROWTH STAGES"). Each stage names a plan (data-stage-plan="Starter")
  whose price and items come from catalog.js. Each plan's bestFor and reporting
  fields are shown on the home page and the Pricing page.
  Dashboards and mockups on the home page are labelled illustrations, not client data.

CHANGE SERVICES OR PRICES
  Edit assets/js/data/catalog.js (service names, BDT/USD prices, scope, monthly plans).
  Services, Pricing and the home page update automatically.
  Also in catalog.js:
    planCompare   rows of the "Compare all features" table on the Pricing page
    recommended   services shown with a "Recommended" label on the Services page

PHOTOS AND CONTACT EXTRAS (assets/js/config.js - each one is hidden while empty)
  founder.name/title/quote/photo/signature  Why Us founder message. The whole section stays HIDDEN
                      until BOTH name and quote are filled in (use the owner's own words + real photo)
  teamPhoto           team photo at the top of Why Us (the "our journey" card until set)
  address, hours      shown in the footer and on the Contact page
  testimonials        real client quotes for the home page (section hidden while empty)
  replyTime           e.g. "We reply within 1 business day" on the Contact page
  bookingUrl          a booking link (e.g. Calendly): "Book a call" on the Contact page
  Project screenshots (Our Work): put an <img> inside the card's .art box instead of the drawing.
  The "Case Studies" filter appears by itself once a card has data-type="case-studies".

WEBSITE IMPROVEMENT GUIDELINE (v3) - THINGS YOU SUPPLY (assets/js/config.js, assets/js/data/portfolio.js)
  introVideoUrl       homepage intro video (YouTube/Vimeo embed URL or .mp4). Opens from the hero video card.
  introVideoPreview   short silent .mp4 that loops as the home hero background. Now assets/video/hero.mp4:
                      stock clip "Office meeting" (no. 261) from mixkit.co, Mixkit Stock Video Free License
                      (free for commercial use, no credit needed).
  introVideoPoster    still picture for the same background (assets/video/hero.jpg)
  seoVideoUrl         "SEO, AEO and GEO" explainer video (Search & AI section + Services > SEO)
  teamPhoto           real team photo: appears blurred behind the "Our work" section on the home page
  assets/js/data/portfolio.js
                      the creative work gallery (home page + Our Work). Add items like
                      { title, category, client, image, video, alt }. Videos play in a pop-up.
                      Nothing is invented: while the list is empty a friendly "coming soon" panel shows.
  popup               { enabled, delaySeconds, scrollPercent } - the consultation pop-up
                      (opens once per visit after 30 seconds or 50% scroll).
  Results/ROI figures, client names, testimonials and achievements are NEVER pre-filled - add only
  verified ones.

CHANGE THE HEADER, MENU OR FOOTER
  Edit assets/js/layout.js once - every page uses it.

FOLDER
  *.html                      the pages
  assets/css/palette.css      which colour palette is used (one line)
  assets/css/styles.css       layout and components (no brand colours inside)
  assets/css/studio.css       "Growth Studio" design layer: font, buttons, home page sections
  assets/css/guideline.css    guideline v3 layer: home sections, pop-up, service backgrounds
  assets/js/guideline.js      hero video, gallery, 90-day scroll section, pop-up, SEO audit request
  assets/css/palettes/        the colour palettes
  assets/js/config.js         company settings
  assets/js/layout.js         shared header, footer, icons, assistant, pop-up
  assets/js/main.js           menu, chat, forms, pop-ups, currency switch
  assets/js/data/catalog.js   services + prices + monthly plans
  assets/js/pages/            page scripts (home, services, pricing, resources)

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

INTRODUCTION VIDEO (assets/video/intro.html)
  A 75-second motion-graphic intro with on-screen captions (no voice-over): brand, the challenge,
  who we help, what we do, search + AI, the 90-day process, reporting, call to action.
  It plays in the pop-up from the home page hero ("Watch our story"). Play/pause, seek bar, replay and Space key work.
  Edit the wording in the scenes and the CAPTIONS list at the bottom of the file.
  To preview a moment: intro.html?t=40&pause=1   (seconds)
  When you have a recorded video, put its link in introVideoUrl (config.js) and this page is no longer used.
  The "Illustration only" report scene is not client data; do not replace it with figures unless verified.

PHASE 2 (Founder feedback and responsive refinement)
  Service pages       social-media-marketing.html, google-ads.html, youtube-marketing.html, seo-aeo-geo.html,
                      content-creative-production.html, website-conversion-optimization.html,
                      marketing-ai-automation.html. services.html is the overview. Prices and scope stay in catalog.js.
                      Direct link to one service: google-ads.html#<service-name>.
  featuredServices    config.js: which four services appear on the home page.
  PROJECTS            assets/js/data/portfolio.js: featured projects (FactorKPI). Add real media, objective and approach there.
  Free SEO audit      Now a manual request with two fields. It replaces the automated scan and report.
                      Set forms.endpoint to your lead inbox, or the request cannot be sent.
  assets/css/phase2.css, assets/js/phase2.js   header, hero panel, dropdowns, mobile menu/accordions, Back to Top.

WHY US AND OUR WORK PAGES
- Wording follows the client document "Why Us page full website wording".
- assets/js/data/experience.js: pictures, logos and partner quotes. showPlaceholders: true draws a labelled box
  wherever real material is still missing, and shows made-up sample logos and quote authors (assets/img/sample/).
  SET IT TO false BEFORE LAUNCH to hide the empty boxes and samples.
- FactorKPI banners and video stills: PROJECTS media in assets/js/data/portfolio.js.
- Founder message and team photo: founder / teamPhoto in assets/js/config.js.
- Still to confirm: our role on E-Invoicing, QMS and Travelion; country lines other than Malaysia; permission for logos; testimonials.
