/* ============================================================
   WHY US page - pictures, logos and quotes.
   showPlaceholders: true  = a labelled box marks every place where real material goes
                             (for reviewing the layout with the client).
                     false = empty places are hidden. SET TO false BEFORE LAUNCH.
   Add REAL, approved material only. Put a file path in "image" and the box becomes the picture.
   ============================================================ */
window.EXPERIENCE = {

  showPlaceholders: true,

  visuals: {
    /* the three pictures in the panel next to the headline, per tab */
    hero: {
      mfg: [{ label: 'FactorKPI website screenshot', image: '' }, { label: 'Real banner: Ask Your KPIs', image: '' }, { label: 'Video still', image: '' }],
      fin: [{ label: 'E-Invoicing screenshot', image: '' }, { label: 'Product screen', image: '' }, { label: 'Detail', image: '' }],
      qms: [{ label: 'Quality system screenshot', image: '' }, { label: 'Product screen', image: '' }, { label: 'Detail', image: '' }],
      trv: [{ label: 'Travelion screenshot', image: '' }, { label: 'Product screen', image: '' }, { label: 'Detail', image: '' }]
    },
    /* project tabs: the first picture is wide, up to four small ones sit under it */
    factorkpi: [
      { label: 'FactorKPI website screenshot', note: '(real, product context)', image: '' },
      { label: 'Banner: Ask Your KPIs', image: '' },
      { label: 'Banner: WhatsApp KPIs', image: '' },
      { label: 'Banner: Every Shift', image: '' },
      { label: 'Video still (static)', image: '' }
    ],
    einvoicing: [{ label: 'E-Invoicing product screenshot', note: '(genuine, once approved)', image: '' }],
    qms: [{ label: 'Quality Management System screenshot', note: '(genuine, once approved)', image: '' }],
    travelion: [{ label: 'Travelion screenshot', note: '(genuine, once approved)', image: '' }],
    /* two pictures under the team photo */
    moments: [{ label: 'Real working moment', image: '' }, { label: 'Real working moment', image: '' }]
  },

  /* Company logos (only with permission): { name: "Company", image: "assets/img/clients/company.svg", url: "" }
     "url" is optional: add it when that story is ready. logoSlots = empty boxes shown until then,
     and the total in the last cell. */
  logos: [],
  logoSlots: 19,

  /* Made-up logos to preview the layout. They show only while showPlaceholders is true and "logos" is empty. */
  sampleLogos: ['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon', 'Zeta', 'Eta', 'Theta', 'Iota', 'Kappa', 'Lambda', 'Mu', 'Nu', 'Xi', 'Omicron', 'Pi', 'Rho', 'Sigma', 'Tau']
    .map(function (n, i) { return { name: 'Sample ' + n, image: 'assets/img/sample/logo-' + (i < 9 ? '0' : '') + (i + 1) + '.svg' }; }),

  /* Made-up name, role and logo to preview the quote cards, one per card in order.
     They show only while showPlaceholders is true and that quote is not filled in. */
  sampleAuthors: [1, 2, 3].map(function (n) { return { name: 'Sample Name', role: 'Sample Role', logo: 'assets/img/sample/partner-' + n + '.svg' }; }),

  /* Partner quotes, word for word and confirmed by them. No email addresses.
     Fill quote, name and role; until then the card is an empty box (or hidden). */
  quotes: [
    { type: 'Technology partner', company: 'Skill Quotient', quote: '', name: '', role: '', logo: '' },
    { type: 'Technology partner', company: 'AaroRn Technologies', quote: '', name: '', role: '', logo: '' },
    { type: 'Project partner', company: 'Travelion', quote: '', name: '', role: '', logo: '' }
  ]
};
