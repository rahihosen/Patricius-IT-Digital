/* ============================================================
   SERVICE CATALOG + MONTHLY PLANS
   Prices for the Services and Pricing pages live HERE.
   bdt / usd = proposed starting fee (null = custom quote).
   unit = month | setup | project | design | video | image | article | page | custom | pending/free
          ("from/..." shows "From" before the price).
   ============================================================ */
window.CATALOG = {
  categories: [
  {
    "id": "social",
    "name": "Social Media Marketing",
    "icon": "megaphone",
    "short": "Reach and engage the right buyers for your software.",
    "desc": "Reach the right buyers and turn interest into inquiries.",
    "groups": [
      {
        "name": "Facebook & Instagram Ads",
        "desc": "Build awareness, engage your audience, get messages, drive traffic and generate leads, demos or trials.",
        "items": [
          {
            "name": "Brand awareness",
            "bdt": 3900,
            "usd": 89,
            "unit": "month",
            "desc": "Show the brand to new potential buyers.",
            "includes": [
              "1 campaign",
              "audience research",
              "2 static creatives",
              "ad copy",
              "monitoring",
              "report"
            ],
            "example": "A new HR software brand reaches HR managers.",
            "measure": "Reach, impressions, frequency",
            "excludes": "Ad spend; video; landing page"
          },
          {
            "name": "Engagement",
            "bdt": 3900,
            "usd": 89,
            "unit": "month",
            "desc": "Encourage reactions and interactions.",
            "includes": [
              "1 campaign",
              "2 static creatives",
              "copy",
              "monitoring",
              "report"
            ],
            "example": "A POS provider promotes a new feature post.",
            "measure": "Engagement, cost per engagement",
            "excludes": "Ad spend; video"
          },
          {
            "name": "Website traffic",
            "bdt": 4900,
            "usd": 99,
            "unit": "month",
            "desc": "Bring relevant visitors to a website.",
            "includes": [
              "1 campaign",
              "2 creatives",
              "targeting",
              "optimization",
              "report"
            ],
            "example": "Send retailers to a POS product page.",
            "measure": "Clicks, click-through rate, cost per click",
            "excludes": "Ad spend; landing page"
          },
          {
            "name": "Messages & inquiries",
            "bdt": 4900,
            "usd": 99,
            "unit": "month",
            "desc": "Encourage buyers to contact the business.",
            "includes": [
              "1 campaign",
              "2 creatives",
              "message destination",
              "monitoring",
              "report"
            ],
            "example": "A QMS company receives Messenger inquiries.",
            "measure": "Conversations, cost per conversation",
            "excludes": "Ad spend; sales replies and custom automation"
          },
          {
            "name": "Lead generation",
            "bdt": 5900,
            "usd": 119,
            "unit": "month",
            "desc": "Collect contact details from interested buyers.",
            "includes": [
              "1 campaign",
              "audience research",
              "lead form or existing landing page",
              "2 static creatives",
              "copy",
              "optimization",
              "report"
            ],
            "example": "An HRMS provider collects demo inquiries.",
            "measure": "Leads, cost per lead, lead quality if CRM data exists",
            "excludes": "Ad spend; video; landing page build; CRM; sales follow-up"
          },
          {
            "name": "Demo & signup",
            "bdt": 6900,
            "usd": 149,
            "unit": "month",
            "desc": "Encourage demo requests or registrations.",
            "includes": [
              "1 campaign",
              "2 creatives",
              "conversion goal",
              "monitoring",
              "report"
            ],
            "example": "A SaaS company promotes its demo booking page.",
            "measure": "Demo requests, signups, cost per action",
            "excludes": "Ad spend; tracking implementation; landing page"
          },
          {
            "name": "Remarketing",
            "bdt": 5900,
            "usd": 119,
            "unit": "month",
            "desc": "Reach people who already visited or engaged.",
            "includes": [
              "1 campaign",
              "eligible audience setup",
              "2 creatives",
              "optimization",
              "report"
            ],
            "example": "Remind website visitors about a software demo.",
            "measure": "Conversions, cost per conversion",
            "excludes": "Ad spend; tracking setup; audience eligibility"
          },
          {
            "name": "App promotion",
            "bdt": 6900,
            "usd": 149,
            "unit": "month",
            "desc": "Promote a mobile application.",
            "includes": [
              "1 campaign",
              "app event review",
              "2 creatives",
              "monitoring",
              "report"
            ],
            "example": "A retail app seeks new installs.",
            "measure": "Installs, cost per install",
            "excludes": "Ad spend; SDK integration; app development"
          },
          {
            "name": "Complete Meta Ads management",
            "bdt": 9900,
            "usd": 179,
            "unit": "month",
            "desc": "Manage several Meta campaigns together.",
            "includes": [
              "Up to 3 active campaigns",
              "up to 6 static creatives",
              "optimization",
              "monthly report"
            ],
            "example": "Run awareness, lead and remarketing campaigns together.",
            "measure": "Campaign-specific results and costs",
            "excludes": "Ad spend; video; landing page; CRM"
          }
        ]
      },
      {
        "name": "LinkedIn",
        "desc": "Reach software decision-makers with organic content, founder branding, video and account-based targeting.",
        "items": [
          {
            "name": "LinkedIn organic management",
            "bdt": 8900,
            "usd": 199,
            "unit": "month",
            "desc": "Build a professional company presence.",
            "includes": [
              "8 professional posts",
              "content plan",
              "captions",
              "publishing",
              "report"
            ],
            "example": "A QMS company shares industry insights.",
            "measure": "Reach, engagement, inquiries",
            "excludes": "Ads; video production; sales outreach"
          },
          {
            "name": "LinkedIn advertising",
            "bdt": 9900,
            "usd": 249,
            "unit": "month",
            "desc": "Reach business decision-makers with paid ads.",
            "includes": [
              "1 campaign",
              "company/job targeting",
              "copy",
              "2 static creatives",
              "optimization",
              "report"
            ],
            "example": "Target HR directors for an HRMS demo.",
            "measure": "Leads, clicks, cost per lead",
            "excludes": "Ad spend; landing page; CRM"
          },
          {
            "name": "Founder branding",
            "bdt": 7900,
            "usd": 179,
            "unit": "month",
            "desc": "Build trust through a founder's personal profile.",
            "includes": [
              "8 text-led posts",
              "topic research",
              "content calendar",
              "approval",
              "report"
            ],
            "example": "A software founder shares lessons from building a product.",
            "measure": "Profile reach, engagement, inquiries",
            "excludes": "Ads; impersonation; automated outreach"
          }
        ]
      },
      {
        "name": "Organic management",
        "desc": "Keep your social presence active with a content calendar, posts, Reels, captions, scheduling and community responses.",
        "items": [
          {
            "name": "Social media management",
            "bdt": 6900,
            "usd": 199,
            "unit": "month",
            "desc": "Keep one social page active and professional.",
            "includes": [
              "1 platform",
              "8 original static posts",
              "2 short edits from supplied footage",
              "captions",
              "calendar",
              "scheduling",
              "basic native replies setup",
              "monthly report"
            ],
            "example": "A POS company posts features and customer tips regularly.",
            "measure": "Reach, engagement, audience growth",
            "excludes": "Ad spend; filming; full-time inbox handling; complex animation"
          },
          {
            "name": "Additional platform management",
            "bdt": 4900,
            "usd": 149,
            "unit": "month",
            "desc": "Reuse existing content on a second platform.",
            "includes": [
              "Adapt existing 8 posts and 2 videos",
              "captions",
              "schedule",
              "platform report"
            ],
            "example": "Adapt Facebook posts for Instagram.",
            "measure": "Reach and engagement by platform",
            "excludes": "New original content; ads"
          }
        ]
      }
    ]
  },
  {
    "id": "google-ads",
    "name": "Google Ads",
    "icon": "cursor",
    "short": "Capture high-intent buyers when they're searching.",
    "desc": "Be visible when buyers are actively looking for solutions.",
    "groups": [
      {
        "name": "Campaign management",
        "desc": "",
        "items": [
          {
            "name": "Google Search Ads",
            "bdt": 7900,
            "usd": 149,
            "unit": "month",
            "desc": "Show ads when people search for relevant products.",
            "includes": [
              "1 campaign",
              "keyword and negative keyword research",
              "copy",
              "bidding",
              "tracking check",
              "optimization",
              "report"
            ],
            "example": "Show an ERP ad when someone searches for ERP software.",
            "measure": "Clicks, conversions, cost per conversion",
            "excludes": "Ad spend; new tracking setup; landing page"
          },
          {
            "name": "Google Display Ads",
            "bdt": 5900,
            "usd": 119,
            "unit": "month",
            "desc": "Show visual ads on eligible sites and apps.",
            "includes": [
              "1 campaign",
              "2 static assets",
              "audience setup",
              "optimization",
              "report"
            ],
            "example": "Show a QMS banner to relevant audiences.",
            "measure": "Impressions, clicks, conversions",
            "excludes": "Ad spend; extra assets"
          },
          {
            "name": "Google lead generation",
            "bdt": 7900,
            "usd": 149,
            "unit": "month",
            "desc": "Use a Google campaign to collect inquiries.",
            "includes": [
              "1 suitable campaign",
              "keyword or audience research",
              "existing form",
              "copy",
              "monitoring",
              "report"
            ],
            "example": "Collect inquiries for an accounting system.",
            "measure": "Leads, cost per lead",
            "excludes": "Ad spend; form development; CRM"
          },
          {
            "name": "Google remarketing",
            "bdt": 5900,
            "usd": 119,
            "unit": "month",
            "desc": "Reconnect with eligible previous site visitors.",
            "includes": [
              "1 campaign",
              "audience and tracking review",
              "2 assets",
              "optimization",
              "report"
            ],
            "example": "Remind people who viewed a software pricing page.",
            "measure": "Conversions, cost per conversion",
            "excludes": "Ad spend; consent and tracking implementation"
          },
          {
            "name": "Performance Max",
            "bdt": 9900,
            "usd": 199,
            "unit": "month",
            "desc": "Use Google's automated campaign across eligible channels.",
            "includes": [
              "1 campaign",
              "goal and asset group setup",
              "approved assets",
              "monitoring",
              "report"
            ],
            "example": "Promote a software demo across eligible Google placements.",
            "measure": "Conversions, cost per action",
            "excludes": "Ad spend; video production; tracking setup"
          },
          {
            "name": "Demand Gen",
            "bdt": 8900,
            "usd": 179,
            "unit": "month",
            "desc": "Create interest with visual ads across eligible Google placements.",
            "includes": [
              "1 campaign",
              "audience setup",
              "approved creative assets",
              "optimization",
              "report"
            ],
            "example": "Introduce a new workforce app to relevant buyers.",
            "measure": "Reach, clicks, conversions",
            "excludes": "Ad spend; new video and asset production"
          },
          {
            "name": "Complete Google Ads management",
            "bdt": 14900,
            "usd": 299,
            "unit": "month",
            "desc": "Manage several Google campaigns in one account.",
            "includes": [
              "Up to 3 agreed campaigns",
              "shared research",
              "optimization",
              "reporting"
            ],
            "example": "Run Search and remarketing together.",
            "measure": "Account-level conversion and cost metrics",
            "excludes": "Ad spend; new production; advanced tracking"
          }
        ]
      },
      {
        "name": "Tracking",
        "desc": "",
        "items": [
          {
            "name": "Conversion tracking setup",
            "bdt": 3500,
            "usd": 79,
            "unit": "setup",
            "desc": "Measure valuable website actions from ads.",
            "includes": [
              "GA4 and GTM setup or review",
              "1 standard conversion event",
              "test and handover"
            ],
            "example": "Measure completed demo forms.",
            "measure": "Event test and recorded conversions",
            "excludes": "Server-side tracking; custom code beyond scope"
          }
        ]
      }
    ]
  },
  {
    "id": "youtube",
    "name": "YouTube Marketing",
    "icon": "play",
    "short": "Show how your software works and build trust at scale.",
    "desc": "Explain software and reach buyers through video.",
    "groups": [
      {
        "name": "Channel & search",
        "desc": "",
        "items": [
          {
            "name": "YouTube channel setup",
            "bdt": 3500,
            "usd": 79,
            "unit": "setup",
            "desc": "Prepare a professional channel.",
            "includes": [
              "Channel branding using supplied assets",
              "description",
              "links",
              "basic settings"
            ],
            "example": "Launch a channel for a POS product.",
            "measure": "Setup checklist completion",
            "excludes": "Logo production; video production"
          },
          {
            "name": "YouTube channel management",
            "bdt": 12900,
            "usd": 249,
            "unit": "month",
            "desc": "Keep a channel active with product content.",
            "includes": [
              "2 short product videos up to 30 sec",
              "2 adapted Shorts",
              "thumbnails",
              "titles",
              "descriptions",
              "publishing calendar",
              "report"
            ],
            "example": "Publish software feature videos each month.",
            "measure": "Views, watch time, clicks, subscribers",
            "excludes": "Filming; complex animation; ads"
          },
          {
            "name": "YouTube SEO",
            "bdt": 5900,
            "usd": 119,
            "unit": "month",
            "desc": "Help videos appear for relevant searches.",
            "includes": [
              "Keyword research",
              "optimize titles and descriptions of up to 8 existing videos",
              "report"
            ],
            "example": "Improve discoverability of an ERP tutorial.",
            "measure": "Search impressions, views, watch time",
            "excludes": "Video production; guaranteed ranking"
          }
        ]
      },
      {
        "name": "Advertising & video add-ons",
        "desc": "",
        "items": [
          {
            "name": "YouTube Ads",
            "bdt": 6900,
            "usd": 149,
            "unit": "month",
            "desc": "Promote a video to relevant audiences.",
            "includes": [
              "1 campaign",
              "audience setup",
              "approved video",
              "optimization",
              "report"
            ],
            "example": "Show a demo video to business owners.",
            "measure": "Views, view rate, conversions if tracked",
            "excludes": "Ad spend; video production"
          },
          {
            "name": "Thumbnail design",
            "bdt": 400,
            "usd": 10,
            "unit": "design",
            "desc": "Create a clear video cover image.",
            "includes": [
              "1 branded thumbnail",
              "up to 2 revisions"
            ],
            "example": "A tutorial thumbnail that communicates its topic.",
            "measure": "Approval, click-through rate if available",
            "excludes": "Photography; channel management"
          },
          {
            "name": "Shorts editing",
            "bdt": 1200,
            "usd": 25,
            "unit": "video",
            "desc": "Edit supplied footage into a vertical short.",
            "includes": [
              "1 short up to 60 seconds",
              "captions",
              "basic transitions"
            ],
            "example": "Turn a demo clip into a Short.",
            "measure": "Approval, watch time",
            "excludes": "Filming; AI generation; complex animation"
          },
          {
            "name": "Product tutorial video",
            "bdt": 3500,
            "usd": 79,
            "unit": "from/video",
            "desc": "Show how to use a specific feature.",
            "includes": [
              "Basic screen recording from supplied access",
              "script",
              "narration",
              "captions",
              "simple edit"
            ],
            "example": "Explain how to add an employee to HRMS.",
            "measure": "Approval, views, completion",
            "excludes": "Complex animation; studio filming; software access costs"
          }
        ]
      }
    ]
  },
  {
    "id": "search",
    "name": "SEO, AEO & GEO",
    "icon": "search",
    "short": "Be easily found on Google and AI platforms like ChatGPT and Gemini.",
    "desc": "Help customers find the business in search and AI answers.",
    "groups": [
      {
        "name": "Research & audits",
        "desc": "",
        "items": [
          {
            "name": "Basic SEO and AI visibility audit",
            "bdt": null,
            "usd": null,
            "unit": "pending/free",
            "desc": "Provide a small initial website review.",
            "includes": [
              "Proposed limited website check",
              "findings and suggested next steps"
            ],
            "example": "A SaaS owner discovers missing page titles.",
            "measure": "Audit findings",
            "excludes": "Full audit; implementation; guaranteed results"
          },
          {
            "name": "Detailed SEO audit",
            "bdt": 4900,
            "usd": 99,
            "unit": "project",
            "desc": "Identify technical and content problems.",
            "includes": [
              "One small website",
              "technical and on-page review",
              "prioritized report"
            ],
            "example": "Find broken links and missing metadata on a website.",
            "measure": "Issues identified and prioritized",
            "excludes": "Fix implementation; paid crawling tools beyond scope"
          },
          {
            "name": "Keyword & competitor research",
            "bdt": 3500,
            "usd": 79,
            "unit": "project",
            "desc": "Find the terms customers search for.",
            "includes": [
              "Agreed product and competitors",
              "keyword list",
              "intent",
              "opportunities"
            ],
            "example": "Discover terms buyers use to find workforce software.",
            "measure": "Keyword list and relevance",
            "excludes": "Content writing; paid tools beyond scope"
          }
        ]
      },
      {
        "name": "Ongoing search optimization",
        "desc": "",
        "items": [
          {
            "name": "On-page SEO",
            "bdt": 5900,
            "usd": 119,
            "unit": "month",
            "desc": "Improve existing page content and metadata.",
            "includes": [
              "Agreed small set of pages",
              "titles",
              "descriptions",
              "headings",
              "internal links"
            ],
            "example": "Improve a POS product page.",
            "measure": "Pages optimized, search clicks",
            "excludes": "New articles; development; links"
          },
          {
            "name": "Technical SEO",
            "bdt": 7900,
            "usd": 149,
            "unit": "from/project",
            "desc": "Fix technical barriers to search visibility.",
            "includes": [
              "Site crawl",
              "agreed fixes",
              "validation"
            ],
            "example": "Resolve indexing or sitemap problems.",
            "measure": "Issues resolved, crawl/index status",
            "excludes": "Major rebuild; hosting fees"
          },
          {
            "name": "Standard SEO management",
            "bdt": 7900,
            "usd": 149,
            "unit": "month",
            "desc": "Improve a site's ongoing search presence.",
            "includes": [
              "Agreed keywords and pages",
              "metadata",
              "internal links",
              "basic technical review",
              "report"
            ],
            "example": "Improve visibility for an ERP website.",
            "measure": "Search impressions, clicks, conversions",
            "excludes": "Major development; paid backlinks; extra content"
          },
          {
            "name": "Local SEO",
            "bdt": 5900,
            "usd": 119,
            "unit": "month",
            "desc": "Improve visibility for location-based searches.",
            "includes": [
              "1 eligible Google Business Profile",
              "local keywords",
              "listing updates",
              "report"
            ],
            "example": "Help a local software provider appear in relevant local searches.",
            "measure": "Local impressions, calls, clicks",
            "excludes": "Paid listings; verification guarantees"
          },
          {
            "name": "AEO",
            "bdt": 5900,
            "usd": 119,
            "unit": "month",
            "desc": "Make content easier for answer engines to understand.",
            "includes": [
              "Agreed pages",
              "clear Q&A content",
              "structured content review"
            ],
            "example": "Answer common software pricing questions clearly.",
            "measure": "Answer coverage, eligible search appearances",
            "excludes": "Guaranteed featured snippets; extra articles"
          },
          {
            "name": "GEO",
            "bdt": 6900,
            "usd": 149,
            "unit": "month",
            "desc": "Improve the chance of being referenced by AI search.",
            "includes": [
              "Agreed pages",
              "evidence and entity clarity",
              "sample AI query checks"
            ],
            "example": "Improve how AI systems understand a QMS product.",
            "measure": "Sample mentions and citations, not guarantees",
            "excludes": "Guaranteed AI mentions; paid PR"
          },
          {
            "name": "Integrated SEO, AEO & GEO",
            "bdt": 9900,
            "usd": 199,
            "unit": "month",
            "desc": "Improve search and AI visibility together.",
            "includes": [
              "5 tracked keywords",
              "2 optimized pages",
              "1 researched article",
              "5 sample AI query checks",
              "basic technical review",
              "monthly report"
            ],
            "example": "Help an HRMS website appear for relevant searches and AI questions.",
            "measure": "Search clicks, sample AI visibility, inquiries",
            "excludes": "Major fixes; paid tools; PR; ranking guarantees"
          },
          {
            "name": "Advanced SEO management",
            "bdt": 19900,
            "usd": 399,
            "unit": "from/month",
            "desc": "Expand the scope of ongoing search work.",
            "includes": [
              "Broader keyword targeting",
              "agreed content",
              "technical SEO",
              "backlink outreach",
              "report"
            ],
            "example": "A mature SaaS company targets several product segments.",
            "measure": "Organic traffic, conversions, relevant links",
            "excludes": "Paid placements; major development; guarantees"
          },
          {
            "name": "Backlink outreach & digital PR",
            "bdt": null,
            "usd": null,
            "unit": "custom",
            "desc": "Build legitimate mentions from relevant websites.",
            "includes": [
              "Research relevant publishers",
              "outreach",
              "agreed reporting"
            ],
            "example": "Pitch a useful industry study to relevant publications.",
            "measure": "Relevant placements and referral traffic",
            "excludes": "Paid placements; guaranteed links"
          }
        ]
      }
    ]
  },
  {
    "id": "content",
    "name": "Content & Creative Production",
    "icon": "sparkle",
    "short": "Tell your story with clear, compelling and on-brand content.",
    "desc": "Create content that explains the product and earns attention.",
    "groups": [
      {
        "name": "Graphics & branding",
        "desc": "",
        "items": [
          {
            "name": "Social media poster",
            "bdt": 300,
            "usd": 8,
            "unit": "design",
            "desc": "Create a simple branded graphic.",
            "includes": [
              "1 static design",
              "supplied brief and assets",
              "2 revisions"
            ],
            "example": "Announce a software feature.",
            "measure": "Approval and delivery",
            "excludes": "Photography; complex illustration"
          },
          {
            "name": "Advanced ad creative",
            "bdt": 550,
            "usd": 15,
            "unit": "design",
            "desc": "Design a sales-focused advertisement.",
            "includes": [
              "1 static concept",
              "layout and copy placement",
              "2 revisions"
            ],
            "example": "Create a lead generation ad for ERP.",
            "measure": "Approval; ad results if run",
            "excludes": "Ad management; video"
          },
          {
            "name": "Carousel",
            "bdt": 900,
            "usd": 25,
            "unit": "design",
            "desc": "Explain an idea across several slides.",
            "includes": [
              "1 carousel up to 5 slides",
              "2 revisions"
            ],
            "example": "Explain five benefits of a QMS.",
            "measure": "Approval, engagement",
            "excludes": "Advanced illustration"
          },
          {
            "name": "Website banner",
            "bdt": 800,
            "usd": 20,
            "unit": "design",
            "desc": "Create a graphic for a website section.",
            "includes": [
              "1 banner",
              "agreed size",
              "2 revisions"
            ],
            "example": "Promote a new product feature on the homepage.",
            "measure": "Approval and fit",
            "excludes": "Website implementation"
          },
          {
            "name": "Logo design",
            "bdt": 3500,
            "usd": 79,
            "unit": "project",
            "desc": "Create a visual identity mark.",
            "includes": [
              "Agreed initial concepts",
              "final logo files",
              "2 revisions"
            ],
            "example": "Design a mark for a SaaS startup.",
            "measure": "Approval and file handover",
            "excludes": "Full brand guide; trademark clearance"
          },
          {
            "name": "Brand identity package",
            "bdt": 9900,
            "usd": 199,
            "unit": "project",
            "desc": "Create a consistent visual brand.",
            "includes": [
              "Logo",
              "color palette",
              "typography",
              "basic brand guide",
              "2 revisions"
            ],
            "example": "Set a visual system for a new software company.",
            "measure": "Approved brand assets",
            "excludes": "Trademark clearance; extensive collateral"
          },
          {
            "name": "AI-generated image",
            "bdt": 500,
            "usd": 12,
            "unit": "image",
            "desc": "Create a custom marketing visual using AI.",
            "includes": [
              "1 selected image",
              "basic editing",
              "2 revisions"
            ],
            "example": "Illustrate a software workflow concept.",
            "measure": "Approved output",
            "excludes": "Complex compositing; stock licenses"
          }
        ]
      },
      {
        "name": "Writing & presentations",
        "desc": "",
        "items": [
          {
            "name": "SEO article",
            "bdt": 1500,
            "usd": 35,
            "unit": "article",
            "desc": "Write a useful search-focused article.",
            "includes": [
              "Up to 1,000 words",
              "keyword research",
              "human review",
              "2 revisions"
            ],
            "example": "Write a guide to choosing HR software.",
            "measure": "Approval; organic performance if published",
            "excludes": "Expert interviews; publishing unless agreed"
          },
          {
            "name": "Marketing copywriting",
            "bdt": 1000,
            "usd": 25,
            "unit": "from/project",
            "desc": "Write persuasive promotional text.",
            "includes": [
              "One short agreed asset",
              "copy",
              "2 revisions"
            ],
            "example": "Write copy for a software ad or brochure.",
            "measure": "Approval and conversion performance if tracked",
            "excludes": "Design; extensive research"
          },
          {
            "name": "Sales presentation design",
            "bdt": 3500,
            "usd": 79,
            "unit": "project",
            "desc": "Design a clear product or sales deck.",
            "includes": [
              "Up to 10 slides",
              "supplied content",
              "2 revisions"
            ],
            "example": "Create a demo presentation for a QMS sales team.",
            "measure": "Approved slides",
            "excludes": "Extensive copy research; animation"
          }
        ]
      },
      {
        "name": "Video production",
        "desc": "",
        "items": [
          {
            "name": "AI promotional video — 30 sec",
            "bdt": 3500,
            "usd": 79,
            "unit": "video",
            "desc": "Create a short promotional video with AI visuals.",
            "includes": [
              "Brief",
              "script",
              "storyboard",
              "AI visuals",
              "voiceover",
              "captions",
              "edit",
              "1 aspect ratio",
              "2 revisions"
            ],
            "example": "Introduce a software product in 30 seconds.",
            "measure": "Approval; view performance if published",
            "excludes": "Filming; premium stock; extra formats"
          },
          {
            "name": "AI promotional video — 60 sec",
            "bdt": 5900,
            "usd": 129,
            "unit": "video",
            "desc": "Create a longer AI-assisted promotional video.",
            "includes": [
              "Same process as 30-second video",
              "up to 60 sec",
              "1 aspect ratio",
              "2 revisions"
            ],
            "example": "Explain a product's problem and solution.",
            "measure": "Approval and watch time",
            "excludes": "Filming; extra formats"
          },
          {
            "name": "SaaS product demo",
            "bdt": 5900,
            "usd": 129,
            "unit": "from/video",
            "desc": "Show real product features through a recorded demonstration.",
            "includes": [
              "Script",
              "screen recording",
              "narration",
              "captions",
              "editing",
              "duration agreed"
            ],
            "example": "Demonstrate how a manager uses FactorKPI-style reporting.",
            "measure": "Approval, watch time, demo engagement",
            "excludes": "Complex animation; filming; access fees"
          },
          {
            "name": "Explainer video",
            "bdt": 6900,
            "usd": 149,
            "unit": "from/video",
            "desc": "Explain a product or concept through a clear story.",
            "includes": [
              "Script",
              "storyboard",
              "agreed simple visuals",
              "narration",
              "captions",
              "editing"
            ],
            "example": "Explain why a company needs QMS software.",
            "measure": "Approval and completion rate",
            "excludes": "Complex animation; filming"
          },
          {
            "name": "Professional video editing",
            "bdt": 1500,
            "usd": 35,
            "unit": "from/video",
            "desc": "Turn supplied footage into a polished video.",
            "includes": [
              "Basic edit up to 30 sec",
              "captions",
              "transitions",
              "branding",
              "2 revisions"
            ],
            "example": "Edit a founder's product announcement.",
            "measure": "Approval and delivery",
            "excludes": "Filming; AI generation; complex effects"
          }
        ]
      }
    ]
  },
  {
    "id": "website",
    "name": "Website & Conversion Optimization",
    "icon": "code",
    "short": "Turn more visitors into product trials and paying customers.",
    "desc": "Build and improve websites without restricting the technology.",
    "groups": [
      {
        "name": "Design & development",
        "desc": "",
        "items": [
          {
            "name": "Website UI/UX design",
            "bdt": 9900,
            "usd": 199,
            "unit": "project",
            "desc": "Design the website before development.",
            "includes": [
              "Up to 5 standard pages",
              "desktop/mobile designs",
              "2 revision rounds"
            ],
            "example": "Design a software marketing website.",
            "measure": "Approved layouts",
            "excludes": "Development; hosting"
          },
          {
            "name": "Landing page development",
            "bdt": 14900,
            "usd": 299,
            "unit": "project",
            "desc": "Build one focused page for inquiries or demos.",
            "includes": [
              "1 responsive page",
              "keyword-based copy",
              "1 form",
              "metadata",
              "1 conversion event",
              "2 revisions",
              "handover"
            ],
            "example": "Build a page for an HRMS ad campaign.",
            "measure": "Form tests, conversion tracking",
            "excludes": "Hosting; domains; paid plugins; advanced integrations"
          },
          {
            "name": "Business website development",
            "bdt": 24900,
            "usd": 499,
            "unit": "from/project",
            "desc": "Build a professional company website using suitable technology.",
            "includes": [
              "Up to 5 standard pages",
              "responsive layout",
              "basic SEO",
              "standard contact form",
              "testing"
            ],
            "example": "Create a company website for an IT business.",
            "measure": "Acceptance tests and launch readiness",
            "excludes": "Hosting; domains; advanced functionality; extensive copy"
          },
          {
            "name": "SaaS marketing website",
            "bdt": 39900,
            "usd": 799,
            "unit": "from/project",
            "desc": "Build a product-focused marketing website.",
            "includes": [
              "Agreed pages for features, pricing, use cases and conversion paths",
              "responsive design",
              "testing"
            ],
            "example": "Build a SaaS product website with demo requests.",
            "measure": "Acceptance tests and conversion events",
            "excludes": "Software application development; hosting; advanced integrations"
          },
          {
            "name": "Website redesign",
            "bdt": 19900,
            "usd": 399,
            "unit": "from/project",
            "desc": "Refresh an existing website's design and structure.",
            "includes": [
              "Agreed pages",
              "improved layouts",
              "mobile experience",
              "testing"
            ],
            "example": "Modernize an outdated software site.",
            "measure": "Approved pages and usability checks",
            "excludes": "Major migration; new advanced features"
          },
          {
            "name": "Custom website & e-commerce",
            "bdt": null,
            "usd": null,
            "unit": "custom",
            "desc": "Build a website with specific business functions.",
            "includes": [
              "Written scope",
              "design",
              "development",
              "integrations",
              "testing",
              "handover"
            ],
            "example": "Create an online store with inventory integration.",
            "measure": "Acceptance tests",
            "excludes": "Licenses; hosting; transaction fees"
          },
          {
            "name": "Website feature enhancement",
            "bdt": null,
            "usd": null,
            "unit": "custom",
            "desc": "Add new functions or pages to an existing website.",
            "includes": [
              "Agreed feature scope",
              "implementation",
              "testing",
              "handover"
            ],
            "example": "Add an ROI calculator or demo booking feature.",
            "measure": "Acceptance tests",
            "excludes": "Third-party fees; unrelated fixes"
          }
        ]
      },
      {
        "name": "Content & ongoing improvements",
        "desc": "",
        "items": [
          {
            "name": "Website content writing",
            "bdt": 2000,
            "usd": 49,
            "unit": "page",
            "desc": "Write keyword-based website copy.",
            "includes": [
              "1 standard page",
              "research",
              "clear messaging",
              "2 revisions"
            ],
            "example": "Write a product features page.",
            "measure": "Approved copy and search relevance",
            "excludes": "Design; development; translation"
          },
          {
            "name": "Website speed optimization",
            "bdt": 4900,
            "usd": 99,
            "unit": "project",
            "desc": "Improve website loading performance.",
            "includes": [
              "Baseline review",
              "agreed basic fixes",
              "before/after measurements"
            ],
            "example": "Optimize oversized images on a product site.",
            "measure": "Load performance and core metrics",
            "excludes": "Hosting upgrades; major rebuild"
          },
          {
            "name": "Website performance & conversion optimization",
            "bdt": 7900,
            "usd": 149,
            "unit": "from/project",
            "desc": "Improve the site's usability and ability to generate inquiries.",
            "includes": [
              "Review speed, mobile layout and conversion path",
              "agreed fixes",
              "report"
            ],
            "example": "Simplify a demo inquiry form.",
            "measure": "Conversion rate and usability checks",
            "excludes": "Major development; paid testing tools"
          },
          {
            "name": "Conversion optimization (CRO)",
            "bdt": 7900,
            "usd": 149,
            "unit": "month",
            "desc": "Continue improving conversion paths each month.",
            "includes": [
              "Agreed monthly review",
              "small improvements",
              "performance report"
            ],
            "example": "Test a clearer call to action on a SaaS page.",
            "measure": "Conversion rate, form completion",
            "excludes": "Major redesign; insufficient traffic for experiments"
          },
          {
            "name": "Basic website maintenance",
            "bdt": 3900,
            "usd": 89,
            "unit": "month",
            "desc": "Keep an existing website healthy.",
            "includes": [
              "Agreed routine checks",
              "minor updates",
              "basic backup review",
              "support"
            ],
            "example": "Maintain a company website.",
            "measure": "Uptime and issue log",
            "excludes": "New pages; features; major repairs; hosting"
          },
          {
            "name": "Complete website management",
            "bdt": 7900,
            "usd": 149,
            "unit": "from/month",
            "desc": "Keep the website updated, improved and supported.",
            "includes": [
              "Up to 6 hours/month",
              "content updates",
              "minor design changes",
              "small feature improvements",
              "security checks",
              "maintenance",
              "technical support"
            ],
            "example": "Update pricing, add a small form change and fix layout issues.",
            "measure": "Completed work and issue log",
            "excludes": "Major features; new full pages beyond hours; hosting; licenses"
          },
          {
            "name": "GA4 & GTM setup",
            "bdt": 3500,
            "usd": 79,
            "unit": "setup",
            "desc": "Measure site actions and marketing performance.",
            "includes": [
              "Same service as Google conversion tracking",
              "1 standard event",
              "test and handover"
            ],
            "example": "Track demo form submissions.",
            "measure": "Verified events",
            "excludes": "Advanced tracking and additional events"
          }
        ]
      }
    ]
  },
  {
    "id": "automation",
    "name": "Marketing & AI Automation",
    "icon": "sliders",
    "short": "Nurture prospects, save time and grow with smart automation.",
    "desc": "Plan marketing, improve sales follow-up and connect systems.",
    "groups": [
      {
        "name": "Strategy & measurement",
        "desc": "",
        "items": [
          {
            "name": "Digital marketing strategy",
            "bdt": 7900,
            "usd": 149,
            "unit": "project",
            "desc": "Choose the right customers, channels and budget.",
            "includes": [
              "Target audience",
              "competitor review",
              "recommended channels",
              "budget plan",
              "action roadmap"
            ],
            "example": "Plan how a new ERP product should reach retailers.",
            "measure": "Approved strategy and action plan",
            "excludes": "Campaign execution; ad spend"
          },
          {
            "name": "Product positioning & messaging",
            "bdt": 5900,
            "usd": 119,
            "unit": "project",
            "desc": "Explain why buyers should choose the product.",
            "includes": [
              "Target customer",
              "value proposition",
              "key messages",
              "basic messaging guide"
            ],
            "example": "Explain how a workforce tool differs from spreadsheets.",
            "measure": "Approved messaging",
            "excludes": "Full website copy; brand design"
          },
          {
            "name": "SaaS product launch marketing",
            "bdt": 14900,
            "usd": 299,
            "unit": "project",
            "desc": "Plan the first 30 days of promoting a new product.",
            "includes": [
              "Launch roadmap",
              "audience",
              "channels",
              "promotional content plan",
              "campaign plan"
            ],
            "example": "Plan a QMS product launch.",
            "measure": "Approved launch plan",
            "excludes": "Execution, media spend and creative production quoted separately"
          },
          {
            "name": "Marketing analytics & reporting",
            "bdt": 4900,
            "usd": 99,
            "unit": "month",
            "desc": "Bring marketing results together in an understandable report.",
            "includes": [
              "Agreed channels",
              "available data",
              "leads, conversions, costs",
              "monthly report"
            ],
            "example": "Show which channel brings the most demo inquiries.",
            "measure": "Report accuracy and agreed metrics",
            "excludes": "Custom BI development; paid tools; unavailable data"
          }
        ]
      },
      {
        "name": "Automation",
        "desc": "",
        "items": [
          {
            "name": "Email marketing & automation",
            "bdt": 7900,
            "usd": 149,
            "unit": "month",
            "desc": "Send promotional and follow-up emails automatically.",
            "includes": [
              "1 segment",
              "3-email sequence",
              "branded template",
              "trigger setup and test",
              "report"
            ],
            "example": "Follow up with prospects who requested a demo.",
            "measure": "Delivery, clicks, replies, conversions",
            "excludes": "Email platform fees; purchased lists; extra sequences"
          },
          {
            "name": "Email marketing setup",
            "bdt": 4900,
            "usd": 99,
            "unit": "project",
            "desc": "Configure a basic email marketing system.",
            "includes": [
              "1 platform",
              "basic sender settings",
              "1 template",
              "test"
            ],
            "example": "Prepare an email account for customer newsletters.",
            "measure": "Successful test",
            "excludes": "Subscription; bulk sending fees"
          },
          {
            "name": "Automated email workflow",
            "bdt": 9900,
            "usd": 199,
            "unit": "from/project",
            "desc": "Connect email actions to business events.",
            "includes": [
              "1 agreed workflow",
              "triggers",
              "messages",
              "testing"
            ],
            "example": "Send an onboarding email after signup.",
            "measure": "Trigger tests, delivery",
            "excludes": "Platform fees; extra workflows"
          },
          {
            "name": "Website AI chatbot",
            "bdt": 19900,
            "usd": 399,
            "unit": "from/setup",
            "desc": "Answer customer questions using approved business information.",
            "includes": [
              "1 website",
              "approved knowledge source",
              "chatbot configuration",
              "tests",
              "human contact fallback"
            ],
            "example": "Answer product pricing and feature questions.",
            "measure": "Answer accuracy tests, handover rate",
            "excludes": "AI usage, hosting, live system integration beyond scope"
          },
          {
            "name": "WhatsApp Business automation",
            "bdt": 24900,
            "usd": 499,
            "unit": "from/setup",
            "desc": "Connect WhatsApp with business systems for useful workflows.",
            "includes": [
              "1 approved workflow",
              "official platform setup subject to eligibility",
              "CRM or business-system integration scoped",
              "test and handover"
            ],
            "example": "Collect a demo inquiry and save it in CRM.",
            "measure": "Workflow tests, lead capture, handover",
            "excludes": "Messaging and API fees; basic native replies not sold alone"
          },
          {
            "name": "CRM & lead automation",
            "bdt": 14900,
            "usd": 299,
            "unit": "from/setup",
            "desc": "Automatically record leads and arrange follow-ups.",
            "includes": [
              "1 lead source",
              "1 CRM",
              "basic follow-up workflow",
              "test and handover"
            ],
            "example": "A Facebook form creates a CRM lead and sends a follow-up email.",
            "measure": "Lead capture accuracy, follow-up completion",
            "excludes": "CRM license; email fees; custom CRM development"
          },
          {
            "name": "Custom AI automation",
            "bdt": null,
            "usd": null,
            "unit": "custom",
            "desc": "Build an automation for a specific business problem.",
            "includes": [
              "Discovery",
              "scoped workflow",
              "integrations",
              "testing",
              "documentation"
            ],
            "example": "Connect order inquiries with inventory or reporting.",
            "measure": "Acceptance tests, time saved where measurable",
            "excludes": "API fees; third-party subscriptions; unscoped changes"
          },
          {
            "name": "Automation management & support",
            "bdt": 4900,
            "usd": 99,
            "unit": "from/month",
            "desc": "Keep existing automation working and improve it within scope.",
            "includes": [
              "Monitoring",
              "troubleshooting",
              "agreed minor changes",
              "support report"
            ],
            "example": "Fix a broken lead-to-CRM connection.",
            "measure": "Workflow uptime and issue resolution",
            "excludes": "New workflows; third-party costs; major upgrades"
          }
        ]
      },
      {
        "name": "Optional custom workflows",
        "desc": "",
        "items": [
          {
            "name": "Automated lead capture",
            "bdt": 9900,
            "usd": 199,
            "unit": "from/project",
            "desc": "Automatically send new customer inquiries to a shared list or CRM.",
            "includes": [
              "Connect one inquiry source to one destination",
              "Map contact fields",
              "Test sample inquiries",
              "Handover"
            ],
            "example": "A website inquiry is added to a sales team’s lead list automatically.",
            "measure": "Successfully transferred inquiries; errors and duplicate records",
            "excludes": "CRM subscription; automatic follow-ups; custom dashboards"
          },
          {
            "name": "AI customer support automation",
            "bdt": 29900,
            "usd": 599,
            "unit": "from/project",
            "desc": "Help customers get answers from approved business information, with a way to reach a person.",
            "includes": [
              "One agreed customer support workflow",
              "Connect approved information",
              "Set escalation rules",
              "Test common questions and handover"
            ],
            "example": "A software customer asks how to reset a password and gets a relevant answer or a support ticket.",
            "measure": "Correct answers in test cases; successful transfers to support staff",
            "excludes": "AI/API costs; live account data unless agreed; ongoing support"
          },
          {
            "name": "API & third-party integrations",
            "bdt": null,
            "usd": null,
            "unit": "custom",
            "desc": "Connect existing software so information can move between systems automatically.",
            "includes": [
              "Review systems and permissions",
              "Agree the information to transfer",
              "Build and test the connection",
              "Handover"
            ],
            "example": "Connect a website form to a CRM and send a notification to the sales team.",
            "measure": "Successful data transfers and error handling",
            "excludes": "Software fees; unavailable platform permissions; maintenance"
          }
        ]
      }
    ]
  }
],

  plans: [
  {
    "name": "Starter",
    "icon": "rocket",
    "bdt": 14900,
    "usd": 349,
    "desc": "Build visibility and generate early traction.",
    "bestFor": "Just launched",          // growth stage this plan suits (home page + Pricing)
    "reporting": "Monthly performance report",
    "includes": [
      "1 social platform: 8 posts, 2 short video edits",
      "Integrated SEO, AEO & GEO: 5 keywords, 2 pages, 1 article, 5 AI checks",
      "Monthly performance report"
    ]
  },
  {
    "name": "Growth",
    "icon": "chart",
    "bdt": 22900,
    "usd": 499,
    "desc": "Drive more leads and steady user sign-ups.",
    "bestFor": "Growing",
    "reporting": "Combined monthly report",
    "highlight": true,
    "includes": [
      "Everything in Starter",
      "Google Search Ads: 1 campaign",
      "Combined monthly report"
    ]
  },
  {
    "name": "Scale",
    "icon": "layers",
    "bdt": 39900,
    "usd": 899,
    "desc": "A broader, high-impact marketing program.",
    "bestFor": "Established",
    "reporting": "Combined monthly reporting",
    "includes": [
      "Everything in Growth",
      "Additional social platform: adapt 8 posts and 2 videos",
      "Facebook & Instagram Ads: 1 campaign",
      "Email marketing: 1 segment, 3-email sequence",
      "Combined monthly reporting"
    ]
  }
],

  /* ---- Pricing page: "Compare all features" table ----
     One value per plan, in the same order as plans above (Starter, Growth, Scale).
     true = included (tick), false = not included (dash), text = shown as written.
     Built from the plan lists above - keep the two in step when a plan changes. */
  planCompare: [
    { group: "Social media", rows: [
      ["Platforms managed", "1", "1", "2"],
      ["Posts per month", "8", "8", "8 + 8 adapted"],
      ["Short video edits per month", "2", "2", "2 + 2 adapted"]
    ]},
    { group: "Search & AI visibility (SEO, AEO & GEO)", rows: [
      ["Target keywords", "5", "5", "5"],
      ["Pages optimized", "2", "2", "2"],
      ["Articles", "1", "1", "1"],
      ["AI visibility checks", "5", "5", "5"]
    ]},
    { group: "Advertising", rows: [
      ["Google Search Ads", false, "1 campaign", "1 campaign"],
      ["Facebook & Instagram Ads", false, false, "1 campaign"]
    ]},
    { group: "Email & reporting", rows: [
      ["Email marketing", false, false, "1 segment, 3-email sequence"],
      ["Monthly performance report", true, "Combined report", "Combined report"]
    ]}
  ],

  /* ---- Services page: "Recommended" label ----
     Service names (exactly as written above) to mark as a good place to start, per category id.
     Leave a list empty [] to show no label in that category. CONFIRM WITH THE CLIENT BEFORE LAUNCH. */
  recommended: {
    "social": ["Demo & signup", "LinkedIn advertising"],
    "google-ads": ["Google Search Ads", "Conversion tracking setup"],
    "youtube": ["Product tutorial video"],
    "search": ["Basic SEO and AI visibility audit", "Integrated SEO, AEO & GEO"],
    "content": ["SaaS product demo", "SEO article"],
    "website": ["Conversion optimization (CRO)", "GA4 & GTM setup"],
    "automation": ["Email marketing & automation", "CRM & lead automation"]
  }
};
