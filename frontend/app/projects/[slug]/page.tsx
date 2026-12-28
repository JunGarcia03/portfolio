import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import Link from "next/link";
import { AltScoringDemo } from "@/components/altScoringDemo";
import { ArrowUpRightIcon } from "lucide-react";


export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

    return (
    <main className="mx-auto max-w-3xl px-6 py-16">
        <Link href="/#work" className="text-sm text-stone-500 hover:text-stone-800">
        ← Back to projects
        </Link>

        <h1 className="mt-6 text-3xl font-semibold">{project.title}</h1>
        <p className="mt-2 text-stone-600">{project.role}</p>

        <div className="mt-6 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
            <span
            key={tech}
            className="rounded-full bg-stone-100 px-3 py-1 text-xs text-stone-700"
            >
            {tech}
            </span>
        ))}
        </div>

        <section className="mt-10 space-y-8">
        <div>
            <h2 className="text-lg font-medium">The problem</h2>
            <p className="mt-2 text-stone-700">{project.problem}</p>
        </div>
        <div>
            <h2 className="text-lg font-medium">What I built</h2>
            <p className="mt-2 text-stone-700">{project.approach}</p>
        </div>
        <div>
            <h2 className="text-lg font-medium">Outcome</h2>
            <p className="mt-2 text-stone-700">{project.outcome}</p>
        </div>
        {project.slug === "aio-scoring-engine" && (
          <div>
          <h2 className="text-lg font-medium">Try it</h2>
          <div className="mt-4">
              <AltScoringDemo />
          </div>
          </div>
        )}
        {project.slug === "wedding-website" && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium underline underline-offset-4 hover:opacity-80"
          >
            Visit the live site <ArrowUpRightIcon className="h-4 w-4" />
          </a>
        )}
        </section>
    </main>
    );
}