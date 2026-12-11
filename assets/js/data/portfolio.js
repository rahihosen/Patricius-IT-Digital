/* ============================================================
   PORTFOLIO - the work shown on the Home page ("Our work") and the
   Our Work page. Add REAL, approved work only. Nothing is invented.

   Each item:
   {
     title:    "Launch banner",                 // required
     category: "Banners",                       // e.g. Banners, Posters, Social posts, Videos, Case studies
     client:   "FactorKPI",                     // optional
     image:    "assets/img/work/banner-01.jpg", // picture (for a video, use it as the cover image)
     video:    "https://www.youtube.com/embed/XXXX",   // optional: YouTube/Vimeo EMBED link or .mp4 file. Plays on click.
     alt:      "Short description of the picture"       // optional, for screen readers
   }

   Leave the list empty and the website shows a friendly "new work is on its way" message instead.
   (Creatives from the FactorKPI campaigns are collected by the team, then added here.)
   ============================================================ */
window.PORTFOLIO = [
];

/* ============================================================
   FEATURED PROJECTS - the large block on Home and Our Work, and its detail page.
   Add another object to show another project (give it its own page, copied from factorkpi.html).
   Only real, approved material: leave a field "" or the list empty and that part is not shown.
   No sales or campaign results unless they are verified.

   media item: { title: "Launch poster", category: "Posters", image: "assets/img/work/poster-01.jpg",
                 video: "assets/video/promo.mp4" (optional; the image is its cover), alt: "..." }
   ============================================================ */
window.PROJECTS = [
  {
    id: "factorkpi",
    name: "FactorKPI",
    url: "factorkpi.html",
    intro: "Our own software product for workforce and KPI management.",
    objective: "",   // campaign objective, in plain words (pending content review)
    approach: "",    // creative approach (pending content review)
    media: []        // real banners, posters, social posts and videos
  }
];
