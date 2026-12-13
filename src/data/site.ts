export const site = {
  name: "Bennett Chamberlain",
  shortName: "Bennett",
  wordmark: "BENNETT",
  handle: "BENNETT CHAMBERLAIN",
  title: "Bennett Chamberlain — Software Engineer",
  description:
    "Software engineer, project manager, and lifelong student. Pixel-perfect designs, cross-platform applications, full-stack websites.",
  email: "Chamberlain.Bennett@gmail.com",
  calendar: "https://calendar.app.google/jqssrh7DXJjift1r9",
  github: "https://github.com/bennettchamberlain",
  linkedin: "https://www.linkedin.com/in/bennett-chamberlain-300624143",
  roles: ["Software Engineer", "Systems Architect", "Project Manager"],
  tagline: "I build software.",
  blurb:
    "Pixel-perfect designs. Cross-platform applications. Full-stack websites.",
  marquee:
    "Pixel perfect designs. Cross-platform applications. Full-stack websites.",
};

export const about = {
  intro: `I was born in Denver, and since then I've lived in New Jersey, Manhattan, San Francisco, Westchester, and Blacksburg, Virginia, where I studied applied economics at Virginia Tech and added a computer science minor.

I build software, and the work has taken me to some odd rooms. I wrote the ticketing for a museum on Rodeo Drive, then the iPad app for its gift shop, which is a joke [Banksy's documentary about the museum's owner](https://en.wikipedia.org/wiki/Exit_Through_the_Gift_Shop) already made. I spent 90 days living in a hotel where robots ride the only elevator and shipped the software that keeps them out of the guests' way. I put 127 Belgian prison films into a catalog. I'm the CEO of StudioTimes, a booking marketplace for recording studios, and I built memory software for Companion Intelligence, so your stuff lives on a computer you own.

This is, by my count, the fifth repo that has tried to be my personal website. The earlier ones were Flutter. I still like Flutter.

Outside the code: pool, surfing, poker, guitar, skiing, and French, in an order of skill I'm not going to disclose.

Every project below has a short write-up, and the links are inside the writing. If you'd rather talk, the Book a Meeting button is right up there.`,
  location:
    "Born in Denver. I've lived in New Jersey, Manhattan, San Francisco, Westchester, and Blacksburg.",
  philosophy:
    "Find what you love that fuels your vision. Iterate, improve, repeat, and make time to enjoy life.",
};

export const experience = [
  {
    company: "Companion Intelligence",
    role: "Senior Software Engineer",
    duration: "Jun 2025 — Dec 2025, Jun 2026 — Nov 2026",
    location: "Los Angeles",
    initials: "CI",
    points: [
      "Started the company. The ecosystem is an operating system, a digital-memory platform, an agent harness, and the Hub.",
      "The Hub is the private server. Its store downloads apps and runs them on your own machine. Live in production.",
    ],
    skills: ["Local AI", "Tauri", "Docker"],
  },
  {
    company: "Lita Hotels",
    role: "Systems Engineer",
    duration: "Dec 2025 — Jun 2026",
    location: "Los Angeles",
    initials: "LH",
    points: [
      "Lived on site for 90 days and shipped the robotics stack. Four robot types and the building's only elevator, on a multi-floor map. Live in production.",
      "Reverse-engineered the elevator protocol so robots can call it, ride it, and get off without trapping a guest.",
    ],
    skills: ["Robotics", "UDP", "Python"],
  },
  {
    company: "StudioTimes",
    role: "Founder & CEO",
    duration: "Feb 2024 — Present",
    location: "Los Angeles",
    initials: "ST",
    points: [
      "Founded the marketplace that books recording studios, and still run it as CEO.",
      "Hundreds of studios and thousands of sessions booked through the product.",
    ],
    skills: ["Next.js", "Payments", "CI/CD"],
  },
  {
    company: "Mr Brainwash Art Museum",
    role: "Full Stack Developer, for Thierry Guetta",
    duration: "Jul 2022 — Mar 2024",
    location: "Beverly Hills",
    initials: "MB",
    points: [
      "Worked for Thierry Guetta, the pop artist known as Mr. Brainwash.",
      "Led three engineers on museum ticketing. More than 250,000 tickets issued while I was there.",
      "Shipped QR tickets, a door scanner, the gift-shop iPad, and Mr. Brainwash Paints.",
    ],
    skills: ["Flutter", "iOS", "Python", "AWS"],
  },
  {
    company: "JLI Strategies",
    role: "Automated Trading",
    duration: "Sept 2020 — June 2022",
    location: "San Francisco",
    initials: "JL",
    points: [
      "Helped manage $13M of personal money at the fund with automated trading strategies.",
    ],
    skills: ["Python", "Trading", "Markets"],
  },
  {
    company: "Kaspian IT Consulting",
    role: "Website Developer & Project Manager",
    duration: "Dec 2018 — May 2020",
    location: "Blacksburg",
    initials: "KA",
    points: [
      "Sold a real estate model that priced houses from beds, baths, acreage, and distance to schools.",
      "Managed the outsourced developers who built it.",
    ],
    skills: ["Python", "PHP", "Project Management"],
  },
  {
    company: "COINS, Virginia Tech",
    role: "Energy Analyst",
    duration: "Nov 2018 — May 2020",
    location: "Blacksburg",
    initials: "CO",
    points: [
      "Invested up to $1MM for the Virginia Tech Foundation through Commodity Investing by Students, the student-managed commodity club.",
      "Traded futures-based ETFs, ETNs, and covered calls. Built the models in Excel and Python, then pitched the trades.",
    ],
    skills: ["Python", "Excel", "Commodities"],
  },
  {
    company: "Huntsman Leadership Scholarship",
    role: "Sigma Chi Scholar",
    duration: "Horizons Leadership Summit",
    location: "Virginia Tech",
    initials: "HL",
    points: [
      "Graduate of the Horizons Huntsman Leadership Summit, a selective leadership program. About 1% of Sigma Chi alumni finish it.",
    ],
    skills: ["Leadership"],
  },
  {
    company: "Forte Capital Group",
    role: "Fintech Intern",
    duration: "May 2019 — Aug 2019",
    location: "New York",
    initials: "FC",
    points: [
      "Wrote Python scrapers over appraisals and tax records so brokers could find leads. Client acquisition cost dropped 50%.",
    ],
    skills: ["Python", "Excel", "Finance"],
  },
  {
    company: "Nicholas and Lence Communications",
    role: "PR Intern",
    duration: "Dec 2017 — Aug 2018",
    location: "New York",
    initials: "NL",
    points: [
      "Built media lists, modeled the spreadsheets, and ran pieces of each client's PR plan.",
    ],
    skills: ["Writing", "Excel"],
  },
];

export const education = {
  school: "Virginia Tech",
  degree: "Bachelor's in Applied Economics, Minor in Computer Science",
  duration: "Aug 2016 — May 2020",
  location: "Blacksburg",
};

export const skillGroups = [
  {
    title: "Certification",
    note: "Passed in 2024.",
    items: ["Google Cloud Professional Cloud Architect"],
  },
  {
    title: "Interests",
    note: "The regular ones, plus the ones that stick.",
    items: [
      "Pool",
      "Soccer",
      "Tennis",
      "Golf",
      "Skiing",
      "Guitar",
      "Basketball",
      "Surfing",
      "Poker",
      "Hiking",
      "French",
    ],
  },
  {
    title: "Soft skills",
    note: "How the work actually gets finished.",
    items: ["Communication", "Leadership", "Teaching", "Writing", "Project management"],
  },
  {
    title: "Languages and frameworks",
    note: "What I write the product in.",
    items: [
      "TypeScript",
      "JavaScript",
      "Python",
      "Rust",
      "C++",
      "C#",
      "Dart",
      "HTML",
      "CSS",
      "React",
      "Next.js",
      "Flutter",
      "Node.js",
      "Tailwind",
      "Django",
    ],
  },
  {
    title: "Platforms and delivery",
    note: "The three clouds, down at the network and identity layer, not the console homepage.",
    items: [
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "GCP VPC",
      "Shared VPC",
      "Cloud NAT",
      "Private Service Connect",
      "Cloud Load Balancing",
      "Cloud Armor",
      "Cloud DNS",
      "GKE",
      "Cloud Run",
      "Cloud Build",
      "Artifact Registry",
      "IAM conditions",
      "Pub/Sub",
      "AWS VPC",
      "AWS IAM",
      "KMS",
      "ALB",
      "Route 53",
      "CloudFront",
      "ECS",
      "EKS",
      "Lambda",
      "S3",
      "RDS",
      "Systems Manager",
      "App Runner",
      "Entra ID",
      "Azure Virtual Networks",
      "Private Link",
      "Application Gateway",
      "Front Door",
      "AKS",
      "Container Apps",
      "Key Vault",
      "Azure DNS",
      "PostgreSQL",
      "Supabase",
      "Firebase",
      "Vercel",
      "Sanity",
      "Shopify",
    ],
  },
  {
    title: "Local and security",
    note: "Companion Intelligence stays on the box. The mesh, the proxy, and the models do not leave the house.",
    items: [
      "Tailscale",
      "Traefik",
      "Forward auth",
      "Local TLS",
      "Signed headers",
      "llama.cpp",
      "MLX",
      "Kali Linux",
      "Linux hardening",
    ],
  },
  {
    title: "Networking",
    note: "CSI from WiFi, turned into a picture of the room. Fiber cabinets in San Diego with my dad: latency, and how hard the line can be pushed.",
    items: [
      "CSI frames",
      "OFDM",
      "FFT",
      "Doppler",
      "Fresnel zones",
      "Latency budgets",
      "Propagation delay",
      "Queueing",
      "Max load",
    ],
  },
  {
    title: "Hardware",
    note: "Radios, robots, and the cabinets that carry the light.",
    items: [
      "Fiber cabinets",
      "Link budget",
      "Splices",
      "WiFi radios",
      "Robot integration",
      "Elevator protocols",
      "State machines",
    ],
  },
  {
    title: "Models and training",
    note: "Fine-tunes, not just prompts.",
    items: ["LoRA", "Model training", "Tinker", "Adept", "Evaluation"],
  },
  {
    title: "Data science",
    note: "From a messy table to a pattern you can defend.",
    items: [
      "Statistics",
      "Time series",
      "Data collection",
      "Pipelines",
      "Cleaning",
      "Visualization",
      "Python",
    ],
  },
  {
    title: "Economics",
    note: "Virginia Tech, applied economics, and the methods that come with it.",
    items: ["Applied economics", "Econometrics", "Regression", "Causal inference", "Markets", "Pricing"],
  },
];
