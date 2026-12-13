import { storageImage } from "@/lib/firebase";

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  id: number;
  name: string;
  description: string;
  image: string;
  link?: string;
  links?: ProjectLink[];
  github?: string;
  status?: "live" | "discontinued" | "building";
  projectBg: string;
  slug: string;
};

export const projects: Project[] = [
  {
    id: 18,
    name: "Arbiter",
    description:
      "My studio. A docs-style site at arbiterpm.com, an invoice desk on Stripe, and Ruliad, the open-source platform underneath.",
    image: storageImage("/images/projects/arbiter.png"),
    links: [
      { label: "arbiterpm.com", href: "https://arbiterpm.com" },
      { label: "Ruliad on GitHub", href: "https://github.com/bennettchamberlain/Arbiter-Ruliad" },
    ],
    status: "live",
    projectBg: storageImage("/images/projects/arbiter.png"),
    slug: "arbiter",
  },
  {
    id: 19,
    name: "Trading IDE",
    description:
      "A new trading workspace built on nearly five years of building trading algorithms. Charts, replay, backtests, and paper trading on one Rust engine that runs natively or in the browser.",
    image: storageImage("/images/projects/trading-ide.png"),
    link: "https://trading.arbiterpm.com",
    status: "building",
    projectBg: storageImage("/images/projects/trading-ide.png"),
    slug: "trading-ide",
  },
  {
    id: 20,
    name: "Climatepalooza Calculator",
    description:
      "A carbon scoring calculator for live events, built for One Atmosphere's Climatepalooza certification. Four categories, a star rating, and an AI guess at how your crowd gets there.",
    image: storageImage("/images/projects/climatepalooza-calculator.png"),
    links: [
      { label: "Calculator", href: "https://climatepaloozacert.oneatmosphere.org" },
      { label: "One Atmosphere", href: "https://oneatmosphere.org/climatepalooza-certification" },
    ],
    status: "live",
    projectBg: storageImage("/images/projects/climatepalooza-calculator.png"),
    slug: "climatepalooza-calculator",
  },
  {
    id: 21,
    name: "Block Clean",
    description:
      "A two-hour hack at the Elastic × Mistral SF Hack Night. Open 311 jobs a neighbor can finish on foot, matched to the shops on that block.",
    image: storageImage("/images/projects/block-clean.png"),
    github: "https://github.com/bennettchamberlain/Make-SF-Better/tree/main/block_clean",
    status: "building",
    projectBg: storageImage("/images/projects/block-clean.png"),
    slug: "block-clean",
  },
  {
    id: 22,
    name: "Nuwa",
    description:
      "Traditional Chinese Medicine food therapy, in an app. Take a photo of your tongue, answer five questions, and get a food guide for your pattern and where you live.",
    image: storageImage("/images/projects/nuwa.png"),
    link: "https://five-element-foods.chamberlain-bennett.workers.dev",
    status: "live",
    projectBg: storageImage("/images/projects/nuwa.png"),
    slug: "nuwa",
  },
  {
    id: 23,
    name: "Practical Counsel",
    description:
      "A product compliance agent. It reads your product, checks it against federal and state rules, and hands back a redlined copy for a lawyer to sign off on.",
    image: storageImage("/images/projects/practical-counsel.png"),
    link: "https://practical-counsel-marketing.pages.dev",
    status: "building",
    projectBg: storageImage("/images/projects/practical-counsel.png"),
    slug: "practical-counsel",
  },
  {
    id: 24,
    name: "Sideclaw",
    description:
      "A self-hosted operating layer for every machine I own. A dashboard, a daemon, a knowledge graph, and a task queue that asks before it does anything risky.",
    image: storageImage("/images/projects/sideclaw.png"),
    status: "building",
    projectBg: storageImage("/images/projects/sideclaw.png"),
    slug: "sideclaw",
  },
  {
    id: 25,
    name: "Filmmaking Survival Course",
    description:
      "Aaron Tran's film business course, moved off WordPress and rebuilt on Cloudflare. Co-built with Aaron. Fifteen sections, 76 lessons, video that actually scrubs.",
    image: storageImage("/images/projects/filmmaking-survival-course.png"),
    link: "https://film-course.chamberlain-bennett.workers.dev",
    status: "live",
    projectBg: storageImage("/images/projects/filmmaking-survival-course.png"),
    slug: "filmmaking-survival-course",
  },
  {
    id: 26,
    name: "Bella Renee Merch Store",
    description:
      "An online merch store for Bella Renee, an LA EDM and drum and bass artist. Next.js, Sanity, and a cart that remembers you.",
    image: storageImage("/images/projects/bella-renee-merch-store.png"),
    link: "https://bella-renee-frontend.vercel.app",
    status: "live",
    projectBg: storageImage("/images/projects/bella-renee-merch-store.png"),
    slug: "bella-renee-merch-store",
  },
  {
    id: 27,
    name: "Napalm Opinionated Redesign",
    description:
      "My take on Wes Johnson's Napalm. The same graph database ideas, rebuilt so one laptop is a complete cluster and the computers you own can join it.",
    image: storageImage("/images/projects/napalm-opinionated-redesign.png"),
    links: [
      { label: "Napalm by Wes Johnson", href: "https://napalmdata.com" },
      { label: "Gel", href: "https://www.geldata.com/" },
    ],
    status: "building",
    projectBg: storageImage("/images/projects/napalm-opinionated-redesign.png"),
    slug: "napalm-opinionated-redesign",
  },
  {
    id: 28,
    name: "Julius' Castle",
    description:
      "A redesign for the restaurant on Telegraph Hill, timed to its reopening. A timeline of 177 years, a before-and-after slider, and a lot of old photos.",
    image: storageImage("/images/projects/julius-castle.png"),
    status: "building",
    projectBg: storageImage("/images/projects/julius-castle.png"),
    slug: "julius-castle",
  },
  {
    id: 29,
    name: "Aki's India Guide",
    description:
      "A bilingual site for Aki, a guide in Delhi. Fair prices, trusted drivers, scam warnings, and one button that opens WhatsApp.",
    image: storageImage("/images/projects/akis-india-guide.png"),
    status: "building",
    projectBg: storageImage("/images/projects/akis-india-guide.png"),
    slug: "akis-india-guide",
  },
  {
    id: 0,
    name: "Lita Hotels",
    description:
      "A robot hotel stood up in 90 days. Several robot types, an elevator on a reverse-engineered protocol, and guest requests over SMS.",
    image: storageImage("/images/projects/lita-hotels.jpg"),
    links: [
      { label: "Watch", href: "https://www.youtube.com/watch?v=bzdVsxfPiUs" },
      { label: "Essay", href: "https://hook.org/anselm/essays/medium/elevator-pitch" },
    ],
    status: "live",
    projectBg: storageImage("/images/projects/lita-hotels.jpg"),
    slug: "lita-hotels",
  },
  {
    id: 1,
    name: "StudioTimes",
    description:
      "Studio booking and ops. The product is live, and so is the community next door.",
    image: storageImage("/images/studiotimes-logo.png"),
    links: [
      { label: "studiotimes.io", href: "https://studiotimes.io" },
      { label: "community.studiotimes.io", href: "https://community.studiotimes.io" },
    ],
    status: "live",
    projectBg: storageImage("/images/studiotimes-logo.png"),
    slug: "studiotimes",
  },
  {
    id: 2,
    name: "Black Soldier Fly",
    description:
      "Published paper on when and where black soldier flies breed. I built the climate data behind the temporal patterns and the biogeographical hotspots.",
    image: storageImage("/images/projects/bsf.png"),
    link: "https://www.researchgate.net/publication/407068727_When_and_where_Data_insights_for_identifying_temporal_patterns_in_BSF_behavior_and_biogeographical_hotspots",
    status: "live",
    projectBg: storageImage("/images/projects/bsf.png"),
    slug: "black-soldier-fly",
  },
  {
    id: 3,
    name: "Ciel Ouvert",
    description:
      "Festival site for Ciel Ouvert, including a catalog of 127 Belgian films about the prison system.",
    image: storageImage("/images/projects/ciel-ouvert.png"),
    links: [
      { label: "Site", href: "https://www.ciel-ouvert.be/en" },
      { label: "Catalog", href: "https://www.ciel-ouvert.be/en/catalog" },
    ],
    status: "live",
    projectBg: storageImage("/images/projects/ciel-ouvert.png"),
    slug: "ciel-ouvert",
  },
  {
    id: 4,
    name: "genreless",
    description:
      "Site and archive for genreless Media, plus a 3D globe portfolio for Jackie Radinsky on the same Sanity backend. Creative direction, release rollouts, photography, and commercial production.",
    image: storageImage("/images/projects/genreless.png"),
    link: "https://www.genreless.media/",
    status: "live",
    projectBg: storageImage("/images/projects/genreless.png"),
    slug: "genreless",
  },
  {
    id: 5,
    name: "miniCEO",
    description:
      "A sales CRM that keeps the pipeline simple and does the busywork underneath. The product and the site.",
    image: storageImage("/images/projects/miniceo-site.png"),
    links: [
      { label: "Site", href: "https://miniceocrm.com/" },
      { label: "App", href: "https://app.miniceocrm.com/" },
    ],
    status: "live",
    projectBg: storageImage("/images/projects/miniceo-site.png"),
    slug: "miniceo",
  },
  {
    id: 6,
    name: "Rent Fiesta",
    description:
      "Booking for party vendors. Planners find a service, vendors run the business, on the web and in the app.",
    image: storageImage("/images/projects/rentfiesta.png"),
    link: "https://rentfiestausa.com/",
    status: "live",
    projectBg: storageImage("/images/projects/rentfiesta.png"),
    slug: "rent-fiesta",
  },
  {
    id: 7,
    name: "Sadie Scott",
    description:
      "Photography portfolio for Sadie Scott, rebuilt on Next.js and Sanity.",
    image: storageImage("/images/projects/sadie-scott.jpg"),
    link: "https://sadiescott.com/",
    status: "building",
    projectBg: storageImage("/images/projects/sadie-scott.jpg"),
    slug: "sadie-scott",
  },
  {
    id: 8,
    name: "Steady Fence & Railing",
    description:
      "Quote builder for a San Francisco railing company. Draw the rail, see the price, email the diagram.",
    image: storageImage("/images/projects/steadyfnr.png"),
    link: "https://www.steadyfnr.com/",
    status: "live",
    projectBg: storageImage("/images/projects/steadyfnr.png"),
    slug: "steady-fence-and-railing",
  },
  {
    id: 9,
    name: "Superhot Fabrication",
    description:
      "Site for a metal shop. Process, gallery, and shop, with the shop's actual energy.",
    image: storageImage("/images/projects/superhot.png"),
    link: "https://superhotfab.com/",
    status: "live",
    projectBg: storageImage("/images/projects/superhot.png"),
    slug: "superhot-fabrication",
  },
  {
    id: 10,
    name: "The 80% Bill",
    description:
      "A pledge and a voter guide for 21 bills most Americans already agree on. More than 25,000 pledges.",
    image: storageImage("/images/projects/eighty-percent.png"),
    link: "https://the80percentbill.com/",
    status: "live",
    projectBg: storageImage("/images/projects/eighty-percent.png"),
    slug: "the-80-percent-bill",
  },
  {
    id: 11,
    name: "Webbed Feet",
    description:
      "Montreal radio, drawn as a map of artists, collaborators, and the people who shaped them.",
    image: storageImage("/images/projects/webbed-feet.png"),
    link: "https://www.webbedfeet.com/",
    status: "live",
    projectBg: storageImage("/images/projects/webbed-feet.png"),
    slug: "webbed-feet",
  },
  {
    id: 12,
    name: "Baked Cravings",
    description:
      "Site and marketing for a bakery where nothing is allowed to touch a nut. Cupcakes, brownies, and customers who read every label.",
    image: storageImage("/images/projects/baked-cravings.png"),
    link: "https://www.bakedcravings.com/",
    status: "live",
    projectBg: storageImage("/images/projects/baked-cravings.png"),
    slug: "baked-cravings",
  },
  {
    id: 13,
    name: "Transcend Collective",
    description:
      "Storefront for a Los Angeles streetwear label, sitting on Shopify.",
    image: storageImage("/images/projects/transcend.jpg"),
    link: "https://www.transcendcollective.la/",
    status: "live",
    projectBg: storageImage("/images/projects/transcend.jpg"),
    slug: "transcend-collective",
  },
  {
    id: 14,
    name: "Companion Intelligence",
    description:
      "One surface for a completely local ecosystem: self-hosted server infra, digital memory, and a harness layer for agents and apps you own. Live in production.",
    image: storageImage("/images/ci-logo.svg"),
    link: "https://ci.computer",
    status: "live",
    projectBg: storageImage("/images/ci-logo.svg"),
    slug: "companion-intelligence",
  },
  {
    id: 15,
    name: "Event Ticketing Web App",
    description:
      "Guest, press, and hotel ticketing for the Mr. Brainwash Art Museum in Beverly Hills. Automated email with a QR code that scanned at the door.",
    image: storageImage("/images/tickets-thumb.png"),
    link: "https://www.mrbrainwashartmuseum.com/tickets/",
    status: "live",
    projectBg: storageImage("/images/tickets-thumb.png"),
    slug: "event-ticketing-web-app",
  },
  {
    id: 16,
    name: "Street Art iPad App",
    description:
      "Mr. Brainwash Paints. An easy Photoshop-style toy preloaded with his assets, splatter brushes, stencils, and layers.",
    image: storageImage("/images/paintapp-still-1.png"),
    status: "live",
    projectBg: storageImage("/images/paintapp-still-1.png"),
    slug: "street-art-ipad-app",
  },
  {
    id: 17,
    name: "This Site",
    description:
      "Personal site, rebuilt. Next.js, 8px black frames, copy in the repo. No Firebase.",
    image: storageImage("/images/headshot.jpg"),
    github: "https://github.com/bennettchamberlain/bdc-portfolio-website",
    status: "building",
    projectBg: storageImage("/images/headshot.jpg"),
    slug: "this-site",
  },
  {
    id: 23,
    name: "Blake Chamberlain",
    description:
      "Art portfolio for Blake Chamberlain. Paint, print, pencil, and photo, with a scroll-morph brand lockup and full-screen lightbox galleries.",
    image: storageImage("/images/projects/blake-chamberlain.png"),
    link: "https://blakechamberla.in",
    github: "https://github.com/bennettchamberlain/blakechamberla.in",
    status: "live",
    projectBg: storageImage("/images/projects/blake-chamberlain.png"),
    slug: "blake-chamberlain",
  },
];
