/* ============================================================
   SITE SETTINGS  -  change things HERE, once.
   Every place on the website that shows the company name,
   tagline, contact details, etc. reads from this file.
   ============================================================ */
window.SITE = {

  /* ---- Company ---- */
  name: "Digivex",                                 // shown in header, footer, chat, browser tab
  logoAccent: "vex",                               // end of the name shown in the accent colour in the logo ("" = plain, or the last word of a two-word name)
  tagline: "Digital marketing agency for SaaS & B2B",      // small label above the hero headline
  description: "Smart marketing for SaaS and B2B brands: SEO, Google Ads, social media, AI search and creative content that turn interest into customers.",

  /* ---- Contact (leave empty until the client approves real details) ---- */
  email: "",                    // e.g. "hello@yourdomain.com"
  phone: "",                    // e.g. "+880 1XXXXXXXXX"
  address: "",                  // office address shown in the footer, e.g. "House 12, Road 5, Dhaka"
  hours: "",                    // e.g. "Sun-Thu, 10am-7pm"
  whatsappNumber: "",           // digits only with country code, e.g. "8801XXXXXXXXX"
  whatsappMessage: "Hi, I'd like to talk about marketing for my business.",

  /* ---- Social links (leave "" to hide an icon) ---- */
  socials: {
    Facebook: "",
    Instagram: "",
    LinkedIn: "",
    YouTube: ""
  },

  /* ---- Media ----
     The introduction video is assets/video/intro.html (72-second motion graphic with captions); the SEO video is still a demo placeholder (assets/video/demo.html). Replace each with the real video link / .mp4, or empty "" to remove. */
  introVideoUrl: "assets/video/intro.html",            // FULL intro video (plays with sound in a pop-up). YouTube/Vimeo EMBED link or a .mp4 file, e.g. "https://www.youtube.com/embed/XXXX"
  introVideoPreview: "assets/video/hero.mp4",           // muted, looping background behind the home page hero (.mp4). Stock footage for now: swap in your own when it is ready
  introVideoPoster: "assets/video/hero.jpg",            // still picture shown while the video loads, and instead of it when the visitor has animations turned off
  seoVideoUrl: "assets/video/demo.html?v=seo",              // "SEO, AEO & GEO - What's the Difference?" (60-90 seconds). Same formats as introVideoUrl. Used on Home and the SEO service

  /* ---- Forms ---- */
  forms: {
    endpoint: ""                // URL that receives the form (JSON POST). Empty = preview mode, nothing is sent.
  },

  /* ---- Free SEO audit ----
     A manual request: the visitor leaves an email or WhatsApp number and a website / Facebook page link.
     It is sent to forms.endpoint above as { type: "audit-request", contact, contactType, link, page }.
     The team reviews the link by hand. Until forms.endpoint is set the form says it could not send. */

  /* ---- Pages ----
     Pages that exist. Links to any page not listed here show a
     "coming soon" message instead of a broken page.
     Add each page name here as we build it. */
  pagesBuilt: ["index.html", "services.html", "social-media-marketing.html", "google-ads.html", "youtube-marketing.html",
               "seo-aeo-geo.html", "content-creative-production.html", "website-conversion-optimization.html",
               "marketing-ai-automation.html", "factorkpi.html", "why-us.html", "our-work.html", "pricing.html",
               "resources.html", "contact.html", "work-aarontech.html", "work-humn-social.html", "insight-b2b-buyers.html", "insight-e-invoicing-malaysia.html", "insight-education.html", "insight-international.html", "insight-kpis.html", "insight-travel-bookings.html", "insights.html", "work-limkokwing.html", "work-matrade.html", "work-power-it.html", "work-siom-marble.html", "work-skill-quotient.html", "work-studyleap.html", "work-technology-partnerships.html", "work-tek-asia.html", "work-transline-cargo.html", "work-travelion.html", "privacy.html", "terms.html"],

  /* ---- Prices ---- */
  defaultCurrency: "BDT",       // "BDT" or "USD" - visitors can switch on the Services / Pricing pages

  /* ---- Founder message (Why Us page) ----
     The section stays HIDDEN until BOTH name and quote are filled in. Use the owner's own words and a real, professional photo.
     (The guideline names Mr. Himel as the owner - confirm the exact name, title and wording with him before adding.) */
  founder: {
    name: "",                   // e.g. "Full Name"
    title: "",                  // e.g. "Founder"
    quote: "",                  // the owner's own quote, in their words
    photo: "",                  // e.g. "assets/img/founder.jpg" (square, professional photo)
    signature: ""               // optional, e.g. "assets/img/signature.png" (transparent)
  },

  /* ---- Team photo (Why Us page, top right) - empty shows the "our journey" card instead ---- */
  teamPhoto: "assets/img/team.jpg", // landscape team photo (about 4:3)

  /* ---- Home page "Be seen. Be found. Be chosen." cards: pick any four service ids ----
     social, google-ads, youtube, search, content, website, automation.
     A design selection, not a ranking of customer demand. */
  featuredServices: ["search", "social", "google-ads", "content"],

  /* ---- Home page testimonials - the section stays hidden while this list is empty.
     Only real, approved quotes from real clients. Example:
     { quote: "…", name: "Full Name", role: "Head of Marketing", company: "Company", photo: "assets/img/clients/name.jpg" } */
  testimonials: [],

  /* ---- Contact page extras - each is hidden while empty ---- */
  replyTime: "",                // e.g. "We reply within 1 business day" - only if the client can promise it
  bookingUrl: "",               // e.g. a Calendly link - shows a "Book a call" button

  /* ---- "Colours" button (bottom-left) to preview the 7 palettes ----
     For choosing a palette only. Set false before launch.
     The real palette is the one line in assets/css/palette.css. */
  paletteSwitcher: true,

  /* ---- Pop-up (customer acquisition) ---- */
  popup: {
    enabled: true,              // false hides it
    delaySeconds: 30,           // shows after this many seconds ...
    scrollPercent: 50           // ... or after scrolling this far down the page, whichever comes first (once per visit)
  }
};
