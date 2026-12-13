import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, ExternalLink, Layers3 } from "lucide-react";
import { useState } from "react";

import { FloatingNav } from "@/components/portfolio/floating-nav";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { projects, type Project } from "@/data/portfolio";

const categories = ["All", "Product", "Open Source", "Experience"] as const;

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "All Projects — Ayu Widya Agata" },
      { name: "description", content: "Explore product, platform, and interactive experience projects by Ayu Widya Agata." },
      { property: "og:title", content: "All Projects — Ayu Widya Agata" },
      { property: "og:description", content: "Explore product, platform, and interactive experience projects by Ayu Widya Agata." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const visibleProjects = category === "All" ? projects : projects.filter((project) => project.category === category);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <FloatingNav />
      <main className="px-5 pb-24 pt-36 sm:px-8 sm:pt-44">
        <div className="mx-auto max-w-6xl">
          <p className="flex items-center gap-2 text-sm font-semibold text-muted-foreground"><Layers3 className="size-4" /> Project archive</p>
          <h1 className="mt-4 max-w-4xl text-balance text-5xl font-semibold leading-none sm:text-8xl">Building products from idea to implementation.</h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground">A collection of projects showcasing my approach to software engineering, problem-solving, and building meaningful digital products.</p>
          <div className="mt-10 flex flex-wrap gap-2" aria-label="Filter projects">{categories.map((item) => <Button key={item} variant={category === item ? "ios" : "glass"} onClick={() => setCategory(item)}>{item}</Button>)}</div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {visibleProjects.map((project) => (
              <article key={project.id} className="group overflow-hidden rounded-[var(--radius)] border border-border bg-card">
                <button type="button" onClick={() => setSelected(project)} className="block w-full cursor-pointer text-left" aria-label={`View ${project.title} details`}>
                  <div className="aspect-[16/10] overflow-hidden bg-muted"><img src={project.image} alt={`${project.title} interface concept`} loading="lazy" width={1408} height={912} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]" /></div>
                  <div className="p-6 sm:p-8"><div className="flex items-center justify-between text-xs font-bold text-muted-foreground"><span>{project.type}</span><span>{project.year}</span></div><div className="mt-5 flex items-start justify-between gap-4"><h2 className="text-3xl font-semibold">{project.title}</h2><ArrowUpRight className="mt-1 size-6 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></div><p className="mt-3 leading-7 text-muted-foreground">{project.summary}</p></div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </main>

      <Dialog open={Boolean(selected)} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        {selected ? <DialogContent className="max-h-[calc(100svh-1.5rem)] max-w-4xl overflow-hidden rounded-[var(--radius)] p-0">
          <div className="grid max-h-[calc(100svh-1.5rem)] min-h-0 grid-rows-[auto_1fr]">
            <div className="aspect-[16/7] min-h-36 overflow-hidden bg-muted"><img src={selected.image} alt={`${selected.title} interface concept`} width={1408} height={912} className="h-full w-full object-cover" /></div>
            <div className="min-h-0 overflow-y-auto p-6 sm:p-9">
              <DialogHeader className="pr-8">
                <div className="flex items-center gap-3 text-xs font-bold text-muted-foreground"><span>{selected.category}</span><span>·</span><span>{selected.year}</span></div>
                <DialogTitle className="mt-3 text-3xl leading-tight sm:text-5xl">{selected.title}</DialogTitle>
                <DialogDescription className="mt-4 text-base leading-7">{selected.summary}</DialogDescription>
                <a
                  href={selected.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4 transition-opacity hover:opacity-70"
                >
                  Visit project
                  <ExternalLink className="h-4 w-4" />
                </a>
              </DialogHeader>
              <div className="mt-8 grid gap-7 border-t border-border pt-7 sm:grid-cols-2"><div><p className="text-xs font-bold text-muted-foreground">CHALLENGE</p><p className="mt-3 leading-7">{selected.challenge}</p></div><div><p className="text-xs font-bold text-muted-foreground">OUTCOME</p><p className="mt-3 leading-7">{selected.outcome}</p></div></div>
              <div className="mt-8 flex flex-wrap gap-2">{selected.stack.map((item) => <span key={item} className="rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold">{item}</span>)}</div>
              <p className="mt-7 text-sm font-semibold text-muted-foreground">{selected.role}</p>
            </div>
          </div>
        </DialogContent> : null}
      </Dialog>
    </div>
  );
}