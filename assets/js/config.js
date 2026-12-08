/* ============================================================
   SITE SETTINGS  -  change things HERE, once.
   Every place on the website that shows the company name,
   tagline, contact details, etc. reads from this file.
   ============================================================ */
window.SITE = {

  /* ---- Company ---- */
  name: "Patricius Digital",                       // shown in header, footer, chat, browser tab
  tagline: "AI-powered SaaS marketing agency",      // small label above the hero headline
  description: "Marketing for software businesses that want to grow with SEO, content, ads and AI.",

  /* ---- Contact (leave empty until the client approves real details) ---- */
  email: "",                    // e.g. "hello@yourdomain.com"
  phone: "",                    // e.g. "+880 1XXXXXXXXX"
  address: "",                  // office address shown in the footer, e.g. "House 12, Road 5, Dhaka"
  hours: "",                    // e.g. "Sun-Thu, 10am-7pm"
  whatsappNumber: "",           // digits only with country code, e.g. "8801XXXXXXXXX"
  whatsappMessage: "Hi, I'd like to talk about marketing for my software business.",

  /* ---- Social links (leave "" to hide an icon) ---- */
  socials: {
    Facebook: "",
    Instagram: "",
    LinkedIn: "",
    YouTube: ""
  },

  /* ---- Media ---- */
  introVideoUrl: "",            // YouTube/Vimeo EMBED link, e.g. "https://www.youtube.com/embed/XXXX"

  /* ---- Forms ---- */
  forms: {
    endpoint: ""                // URL that receives the form (JSON POST). Empty = preview mode, nothing is sent.
  },

  /* ---- Pages ----
     Pages that exist. Links to any page not listed here show a
     "coming soon" message instead of a broken page.
     Add each page name here as we build it. */
  pagesBuilt: ["index.html", "services.html", "why-us.html", "our-work.html", "pricing.html",
               "resources.html", "contact.html", "privacy.html", "terms.html"],

  /* ---- Prices ---- */
  defaultCurrency: "BDT",       // "BDT" or "USD" - visitors can switch on the Services / Pricing pages

  /* ---- Founder (Why Us page) - leave name "" to hide the name line ---- */
  founder: {
    name: "Ayman Rahman",       // from the client's design file - confirm before launch
    title: "Founder",
    photo: "",                  // optional, e.g. "assets/img/founder.jpg" (square). Empty = initials. Home page FAQ card + Why Us
    signature: ""               // optional, e.g. "assets/img/signature.png" (transparent). Empty = the name is shown. Why Us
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
    enabled: false,             // set true to show it
    delaySeconds: 30
  }
};
