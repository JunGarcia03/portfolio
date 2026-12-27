export const projects = [
    {
    slug: "vlp-cloud-platform",
    title: "VLP Cloud Platform",
    role: "Team lead, 2-person team. Built the initial full-stack template and AWS architecture the team worked from.",
    stack: ["AWS", "ECS Fargate", "RDS", "S3", "Cognito", "ALB", "VPC", "FastAPI", "React", "PostgreSQL", "Docker"],
    problem: "The company ran plate recognition on per-site hardware at each location. That meant a hardware install and maintenance cost for every new site, no central view across sites, and no easy way to update recognition logic without touching physical machines.",
    approach: "I designed an AWS-based multi-tenant platform to replace the per-site hardware. I set up the cloud infrastructure (ECS Fargate for compute, RDS for the database, S3 for storage, Cognito for authentication, VPC with security groups and a NAT gateway), and built the initial React and FastAPI template the team worked from. I used AI-assisted development (Claude Code) to speed up parts of the build, while directing and reviewing all the generated code myself. The platform handles ingestion from edge devices, syncs data between cloud and edge, and includes role-based access control with before/after audit logging.",
    outcome: "Got the platform through prototype stage with a working ingestion pipeline, auth flow, and cloud infrastructure in place.",
    },
    {
      slug: "aio-scoring-engine",
      title: "AIO Scoring Engine",
      role: "Backend developer. Owned the image alt-text scoring module and built several of the core integrations.",
      stack: ["Node.js", "Express", "Vue 3", "Google Gemini", "Google Cloud Vision", "Puppeteer"],
      problem: "The tool scores WordPress pages for how visible they are to AI-powered search and answer engines. One gap was image alt text: pages often had missing or low-quality alt text, which hurts how AI systems read and rank the page.",
      approach: "I built the image alt-text module: it uses Google Gemini to generate an ideal alt text description for an image, then scores the page's existing alt text against it using cosine similarity. I also built several other integrations for the scoring pipeline: Google Cloud Vision for OCR and image analysis, Puppeteer to scrape and read live pages, and language-detection/tokenization tooling (kuromoji, fasttext.js) to handle Japanese-language content correctly.",
      outcome: "The alt-text module became one of the scoring factors in the live tool, giving a concrete, automated way to flag pages with weak image accessibility instead of relying on manual review.",
      tryMe: true, // placeholder flag — demo build still pending
    },
    {
    slug: "kaihai-checker",
    title: "Kaihai Checker",
    role: "Rebuilt the tool from scratch.",
    stack: ["Node.js", "Express", "Vue 3", "Google Cloud Vision", "Sharp", "Jimp"],
    problem: "An existing in-house PHP tool (Digital Kenpan) audited vendor PDF outputs by pixel-matching them, but it couldn't handle the largest files — some vendor PDFs ran to around 1200 pages, and the PHP tool would choke on them.",
    approach: "I rewrote the tool as a modern Node.js/Express backend with a Vue 3 frontend. There wasn't a queue library or any exotic infrastructure involved — moving the processing itself from PHP to Node/Express was what actually fixed the scale problem. I used Google Cloud Vision, Sharp, and Jimp for the image and PDF analysis work.",
    outcome: "The rebuilt tool handles the full-size vendor PDFs that the original couldn't, without needing extra infrastructure to do it.",
    },
    {
      slug: "otokumieru-ec-sasage",
      title: "Otokumieru & EC Sasage",
      role: "Supported the Japan-side dev team with specific modules and functions.",
      stack: ["PHP", "CodeIgniter 4", "PostgreSQL", "Twig"],
      problem: "Both are CMS platforms for Japanese clients — Otokumieru for retail deals/flyers, EC Sasage for e-commerce. The Japan-side team needed help building specific functionality they couldn't implement themselves.",
      approach: "Built individual modules and functions as requested by the Japan team, working within their existing PHP/CodeIgniter 4 codebases.",
      outcome: "Delivered the requested modules, supporting ongoing development on both platforms.",
    },
    {
      slug: "wedding-website",
      title: "Wedding Website",
      role: "Solo project, full-stack. Built end to end using Claude Code to practice AI-assisted development.",
      stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion", "FastAPI", "PostgreSQL", "AWS S3"],
      problem: "Wanted an RSVP, guest list, and photo-sharing site for our wedding, without relying on a generic templated wedding-site builder.",
      approach: "Built the whole stack myself using Claude Code to speed up implementation, directing and reviewing every piece of generated code. Frontend in React 19, TypeScript, Vite, Tailwind, and Framer Motion for the animations. Backend in FastAPI with Postgres (asyncpg) for RSVPs and guest data, JWT auth, and S3 for photo storage.",
      outcome: "Shipped a working RSVP, guest list, and photo-upload flow guests actually used. Caught and fixed a real bug in the AI-generated code along the way — the photo upload had no file-type validation or error handling, which I added myself after reviewing the output.",
      liveUrl: "https://darlynandjunielsawakas.site/",
  }
];