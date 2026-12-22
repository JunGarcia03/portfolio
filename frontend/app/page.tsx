import Image from "next/image";
import Link from "next/link";

const basePath = process.env.NODE_ENV === "production" ? "/gfbs3-portfolio-demo" : "";

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 selection:bg-stone-900 selection:text-white">
      <nav className="border-b border-stone-200 bg-stone-50/95 sticky top-0 z-50 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="font-semibold tracking-tight">
            GITFOLIO
          </Link>
          <div className="flex items-center gap-5 text-sm text-stone-600 sm:gap-8">
            <Link href="#work" className="transition-colors hover:text-stone-950">Work</Link>
            <Link href="#about" className="transition-colors hover:text-stone-950">About</Link>
            <Link href="#contact" className="transition-colors hover:text-stone-950">Contact</Link>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-6">
        <section className="grid min-h-[calc(100vh-4rem)] content-center gap-8 py-20 md:grid-cols-[1fr_240px]">
          <div className="max-w-3xl">
            <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-stone-500">
              Developer portfolio
            </p>
            <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
              I build useful things for the web.
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-stone-600">
              A simple portfolio for sharing my projects, skills, and experience.
              Replace this text with a short introduction about yourself.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="#work" className="inline-flex items-center gap-2 rounded-md bg-stone-900 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-stone-700">
                View projects <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link href="#contact" className="rounded-md border border-stone-300 px-5 py-3 text-sm font-medium transition-colors hover:border-stone-500">
                Get in touch
              </Link>
            </div>
          </div>
          <div className="hidden aspect-[4/5] overflow-hidden rounded-lg bg-stone-200 md:block">
            <Image src={`${basePath}/me.png`} alt="Profile" width={800} height={1000} className="h-full w-full object-cover" />
          </div>
        </section>

        <section id="work" className="scroll-mt-24 border-t border-stone-200 py-20">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-stone-500">Selected work</p>
              <h2 className="text-3xl font-semibold tracking-tight">Projects</h2>
            </div>
          </div>

          <div className="grid gap-px overflow-hidden rounded-lg border border-stone-200 bg-stone-200 md:grid-cols-2">
            <ProjectCard title="Project One" description="Describe the problem this project solves, your role, and the outcome." tags={["React", "Next.js", "Tailwind"]} href="#" />
            <ProjectCard title="Project Two" description="Share what makes this project useful and what you learned while building it." tags={["JavaScript", "API", "CSS"]} href="#" />
            <ProjectCard title="Project Three" description="Highlight a project that demonstrates your engineering skills." tags={["TypeScript", "Node.js", "Express"]} href="#" />
            <ProjectCard title="Project Four" description="Use this card for another project you are proud to share." tags={["Python", "Django", "PostgreSQL"]} href="#" />
          </div>
        </section>

        <section id="about" className="scroll-mt-24 grid gap-12 border-t border-stone-200 py-20 md:grid-cols-[1fr_1fr]">
          <div>
            <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-stone-500">About</p>
            <h2 className="text-3xl font-semibold tracking-tight">My approach</h2>
          </div>
          <div className="space-y-6 text-lg leading-8 text-stone-600">
            <p>
              Every developer has a unique journey. Share yours here—whether you are
              self-taught, a bootcamp graduate, or changing careers.
            </p>
            <div>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-stone-900">Skills</h3>
              <p>JavaScript, TypeScript, React, Next.js, Node.js, Python, Git, and GitHub.</p>
            </div>
            <div>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-stone-900">What I value</h3>
              <p>Clear communication, thoughtful design, maintainable code, and continuous learning.</p>
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-stone-200 py-20">
          <div className="max-w-2xl">
            <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-stone-500">Contact</p>
            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Let&apos;s work together.</h2>
            <p className="mt-5 text-lg leading-8 text-stone-600">
              Add your email or links to the best places for people to reach you.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm font-medium">
              <SocialLink href="https://github.com" label="GitHub" />
              <SocialLink href="https://linkedin.com" label="LinkedIn" />
              <SocialLink href="mailto:hello@example.com" label="Email" />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-stone-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} GITFOLIO</p>
          <p>Built with Next.js</p>
        </div>
      </footer>
    </div>
  );
}

function ProjectCard({ title, description, tags, href }: { title: string, description: string, tags: string[], href: string }) {
  return (
    <Link href={href} className="group min-h-72 bg-stone-50 p-8 transition-colors hover:bg-white">
      <div className="flex justify-between items-start">
        <h3 className="text-xl font-semibold">{title}</h3>
        <ArrowUpRightIcon className="h-5 w-5 text-stone-400 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-stone-900" />
      </div>
      <p className="mt-5 max-w-md leading-7 text-stone-600">{description}</p>
      <div className="mt-8 flex flex-wrap gap-2">
        {tags.map(tag => (
          <span key={tag} className="rounded-full border border-stone-300 px-3 py-1 text-xs text-stone-600">
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}

function SocialLink({ href, label }: { href: string, label: string }) {
  const isExternal = href.startsWith("http");

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className="border-b border-stone-400 pb-1 hover:border-stone-900"
    >
      {label} <span aria-hidden="true">↗</span>
    </a>
  );
}

// Simple Icons
function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}

function ArrowUpRightIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M7 17L17 7" />
      <path d="M7 7h10v10" />
    </svg>
  )
}
