import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import { LogoMarquee } from "@/components/LogoMarquee"

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 selection:bg-stone-900 selection:text-white">
      <nav className="border-b border-stone-200 bg-stone-50/95 sticky top-0 z-50 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="font-semibold tracking-tight">
            JUNIEL GARCIA
          </Link>
          <div className="flex items-center gap-5 text-sm text-stone-600 sm:gap-8">
            <Link href="#work" className="transition-colors hover:text-stone-950">Work</Link>
            <Link href="#about" className="transition-colors hover:text-stone-950">About</Link>
            <Link href="#contact" className="transition-colors hover:text-stone-950">Contact</Link>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-6">
        <section className="grid min-h-[calc(100vh-4rem)] content-center gap-25 py-20 md:grid-cols-[1fr_240px]">
          <div className="max-w-3xl">
            <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-stone-500">
              Software Engineer &amp; Project Lead
            </p>
            <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
              I build backend, cloud, and AI-integrated systems.
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-stone-600">
              Software engineer with 8 years building backend, cloud, and document/AI
              systems for Japanese B2B clients. Designed and built an AWS-based vehicle plate recognition platform, along with an AI scoring API powered by Google Gemini.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/chat" className="inline-flex items-center gap-2 rounded-md bg-stone-900 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-stone-700">
                Ask my AI <ChatBubbleIcon className="h-4 w-4" />
                </Link>
              <Link href="#work" className="inline-flex items-center gap-2 rounded-md border border-stone-300 px-5 py-3 text-sm font-medium transition-colors hover:border-stone-500">
                View projects <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link href="/resume" target="_blank" className="inline-flex items-center gap-2 rounded-md border border-stone-300 px-5 py-3 text-sm font-medium transition-colors hover:border-stone-500">
                Resume <FileTextIcon className="h-4 w-4" />
              </Link>
              <Link href="#contact" className="rounded-md border border-stone-300 px-5 py-3 text-sm font-medium transition-colors hover:border-stone-500">
                Get in touch
              </Link>
            </div>
          </div>
          <div className="hidden aspect-[3/7] overflow-hidden rounded-lg md:block">
            <Image src="/me.png" alt="Profile" width={800} height={800} className="h-full w-full object-cover" />
          </div>
        </section>

        <div className="relative left-1/2 right-1/2 w-screen -mx-[50vw] border-t border-stone-200 bg-stone-50">
          <LogoMarquee />
        </div>

        <section id="work" className="scroll-mt-24 border-t border-stone-200 py-20">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-stone-500">Selected work</p>
              <h2 className="text-3xl font-semibold tracking-tight">Projects</h2>
            </div>
          </div>

          <div className="grid gap-px overflow-hidden rounded-lg border border-stone-200 bg-stone-200 md:grid-cols-2">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                title={project.title}
                description={project.role}
                tags={project.stack}
                href={`/projects/${project.slug}`}
                hasDemo={project.slug === "aio-scoring-engine"}
                className={projects.length % 2 !== 0 && index === projects.length - 1 ? "md:col-span-2" : undefined}
              />
            ))}
          </div>
        </section>

        <section id="about" className="scroll-mt-24 grid gap-12 border-t border-stone-200 py-20 md:grid-cols-[1fr_1fr]">
          <div>
            <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-stone-500">About</p>
            <h2 className="text-3xl font-semibold tracking-tight">My approach</h2>
          </div>
          <div className="space-y-6 text-lg leading-8 text-stone-600">
            <p>
              8 years building backend, cloud, and AI-integrated systems for Japanese
              B2B clients, from legacy CMS migrations to document-processing and OCR
              tools. Moved from individual contributor into project lead, coordinating
              multiple projects and teams while staying hands-on with architecture and code.
            </p>
            <div>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-stone-900">Skills</h3>
              <p>JavaScript, PHP, Python, Node.js, React, AWS (ECS Fargate, RDS, S3, Cognito), PostgreSQL, and Docker.</p>
            </div>
            <div>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-stone-900">What I value</h3>
              <p>Clear documentation, systems that actually run in production, and understanding every part of what I ship, including the AI-assisted parts.</p>
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-stone-200 py-20">
          <div className="max-w-2xl">
            <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-stone-500">Contact</p>
            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Let&apos;s work together.</h2>
            <p className="mt-5 text-lg leading-8 text-stone-600">
              Open to full-time backend, cloud, or AI-integration roles. Reach out
              directly or find me on GitHub and LinkedIn.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm font-medium">
              <SocialLink href="https://github.com/JunGarcia03" label="GitHub" />
              <SocialLink href="https://www.linkedin.com/in/juniel-garcia-2a12751b2" label="LinkedIn" />
              <SocialLink href="mailto:junielgarcia.03@gmail.com" label="Email" />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-stone-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Juniel Garcia</p>
          <p>Built with Next.js</p>
        </div>
      </footer>
    </div>
  );
}

function ProjectCard({ title, description, tags, href, hasDemo, className }: { title: string, description: string, tags: string[], href: string, hasDemo?: boolean, className?: string }) {
  return (
      <Link href={href} className={`group min-h-72 bg-stone-50 p-8 transition-colors hover:bg-white ${className ?? ""}`}>
      <div className="flex justify-between items-start">
        <h3 className="text-xl font-semibold">{title}</h3>
        <ArrowUpRightIcon className="h-5 w-5 text-stone-400 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-stone-900" />
      </div>
      {hasDemo && (
        <span className="mt-2 inline-block rounded-full bg-stone-900 px-3 py-1 text-xs font-medium text-white">
          Interactive demo
        </span>
      )}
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

function ChatBubbleIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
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

function FileTextIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M10 9H8" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
    </svg>
  )
}