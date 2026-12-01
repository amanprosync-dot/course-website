/* =====================================================================
   ProSync Edu — COURSE & SITE DATA
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to add / change courses.
   Every card, the mega-menu, the All Courses page and every course
   sales page (course.html?c=<slug>) are rendered from this object.

   ⚠ SWAP markers: anything tagged "SWAP" is placeholder content.
     Replace it with real numbers, real testimonials (with the
     learner's consent) and real checkout links before going live.
   ===================================================================== */

window.PROSYNC_DATA = {

  /* -------------------------------------------------------------------
     SITE-WIDE SETTINGS
     ------------------------------------------------------------------- */
  site: {
    brand: "ProSync Edu",
    url: "https://learning.prosyncedu.com",   // used for canonical URLs and structured data
    ratingsVerified: false,   // true only when course ratings are real; adds them to Google structured data
    owner: "ProSync Infotech Pvt. Ltd.",
    whatsapp: "919217529365",                 // digits only, with country code
    whatsappDisplay: "+91 92175 29365",
    whatsappMessage: "Hi ProSync team! I want to know more about your courses.",
    email: "support@prosyncedu.com",
    loginUrl: "https://learn.prosyncedu.com/login", // SWAP: your LMS login URL
    leadEndpoint: "",                          // SWAP: webhook URL for the exit-intent form (MailerLite / FlexiFunnels / Zapier). Empty = demo mode
    freeResource: "Free Amazon + Meta Ads Starter Kit (PDF)",

    /* Conversion widgets — switch any of these off with false.
       Keep urgency honest: only show a timer / seat count that
       reflects a real offer (see README → "Keep urgency honest"). */
    features: {
      announcementBar: true,
      countdown: true,
      seatsLeft: true,
      enrollToast: true,
      exitIntent: true
    },

    /* Rotating text in the top announcement bar */
    announcements: [
      "🔥 Launch offer: up to 70% OFF on every course",
      "🎁 Free bonus worth ₹4,999 with every enrollment today",
      "✅ 7-day no-questions-asked refund on all courses"
    ],

    /* "Recent enrollment" toast. SWAP: ideally feed this from real
       Razorpay payment data (first name + city only, with consent). */
    recentEnrollments: [
      { name: "Rahul", city: "Pune" },
      { name: "Sneha", city: "Jaipur" },
      { name: "Imran", city: "Lucknow" },
      { name: "Kavya", city: "Bengaluru" },
      { name: "Harpreet", city: "Ludhiana" },
      { name: "Aditi", city: "Surat" },
      { name: "Vikram", city: "Indore" },
      { name: "Neha", city: "Delhi" }
    ],

    /* Vertical 9:16 video testimonials on the home page.
       SWAP: youtubeId = the Short / video ID, poster = thumbnail URL. */
    videoTestimonials: [
      { name: "Priya S.",  city: "Jaipur",    result: "₹8L in first 90 days",       course: "Amazon FBA Launch Blueprint", youtubeId: "dQw4w9WgXcQ", poster: "" },
      { name: "Arjun M.",  city: "Surat",     result: "ROAS 1.6x → 4.2x",           course: "Meta Ads Mastery",            youtubeId: "dQw4w9WgXcQ", poster: "" },
      { name: "Farah K.",  city: "Hyderabad", result: "ACoS cut from 48% to 19%",   course: "Amazon Marketing & PPC",      youtubeId: "dQw4w9WgXcQ", poster: "" },
      { name: "Rohit D.",  city: "Delhi",     result: "Saved 15 hrs / week with AI", course: "AI Tools for E-commerce",     youtubeId: "dQw4w9WgXcQ", poster: "" },
      { name: "Meera J.",  city: "Kochi",     result: "First 500 orders in 4 months", course: "Amazon FBA Launch Blueprint", youtubeId: "dQw4w9WgXcQ", poster: "" },
      { name: "Sahil T.",  city: "Chandigarh",result: "Landed 3 freelance clients", course: "Meta Ads Mastery",            youtubeId: "dQw4w9WgXcQ", poster: "" }
    ]
  },

  /* -------------------------------------------------------------------
     CATEGORIES (used for filter tabs / chips)
     ------------------------------------------------------------------- */
  categories: [
    { id: "marketing", label: "Marketing" },
    { id: "amazon",    label: "Amazon" },
    { id: "ai",        label: "AI" },
    { id: "business",  label: "Business" }
  ],

  /* -------------------------------------------------------------------
     COURSES
     Copy one whole object, change the slug + content, done.
     Fields:
       slug          unique, URL-safe → course.html?c=<slug>
       icon          one of the icon names in main.js (megaphone, cart, package, bot, rocket, target …)
       theme         two colours for the generated thumbnail gradient
       thumbnail     optional image URL (leave "" to use the gradient art)
       previewVideo  YouTube ID for the course-page preview modal
       dateAdded     YYYY-MM-DD (used by "Newest" sort)
       price / originalPrice in ₹ (numbers, no commas)
     ------------------------------------------------------------------- */
  courses: [

    /* ================================================================
       1. META ADS MASTERY
       ================================================================ */
    {
      slug: "meta-ads",
      title: "Meta Ads Mastery",
      tagline: "Run Facebook & Instagram ads that actually sell — from your first ₹500 test to profitable scale.",
      category: "marketing",
      icon: "megaphone",
      theme: ["#4F46E5", "#A855F7"],
      thumbnail: "",
      previewVideo: "dQw4w9WgXcQ",          // SWAP
      dateAdded: "2026-09-15",
      price: 2999,
      originalPrice: 9999,
      duration: "9h 40m",
      lessons: 48,
      language: "Hinglish",
      level: "Beginner → Advanced",
      rating: 4.8,                           // SWAP: real rating
      ratingCount: 2140,                     // SWAP
      learners: 12400,                       // SWAP
      badge: "Bestseller",
      enrollUrl: "https://rzp.io/l/REPLACE-meta-ads", // SWAP: Razorpay payment page link
      instructor: {
        name: "Amar Bedi",
        role: "Founder, ProSync Infotech · 10 yrs in e-commerce",
        photo: "",                           // SWAP: "images/amar.jpg"
        bio: "Amar has spent a decade building and scaling brands on Amazon and D2C. He has trained 40,000+ people and runs a 10,000+ seller community — every framework in this course is one his team uses on live ad accounts.",
        stats: [
          { value: "40,000+", label: "People trained" },
          { value: "10 yrs",  label: "Selling online" },
          { value: "10,000+", label: "Seller community" }
        ]
      },
      outcomes: [
        "Set up Business Manager, Pixel & Conversions API the right way",
        "Plan campaigns with a simple test → validate → scale framework",
        "Write hooks and ad copy that stop the scroll (with 50+ swipe examples)",
        "Build audiences that work in 2026 — broad, Advantage+ and lookalikes",
        "Read the numbers: CTR, CPM, CPA, ROAS — and know what to fix",
        "Scale winning ads without killing performance",
        "Run retargeting funnels for D2C, webinars and lead-gen",
        "Make UGC-style creatives on a zero budget"
      ],
      forWho: [
        "D2C founders who want to stop burning money on boosted posts",
        "Freelancers & marketers who want to sell ad management as a service",
        "Coaches and course creators running webinar funnels",
        "Beginners who have never opened Ads Manager"
      ],
      notFor: [
        "People looking for a 'one secret hack' to get rich overnight",
        "Anyone not willing to test with a small ad budget",
        "Advanced media buyers spending ₹10L+/month (you'll know most of this)"
      ],
      curriculum: [
        { title: "Foundations: How Meta's ad auction really works", lessons: [
          { title: "Welcome + how to get the most out of this course", duration: "06:12", preview: true },
          { title: "The ad auction explained in plain Hinglish", duration: "11:40", preview: true },
          { title: "Business Manager, ad accounts & page setup", duration: "14:05" },
          { title: "Pixel + Conversions API (CAPI) setup", duration: "18:22" },
          { title: "Avoiding ad-account bans & policy issues", duration: "09:48" }
        ]},
        { title: "Campaign structure that scales", lessons: [
          { title: "Choosing the right objective", duration: "10:15" },
          { title: "The test → validate → scale framework", duration: "16:30", preview: true },
          { title: "Budgets: CBO vs ABO in 2026", duration: "12:02" },
          { title: "Advantage+ Shopping campaigns", duration: "13:44" }
        ]},
        { title: "Creatives & copy that convert", lessons: [
          { title: "Anatomy of a winning ad", duration: "12:10" },
          { title: "50 hook formulas (swipe file)", duration: "15:55" },
          { title: "UGC-style videos with just a phone", duration: "17:20" },
          { title: "Static ads that still work", duration: "09:35" }
        ]},
        { title: "Audiences & targeting", lessons: [
          { title: "Broad vs interest vs lookalike", duration: "13:00" },
          { title: "Custom audiences from your data", duration: "10:42" },
          { title: "Retargeting funnels step-by-step", duration: "15:18" }
        ]},
        { title: "Analyse, optimise & scale", lessons: [
          { title: "Custom columns & reporting dashboard", duration: "11:25" },
          { title: "Diagnosing a bad campaign (live audit)", duration: "21:10" },
          { title: "Vertical & horizontal scaling", duration: "14:36" },
          { title: "Case study: ₹50K → ₹5L/month ad spend", duration: "19:48" }
        ]}
      ],
      bonuses: [
        { title: "Ad Hook Swipe File (500+ hooks)", value: 1999, icon: "zap" },
        { title: "Media-buying SOP & daily checklist", value: 1499, icon: "file" },
        { title: "Ready-made Ads Manager reporting template", value: 999, icon: "bar" },
        { title: "Private community access", value: 2999, icon: "users" }
      ],
      testimonials: [ /* SWAP: real learner reviews (with consent) */
        { name: "Arjun M.", city: "Surat", result: "ROAS 1.6x → 4.2x", text: "I was boosting posts and praying. The test-validate-scale framework alone fixed my account in 3 weeks." },
        { name: "Sahil T.", city: "Chandigarh", result: "3 freelance clients", text: "Bilkul practical course. I used the audit module to pitch local brands and closed 3 retainers." },
        { name: "Nidhi R.", city: "Mumbai", result: "CPA down 38%", text: "The creative module is gold. Our UGC ads now beat our agency's studio shoots." }
      ],
      faqs: [
        { q: "How much ad budget do I need to start?", a: "You can practise with as little as ₹300–₹500 per day. The course shows you how to test cheaply before you scale." },
        { q: "Is this course in Hindi or English?", a: "Lessons are in easy Hinglish with English slides, so it works for everyone." },
        { q: "Will this work for a service business, not just e-commerce?", a: "Yes. There are separate playbooks for D2C products, lead generation and webinar funnels." },
        { q: "How long do I have access?", a: "Lifetime. You also get every future update to the course for free." },
        { q: "Do I get a certificate?", a: "Yes — a ProSync Edu certificate of completion once you finish all modules." }
      ]
    },

    /* ================================================================
       2. AMAZON MARKETING & PPC
       ================================================================ */
    {
      slug: "amazon-ppc",
      title: "Amazon Marketing & PPC",
      tagline: "Cut your ACoS, rank your products and turn Amazon Ads into a profit engine.",
      category: "amazon",
      icon: "target",
      theme: ["#FF6B2C", "#F59E0B"],
      thumbnail: "",
      previewVideo: "dQw4w9WgXcQ",          // SWAP
      dateAdded: "2026-07-02",
      price: 3499,
      originalPrice: 11999,
      duration: "11h 15m",
      lessons: 56,
      language: "Hinglish",
      level: "Intermediate",
      rating: 4.9,                           // SWAP
      ratingCount: 1820,                     // SWAP
      learners: 9800,                        // SWAP
      badge: "Trending",
      enrollUrl: "https://rzp.io/l/REPLACE-amazon-ppc", // SWAP
      instructor: {
        name: "Amar Bedi",
        role: "Amazon seller since 2016 · 40,000+ trained",
        photo: "",
        bio: "Amar has managed Amazon accounts across categories — from home & kitchen to beauty — and built ProSync's Amazon services team. This course is the exact PPC playbook his team runs for client brands.",
        stats: [
          { value: "40,000+", label: "People trained" },
          { value: "10 yrs",  label: "On Amazon" },
          { value: "10,000+", label: "Seller community" }
        ]
      },
      outcomes: [
        "Understand Sponsored Products, Brands & Display — and when to use each",
        "Do keyword research that finds profitable, low-competition terms",
        "Structure campaigns for launch, ranking and profit phases",
        "Read search-term reports and harvest winning keywords weekly",
        "Bring ACoS down without losing sales",
        "Use bids, placements and dayparting like a pro",
        "Optimise listings (title, images, A+) to lift conversion rate",
        "Build a weekly 30-minute PPC routine you can actually stick to"
      ],
      forWho: [
        "Amazon sellers whose ad spend is eating their margins",
        "Brand owners launching new ASINs who need early sales velocity",
        "Account managers and freelancers handling client stores",
        "Sellers who tried auto campaigns and got stuck"
      ],
      notFor: [
        "People who haven't listed a single product yet (start with FBA Launch Blueprint)",
        "Sellers looking for done-for-you management",
        "Anyone not willing to check their reports weekly"
      ],
      curriculum: [
        { title: "Amazon Ads fundamentals", lessons: [
          { title: "Welcome + course roadmap", duration: "05:40", preview: true },
          { title: "How Amazon's A9/A10 ranking connects to ads", duration: "13:15", preview: true },
          { title: "Ad types: SP, SB, SD, video", duration: "12:30" },
          { title: "Key metrics: ACoS, TACoS, ROAS, CVR", duration: "10:50" }
        ]},
        { title: "Keyword research & campaign structure", lessons: [
          { title: "Finding keywords with free + paid tools", duration: "18:05" },
          { title: "Exact, phrase, broad & product targeting", duration: "14:20" },
          { title: "The launch → rank → profit campaign structure", duration: "17:45", preview: true },
          { title: "Naming conventions & portfolio setup", duration: "08:10" }
        ]},
        { title: "Optimisation playbook", lessons: [
          { title: "Reading search-term reports", duration: "15:30" },
          { title: "Negative keywords that save lakhs", duration: "11:55" },
          { title: "Bid strategy & placement modifiers", duration: "13:40" },
          { title: "Dayparting & budget pacing", duration: "09:25" }
        ]},
        { title: "Listing & conversion", lessons: [
          { title: "Titles & bullets that rank and convert", duration: "16:10" },
          { title: "Main images & A+ content checklist", duration: "12:48" },
          { title: "Reviews, ratings & coupons strategy", duration: "10:30" }
        ]},
        { title: "Scale & case studies", lessons: [
          { title: "Sponsored Brands video ads", duration: "12:15" },
          { title: "Case study: ACoS 48% → 19%", duration: "22:05" },
          { title: "Your weekly 30-minute PPC routine", duration: "09:50" }
        ]}
      ],
      bonuses: [
        { title: "Keyword research spreadsheet", value: 1499, icon: "file" },
        { title: "Bulk-sheet PPC templates", value: 2499, icon: "bar" },
        { title: "Listing optimisation checklist", value: 999, icon: "check" },
        { title: "Private seller community access", value: 2999, icon: "users" }
      ],
      testimonials: [ /* SWAP */
        { name: "Farah K.", city: "Hyderabad", result: "ACoS 48% → 19%", text: "The negative-keyword module paid for the course in the first week. Finally my ads make money." },
        { name: "Deepak V.", city: "Ahmedabad", result: "2x organic rank", text: "The launch → rank → profit structure is so simple. My main ASIN hit page 1 for 6 keywords." },
        { name: "Ritu A.", city: "Noida", result: "Managing 5 client stores", text: "I now run PPC for 5 brands as a freelancer. The weekly routine keeps it to a few hours." }
      ],
      faqs: [
        { q: "Do I need an active Amazon seller account?", a: "Yes, to apply the lessons you should have a seller account with at least one live product." },
        { q: "Will this work for Amazon.in and Amazon.com?", a: "Yes. The strategy is the same; we point out marketplace-specific differences where they matter." },
        { q: "Which tools do I need?", a: "You can do everything with free tools. We also show optional paid tools like Helium 10." },
        { q: "How long do I have access?", a: "Lifetime access, including all future updates." },
        { q: "Is there a refund policy?", a: "Yes — 7-day no-questions-asked refund." }
      ]
    },

    /* ================================================================
       3. AMAZON FBA LAUNCH BLUEPRINT
       ================================================================ */
    {
      slug: "amazon-fba",
      title: "Amazon FBA Launch Blueprint",
      tagline: "Go from product idea to your first 100 orders on Amazon — step by step, no guesswork.",
      category: "amazon",
      icon: "package",
      theme: ["#0EA5E9", "#4F46E5"],
      thumbnail: "",
      previewVideo: "dQw4w9WgXcQ",          // SWAP
      dateAdded: "2026-05-20",
      price: 4999,
      originalPrice: 14999,
      duration: "14h 30m",
      lessons: 72,
      language: "Hinglish",
      level: "Beginner",
      rating: 4.8,                           // SWAP
      ratingCount: 3260,                     // SWAP
      learners: 15600,                       // SWAP
      badge: "Bestseller",
      enrollUrl: "https://rzp.io/l/REPLACE-amazon-fba", // SWAP
      instructor: {
        name: "Amar Bedi",
        role: "Founder, ProSync Infotech · 10 yrs on Amazon",
        photo: "",
        bio: "Amar started as a small seller and built multiple brands on Amazon. Through ProSync he has helped thousands of first-time sellers launch — including sourcing from India and China.",
        stats: [
          { value: "40,000+", label: "People trained" },
          { value: "10 yrs",  label: "On Amazon" },
          { value: "10,000+", label: "Seller community" }
        ]
      },
      outcomes: [
        "Find a profitable product using data, not gut feeling",
        "Source from Indian manufacturers or China (Yiwu / Alibaba) safely",
        "Calculate real profit after fees, GST, shipping and ads",
        "Register your brand, GST and Amazon seller account",
        "Create a listing that ranks — keywords, images and A+",
        "Send inventory to FBA and avoid costly mistakes",
        "Launch with ads and get your first reviews the right way",
        "Plan your second and third product to build a real brand"
      ],
      forWho: [
        "Complete beginners who want to start an online business",
        "Offline traders and manufacturers who want to sell on Amazon",
        "Working professionals building a side income",
        "Existing sellers struggling with FBA operations"
      ],
      notFor: [
        "People without any budget for inventory (₹50K+ recommended)",
        "Anyone looking for passive income with zero effort",
        "Dropshippers who don't want to hold stock"
      ],
      curriculum: [
        { title: "The Amazon opportunity", lessons: [
          { title: "Welcome + what you'll build", duration: "07:05", preview: true },
          { title: "FBA vs Easy Ship vs Self Ship", duration: "12:40", preview: true },
          { title: "Business setup: GST, brand name, bank", duration: "15:20" },
          { title: "Seller Central account walkthrough", duration: "18:30" }
        ]},
        { title: "Product research", lessons: [
          { title: "The 7-point product scorecard", duration: "16:45", preview: true },
          { title: "Finding demand with Amazon data", duration: "19:10" },
          { title: "Competition & review analysis", duration: "14:25" },
          { title: "Profit calculator: fees, GST, ads", duration: "17:55" }
        ]},
        { title: "Sourcing & branding", lessons: [
          { title: "Sourcing in India: clusters & wholesale", duration: "15:40" },
          { title: "Sourcing from China: Alibaba & Yiwu", duration: "21:15" },
          { title: "Samples, negotiation & quality checks", duration: "13:30" },
          { title: "Brand Registry & trademark basics", duration: "11:20" }
        ]},
        { title: "Listing & FBA operations", lessons: [
          { title: "Keyword-rich titles & bullets", duration: "14:50" },
          { title: "Product photography brief", duration: "10:35" },
          { title: "Creating your FBA shipment", duration: "16:05" },
          { title: "Inventory planning & IPI score", duration: "12:10" }
        ]},
        { title: "Launch & first 100 orders", lessons: [
          { title: "Launch-week PPC plan", duration: "15:25" },
          { title: "Getting genuine early reviews", duration: "11:40" },
          { title: "Deals, coupons & Prime Day", duration: "10:15" },
          { title: "Case study: ₹8L in the first 90 days", duration: "23:30" }
        ]}
      ],
      bonuses: [
        { title: "Product research scorecard (Sheets)", value: 1999, icon: "bar" },
        { title: "Verified supplier contact checklist", value: 2999, icon: "package" },
        { title: "FBA profit calculator", value: 1499, icon: "file" },
        { title: "Live monthly Q&A with the team", value: 4999, icon: "users" }
      ],
      testimonials: [ /* SWAP */
        { name: "Priya S.", city: "Jaipur", result: "₹8L in 90 days", text: "I had zero e-commerce experience. Followed the blueprint module by module and crossed ₹8L in 3 months." },
        { name: "Meera J.", city: "Kochi", result: "First 500 orders", text: "The sourcing module saved me from a bad supplier. Worth it for that one lesson alone." },
        { name: "Karan P.", city: "Ludhiana", result: "Launched 3 ASINs", text: "Proper step-by-step. The profit calculator stopped me from launching a product that would've lost money." }
      ],
      faqs: [
        { q: "How much money do I need to start?", a: "We recommend ₹50,000–₹1,00,000 for your first inventory, samples and launch ads. The course shows how to start lean." },
        { q: "Do I need GST to sell on Amazon?", a: "For most categories, yes. The course walks you through registration and the exceptions." },
        { q: "I have a full-time job. Can I do this?", a: "Yes. Lessons are short and self-paced, and many of our learners started part-time." },
        { q: "Does it cover selling outside India?", a: "The core process is the same; there is a bonus lesson on Amazon.com and global selling." },
        { q: "What if it's not for me?", a: "You're covered by our 7-day no-questions-asked refund." }
      ]
    },

    /* ================================================================
       4. AI TOOLS FOR E-COMMERCE
       ================================================================ */
    {
      slug: "ai-ecommerce",
      title: "AI Tools for E-commerce",
      tagline: "Use ChatGPT, Claude and AI image & video tools to do a week's e-commerce work in a day.",
      category: "ai",
      icon: "bot",
      theme: ["#10B981", "#0EA5E9"],
      thumbnail: "",
      previewVideo: "dQw4w9WgXcQ",          // SWAP
      dateAdded: "2026-10-28",
      price: 1999,
      originalPrice: 5999,
      duration: "6h 20m",
      lessons: 34,
      language: "Hinglish",
      level: "All levels",
      rating: 4.7,                           // SWAP
      ratingCount: 640,                      // SWAP
      learners: 3100,                        // SWAP
      badge: "New",
      enrollUrl: "https://rzp.io/l/REPLACE-ai-ecommerce", // SWAP
      instructor: {
        name: "Amar Bedi",
        role: "Founder, ProSync Infotech · builds AI tools for sellers",
        photo: "",
        bio: "Amar's team uses AI every day to research products, write listings, create ad creatives and automate customer support. This course packages those workflows so you can copy them.",
        stats: [
          { value: "40,000+", label: "People trained" },
          { value: "10 yrs",  label: "In e-commerce" },
          { value: "10,000+", label: "Seller community" }
        ]
      },
      outcomes: [
        "Write prompts that give usable, on-brand output every time",
        "Generate Amazon & Shopify listings in minutes",
        "Create product photos and lifestyle images with AI",
        "Make short ad videos and reels with AI tools",
        "Do product & competitor research 10x faster",
        "Automate customer replies and review analysis",
        "Build simple no-code automations for daily tasks"
      ],
      forWho: [
        "Sellers and D2C founders doing everything themselves",
        "Marketers who want to produce more content, faster",
        "Freelancers who want to add AI services to their offer",
        "Complete beginners curious about AI (no coding needed)"
      ],
      notFor: [
        "Developers looking for AI model training or coding",
        "People expecting AI to run their business with zero input"
      ],
      curriculum: [
        { title: "AI foundations for sellers", lessons: [
          { title: "Welcome + the AI toolkit we use", duration: "06:30", preview: true },
          { title: "Prompting 101: the RCTF formula", duration: "12:15", preview: true },
          { title: "Choosing the right tool for the job", duration: "09:40" }
        ]},
        { title: "Listings & content", lessons: [
          { title: "Amazon listing in 10 minutes", duration: "14:05" },
          { title: "Brand voice prompts for D2C", duration: "11:20" },
          { title: "SEO blogs & product descriptions", duration: "10:45" }
        ]},
        { title: "Images & video", lessons: [
          { title: "AI product photography", duration: "16:30", preview: true },
          { title: "Lifestyle & infographic images", duration: "13:10" },
          { title: "AI reels & ad videos", duration: "15:50" }
        ]},
        { title: "Research & automation", lessons: [
          { title: "Competitor & review mining with AI", duration: "13:25" },
          { title: "Customer support reply bank", duration: "09:15" },
          { title: "No-code automations for daily tasks", duration: "17:40" }
        ]}
      ],
      bonuses: [
        { title: "300+ ready-to-use e-commerce prompts", value: 1499, icon: "sparkles" },
        { title: "AI tool stack cheat sheet", value: 499, icon: "file" },
        { title: "Listing generator template", value: 999, icon: "zap" }
      ],
      testimonials: [ /* SWAP */
        { name: "Rohit D.", city: "Delhi", result: "15 hrs saved / week", text: "My listings, ad copy and support replies now take a fraction of the time. Super practical." },
        { name: "Ananya G.", city: "Pune", result: "₹0 photoshoot cost", text: "The AI product photography lesson replaced our ₹25K shoots for secondary images." },
        { name: "Zubair H.", city: "Srinagar", result: "New AI service offer", text: "I added AI content packages to my freelance offer and doubled my monthly billing." }
      ],
      faqs: [
        { q: "Do I need paid AI subscriptions?", a: "No. Most workflows work on free plans. We mention where a paid plan is worth it." },
        { q: "I'm not technical. Will I understand?", a: "Yes — no coding at all. Everything is shown click by click." },
        { q: "Will the course stay updated as AI tools change?", a: "Yes. We update lessons as tools change and you get updates free for life." },
        { q: "Is there a certificate?", a: "Yes, a ProSync Edu certificate on completion." }
      ]
    }
  ]
};
