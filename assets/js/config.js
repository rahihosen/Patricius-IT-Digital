/* ============================================================
   SITE SETTINGS  -  change things HERE, once.
   Every place on the website that shows the company name,
   tagline, contact details, etc. reads from this file.
   ============================================================ */
window.SITE = {

  /* ---- Company ---- */
  name: "Patricius Digital",                       // shown in header, footer, chat, browser tab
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
  introVideoPreview: "",        // short muted loop that fades in behind the home page hero after 3 seconds. A .mp4 file, e.g. "assets/video/hero-preview.mp4"
  seoVideoUrl: "assets/video/demo.html?v=seo",              // "SEO, AEO & GEO - What's the Difference?" (60-90 seconds). Same formats as introVideoUrl. Used on Home and the SEO service

  /* ---- Forms ---- */
  forms: {
    endpoint: ""                // URL that receives the form (JSON POST). Empty = preview mode, nothing is sent.
  },

  /* ---- Free SEO audit (footer box + "Check my site" buttons) ----
     endpoint: your backend. It receives { url } (POST, JSON) and returns the report JSON described in README.txt.
               Keep the Google PageSpeed key on that backend.
     psiKey:   OPTIONAL. A Google PageSpeed Insights API key restricted to this website's address. Lets the browser run the
               Lighthouse checks directly when there is no backend. Leave both empty = the tool asks for the visitor's details instead. */
  audit: {
    endpoint: "",
    psiKey: ""
  },

  /* ---- Pages ----
     Pages that exist. Links to any page not listed here show a
     "coming soon" message instead of a broken page.
     Add each page name here as we build it. */
  pagesBuilt: ["index.html", "services.html", "why-us.html", "our-work.html", "pricing.html",
               "resources.html", "contact.html", "privacy.html", "terms.html"],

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
  teamPhoto: "",                // e.g. "assets/img/team.jpg" (landscape, about 4:3)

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
