import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { getProjectBySlug, PROJECTS, type Project } from "@/lib/projects";

export const Route = createFileRoute("/projects/$slug")({
  head: ({ params }) => {
    const p = getProjectBySlug(params.slug);
    const title = p ? `${p.title} | NeoFlow Labs` : "Project | NeoFlow Labs";
    const description = p?.summary ?? "Project case study from NeoFlow Labs.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        ...(p?.poster ? [{ property: "og:image", content: `https://www.neoflowlabs.com${p.poster}` }] : []),
      ],
    };
  },
  loader: ({ params }) => {
    const project = getProjectBySlug(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <h1 className="text-4xl mb-4">Project not found</h1>
      <Link to="/projects" className="text-primary underline">Back to projects</Link>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <h1 className="text-3xl mb-4">Something went wrong</h1>
      <p className="text-muted-foreground">{error.message}</p>
    </div>
  ),
  component: ProjectDetail,
});

function ProjectDetail() {
  const { project } = Route.useLoaderData() as { project: Project };

  const isEmbed = project.videoUrl && /youtube\.com|youtu\.be|vimeo\.com/.test(project.videoUrl);
  const isPortrait = project.slug === "whatsapp-booking-automation";

  // Prefer other case studies of the same kind (featured with featured), then fill up.
  const others = [
    ...PROJECTS.filter((p) => p.slug !== project.slug && p.featured === project.featured),
    ...PROJECTS.filter((p) => p.slug !== project.slug && p.featured !== project.featured),
  ].slice(0, 3);

  return (
    <>
      <section className="bg-hero">
        <div className="mx-auto max-w-5xl px-6 pt-16 pb-12">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8">
            <ArrowLeft size={16} /> All projects
          </Link>
          <p className="text-xs uppercase tracking-[0.2em] text-primary mb-4">{project.sector}</p>
          <h1 className="text-4xl md:text-5xl leading-[1.1]">{project.title}</h1>
          <p className="mt-3 text-muted-foreground">{project.client}</p>
          <p className="mt-6 text-lg text-muted-foreground max-w-3xl leading-relaxed">{project.summary}</p>
          <div className="flex gap-2 flex-wrap mt-6">
            {project.chips.map((c) => (
              <span key={c} className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground">{c}</span>
            ))}
          </div>
        </div>
      </section>

      {(project.results || project.challenge || project.solution) && (
      <div className="section-light">
      {project.results && (
        <section className="mx-auto max-w-5xl px-6 pt-14">
          <div className="grid sm:grid-cols-3 gap-4">
            {project.results.map((r) => (
              <div key={r.label} className="rounded-2xl border border-border/60 bg-card p-6">
                <div className="font-display text-3xl text-primary">{r.stat}</div>
                <div className="mt-2 text-sm text-muted-foreground">{r.label}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {(project.challenge || project.solution) && (
        <section className="mx-auto max-w-5xl px-6 py-14 grid md:grid-cols-2 gap-10">
          {project.challenge && (
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">The challenge</p>
              <p className="text-muted-foreground leading-relaxed text-[17px]">{project.challenge}</p>
            </div>
          )}
          {project.solution && (
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">What we built</p>
              <ul className="space-y-3">
                {project.solution.map((s) => (
                  <li key={s} className="flex gap-3 text-[15px] leading-relaxed">
                    <Check size={18} className="mt-0.5 shrink-0 text-primary" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}
      {!(project.challenge || project.solution) && <div className="pb-14" />}
      </div>
      )}

      {/* Video only when there is one. No placeholder. */}
      {project.videoUrl && (
        <section className="mx-auto max-w-5xl px-6 py-12">
          <p className="text-xs uppercase tracking-[0.2em] text-primary mb-4">Walkthrough</p>
          <div
            className={`rounded-2xl border border-border bg-card overflow-hidden ${
              isPortrait ? "max-w-sm mx-auto" : ""
            }`}
          >
            {isEmbed ? (
              <div className="aspect-video">
                <iframe
                  src={project.videoUrl}
                  title={project.title}
                  className="w-full h-full"
                  allow="accelerated-sensors; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <video
                src={project.videoUrl}
                poster={project.poster}
                controls
                preload="none"
                playsInline
                className="w-full h-auto"
              />
            )}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-5xl px-6 py-12">
        <div className="rounded-3xl border border-border bg-card p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl">Want something like this for your team?</h2>
            <p className="mt-2 text-muted-foreground">We'll look at how you work today and tell you honestly what would help.</p>
          </div>
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-[var(--shadow-glow)] shrink-0">
            Get in touch <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pt-8 pb-24">
        <h2 className="text-2xl mb-6">More projects</h2>
        <div className="grid md:grid-cols-3 gap-5">
          {others.map((p) => (
            <Link
              key={p.slug}
              to="/projects/$slug"
              params={{ slug: p.slug }}
              className="group rounded-2xl border border-border bg-card p-6 hover:border-primary/50 transition-colors"
            >
              <p className="text-xs uppercase tracking-widest text-primary mb-2">{p.sector}</p>
              <h3 className="text-lg">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{p.summary}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
