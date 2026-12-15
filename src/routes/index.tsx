import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Briefcase, BriefcaseBusiness, Download, ExternalLink, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import portraitImage from "@/assets/ayu-portrait-placeholder.jpg";
import { FloatingNav } from "@/components/portfolio/floating-nav";
import { Button } from "@/components/ui/button";
import { experiences, projects, technologies } from "@/data/portfolio";
import { fetchMediumArticles, type MediumArticle } from "@/lib/medium";

import cateMovementAnimation from "@/assets/animations/cat-movement.svg";
import loaderCatAnimation from "@/assets/animations/loader-cat.svg";
import catPlayingAnimation from "@/assets/animations/cat-playing-animation.svg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ayu Widya Agata — Software Engineer" },
      { name: "description", content: "Selected engineering projects, product experiments, and writing by Ayu Widya Agata." },
      { property: "og:title", content: "Ayu Widya Agata — Software Engineer" },
      { property: "og:description", content: "Selected engineering projects, product experiments, and writing by Ayu Widya Agata." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  const [articles, setArticles] = useState<MediumArticle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFallback, setIsFallback] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);
  const projectStageRef = useRef<HTMLDivElement>(null);
  const techStageRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    let isMounted = true;

    fetchMediumArticles(controller.signal)
      .then((latestArticles) => {
        if (isMounted) setArticles(latestArticles);
      })
      .catch((error: unknown) => {
        if (isMounted && !controller.signal.aborted) {
          console.error("Medium feed unavailable", error);
          setIsFallback(true);
        }
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, []);

  // useEffect(() => {
  //   if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  //   gsap.registerPlugin(ScrollTrigger, Draggable);
  //   const draggables: Draggable[] = [];
  //   const context = gsap.context(() => {
  //     gsap.from("[data-hero]", { y: 20, opacity: 0, duration: 0.5, stagger: 0.055, ease: "power3.out" });
  //     gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
  //       gsap.from(element, { y: 24, opacity: 0, duration: 0.45, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 91%", once: true } });
  //     });

  //     const stackPanels = gsap.utils.toArray<HTMLElement>("[data-stack-panel]");
  //     stackPanels.forEach((section, index) => {
  //       const inner = section.querySelector<HTMLElement>("[data-stack-inner]");
  //       if (index > 0) {
  //         gsap.fromTo(section, { y: 72 }, { y: 0, ease: "none", scrollTrigger: { trigger: section, start: "top 98%", end: "top 72%", scrub: 0.45 } });
  //       }
  //       if (inner) {
  //         gsap.fromTo(inner, { y: 34, scale: 0.985 }, { y: 0, scale: 1, ease: "none", scrollTrigger: { trigger: section, start: "top 94%", end: "top 62%", scrub: 0.4 } });
  //       }
  //     });

  //     if (window.matchMedia("(min-width: 768px)").matches && projectStageRef.current) {
  //       const track = projectStageRef.current.querySelector<HTMLElement>("[data-project-track]");
  //       if (track) gsap.to(track, { x: () => -(track.scrollWidth - window.innerWidth + 64), ease: "none", scrollTrigger: { trigger: projectStageRef.current, start: "top top", end: () => `+=${track.scrollWidth * 0.8}`, scrub: 0.35, pin: true, anticipatePin: 1, invalidateOnRefresh: true } });
  //     }

  //     if (window.matchMedia("(min-width: 768px)").matches && techStageRef.current) {
  //       const chips = gsap.utils.toArray<HTMLElement>("[data-tech-chip]", techStageRef.current);
  //       const drop = gsap.fromTo(chips, { y: -300, opacity: 0, rotate: () => gsap.utils.random(-18, 18) }, {
  //         y: 0,
  //         opacity: 1,
  //         rotate: () => gsap.utils.random(-7, 7),
  //         duration: 0.85,
  //         stagger: 0.055,
  //         ease: "bounce.out",
  //         paused: true,
  //       });
  //       ScrollTrigger.create({ trigger: techStageRef.current, start: "top 72%", end: "bottom 28%", onEnter: () => drop.restart(), onEnterBack: () => drop.restart(), onLeave: () => drop.pause(), onLeaveBack: () => drop.pause(0) });
  //       draggables.push(...Draggable.create(chips, { type: "x,y", bounds: techStageRef.current, edgeResistance: 0.82, cursor: "grab", activeCursor: "grabbing", zIndexBoost: true }));
  //     }

  //     if (footerRef.current) {
  //       gsap.fromTo("[data-footer-word]", { xPercent: -10 }, { xPercent: 10, ease: "none", scrollTrigger: { trigger: footerRef.current, start: "top bottom", end: "bottom bottom", scrub: 0.3 } });
  //       gsap.from("[data-footer-content]", { y: 55, opacity: 0, scale: 0.96, scrollTrigger: { trigger: footerRef.current, start: "top 75%", end: "top 32%", scrub: 0.25 } });
  //     }
  //   }, pageRef);
  //   return () => { draggables.forEach((item) => item.kill()); context.revert(); };
  // }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger, Draggable);
    const draggables: Draggable[] = [];
    const context = gsap.context(() => {
      gsap.from("[data-hero]", { y: 20, opacity: 0, duration: 0.5, stagger: 0.055, ease: "power3.out" });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, { y: 24, opacity: 0, duration: 0.45, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 91%", once: true } });
      });

      const stackPanels = gsap.utils.toArray<HTMLElement>("[data-stack-panel]");
      stackPanels.forEach((section, index) => {
        const inner = section.querySelector<HTMLElement>("[data-stack-inner]");
        if (index > 0) {
          gsap.fromTo(section, { y: 72 }, { y: 0, ease: "none", scrollTrigger: { trigger: section, start: "top 98%", end: "top 72%", scrub: 0.45 } });
        }
        if (inner) {
          gsap.fromTo(inner, { y: 34, scale: 0.985 }, { y: 0, scale: 1, ease: "none", scrollTrigger: { trigger: section, start: "top 94%", end: "top 62%", scrub: 0.4 } });
        }
      });

      if (window.matchMedia("(min-width: 768px)").matches && projectStageRef.current) {
        const track = projectStageRef.current.querySelector<HTMLElement>("[data-project-track]");
        if (track) gsap.to(track, { x: () => -(track.scrollWidth - window.innerWidth + 64), ease: "none", scrollTrigger: { trigger: projectStageRef.current, start: "top top", end: () => `+=${track.scrollWidth * 0.8}`, scrub: 0.35, pin: true, anticipatePin: 1, invalidateOnRefresh: true } });
      }

      if (window.matchMedia("(min-width: 768px)").matches && techStageRef.current) {
        const chips = gsap.utils.toArray<HTMLElement>("[data-tech-chip]", techStageRef.current);
        const drop = gsap.fromTo(chips, { y: -300, opacity: 0, rotate: () => gsap.utils.random(-12, 12) }, {
          y: 0,
          opacity: 1,
          rotate: () => gsap.utils.random(-2, 2),
          duration: 0.85,
          stagger: 0.055,
          ease: "bounce.out",
          paused: true,
        });
        ScrollTrigger.create({ trigger: techStageRef.current, start: "top 72%", end: "bottom 28%", onEnter: () => drop.restart(), onEnterBack: () => drop.restart() });
        draggables.push(...Draggable.create(chips, { type: "x,y", bounds: techStageRef.current, edgeResistance: 0.82, cursor: "grab", activeCursor: "grabbing", zIndexBoost: true }));
      }

      if (footerRef.current) {
        gsap.fromTo("[data-footer-word]", { xPercent: -10 }, { xPercent: 10, ease: "none", scrollTrigger: { trigger: footerRef.current, start: "top bottom", end: "bottom bottom", scrub: 0.3 } });
        gsap.from("[data-footer-content]", { y: 55, opacity: 0, scale: 0.96, scrollTrigger: { trigger: footerRef.current, start: "top 75%", end: "top 32%", scrub: 0.25 } });
      }
    }, pageRef);
    return () => { draggables.forEach((item) => item.kill()); context.revert(); };
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen bg-background text-foreground">
      <FloatingNav home />
      <main id="top">
        <section data-stack-panel className="stack-panel stack-hero relative z-0 flex min-h-[92svh] items-center overflow-hidden px-5 pb-20 pt-28 sm:px-8">
          <div className="noise absolute inset-0 opacity-30" />
          <div className="relative mx-auto w-full max-w-6xl text-center">
            <div data-hero className="mb-7 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-xs font-semibold shadow-sm sm:text-sm"><span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-chart-2 opacity-60" /><span className="relative inline-flex size-2 rounded-full bg-chart-2" /></span>Open to Software Engineering Roles</div>
            <p data-hero className="mb-4 text-sm font-semibold text-muted-foreground sm:text-base">Hello, I’m Ayu Widya Agata.</p>
            <h1 data-hero className="hero-title mx-auto max-w-5xl text-balance text-5xl font-semibold leading-[0.98] sm:text-7xl lg:text-8xl"><InteractiveText text="I engineer products that " /><span className="display-type font-normal italic text-primary"><InteractiveText text="feel" /></span><InteractiveText text=" beautifully simple." /></h1>
            <p data-hero className="mx-auto mt-7 max-w-2xl text-balance text-base leading-7 text-muted-foreground sm:text-lg">Software engineer crafting expressive, accessible interfaces where product thinking meets precise implementation.</p>
            <div data-hero className="mt-8 flex flex-wrap justify-center gap-3"><Button asChild variant="ios" size="lg"><a href="#work">Explore my work <ArrowDown /></a></Button><Button asChild variant="glass" size="lg"><a href="/ayu-widya-agata-resume.pdf" download>Download résumé <Download /></a></Button></div>
          </div>
        </section>

        <section id="work" ref={projectStageRef} data-stack-panel className="stack-panel stack-work relative z-10 overflow-hidden bg-foreground text-background">
          <div data-stack-inner className="relative flex min-h-svh flex-col pb-20 pt-36 sm:pt-20">
            <div className="mx-auto mb-8 flex w-full max-w-7xl items-end justify-between gap-6 px-5 sm:px-8"><div><p className="mb-2 flex items-center gap-2 text-sm font-semibold text-background/60"><BriefcaseBusiness className="size-4" /> Selected work</p><h2 className="text-4xl font-semibold sm:text-6xl">Three recent builds.</h2></div><p className="hidden max-w-xs text-right text-sm leading-6 text-background/60 md:block">Keep scrolling to move sideways through the work.</p></div>
            <div data-project-track className="flex flex-1 items-center gap-4 px-5 sm:px-8">
              {projects.slice(0, 3).map((project) => 
                <article key={project.id} data-project-card className="project-card grid h-[57svh] w-[70vw] shrink-0 grid-rows-[auto_minmax(0,1fr)] overflow-hidden rounded-[var(--radius)] bg-card text-card-foreground shadow-2xl md:h-[64.5svh] md:w-[66vw] md:grid-cols-[0.72fr_1.28fr] md:grid-rows-[minmax(0,1fr)]">
                  <div className="flex flex-col justify-between p-5 sm:p-7"><div className="flex items-center justify-between text-xs font-bold text-muted-foreground">
                    <span>{project.number} / 03</span>
                    <span>{project.year}</span>
                  </div>
                  <div className="my-5 md:my-8">
                    <div className={`mb-4 size-3 rounded-full ${project.accent}`} />
                      <p className="mb-2 text-xs font-semibold text-muted-foreground sm:text-sm">{project.type}</p>
                      <h3 className="text-2xl font-semibold sm:text-4xl">{project.title}</h3>
                      <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">{project.summary}</p>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium underline underline-offset-4 transition-opacity hover:opacity-70"
                      >
                        Visit project <ExternalLink className="h-4 w-4 shrink-0" />
                      </a>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((item) => 
                        <span key={item} className="rounded-full bg-secondary px-2.5 py-1 text-[0.7rem] font-semibold">{item}</span>
                      )}
                    </div>
                  </div>
                  <div className="m-2 min-h-24 overflow-hidden rounded-[calc(var(--radius)-0.35rem)] bg-muted md:m-3 md:min-h-0">
                    <img src={project.image} alt={`${project.title} interface concept`} loading="lazy" width={1408} height={912} className="h-full w-full object-cover" />
                  </div>
                </article>
              )}
            </div>
            <div className="mx-auto mt-6 flex w-full max-w-7xl justify-end px-5 pb-14 sm:px-8 sm:pb-20"><Button asChild variant="glass"><Link to="/projects">Show all projects <ArrowRight /></Link></Button></div>
          </div>
        </section>

        <section id="about" data-stack-panel className="stack-panel stack-about relative z-20 px-5 py-24 sm:px-8 sm:py-32">
          <div data-stack-inner className="mx-auto max-w-6xl">
            <div data-reveal className="mb-12 grid gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
              <div>
                <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                  <Sparkles className="size-4" /> 
                  About me
                </p>
                <h2 className="text-4xl font-semibold leading-tight sm:text-6xl">
                  The person behind the code.
                </h2>
              </div>
              <div className="flex justify-between">
                <p className="max-w-2xl text-xl leading-8 text-muted-foreground">
                  I enjoy solving complex problems through clean, efficient, and maintainable code.
                </p>
                <img
                  src={loaderCatAnimation}
                  alt="Loading animation"
                  width={150}
                  height={150}
                />
              </div>
            </div>
            <div className="about-board grid gap-4 lg:grid-cols-12">
              <div data-reveal className="relative overflow-hidden rounded-[var(--radius)] bg-muted lg:col-span-4 lg:row-span-2"><img src={portraitImage} alt="Portrait placeholder for Ayu Widya Agata" loading="lazy" width={1024} height={1280} className="aspect-[4/5] h-full w-full object-cover" /><div className="absolute inset-x-4 bottom-4 rounded-[calc(var(--radius)-0.4rem)] bg-background/85 p-4 text-center backdrop-blur-xl"><p className="font-semibold">Ayu Widya Agata</p><p className="mt-1 text-xs text-muted-foreground">Software Engineer</p></div></div>
              <div data-reveal className="rounded-[var(--radius)] border border-border bg-card p-6 lg:col-span-8"><p className="text-xs font-bold uppercase text-muted-foreground">My principle</p><p className="mt-4 text-2xl font-semibold leading-9">Great engineering turns complexity into simplicity.</p></div>
              <div data-reveal className="about-warm rounded-[var(--radius)] border border-border p-6 lg:col-span-4"><p className="text-sm font-semibold">What I solve</p><ul className="mt-5 space-y-4 text-sm leading-6 text-muted-foreground"><li className="flex gap-1"><span className="mt-2 size-2 shrink-0 rounded-full bg-chart-1" />Dense workflows that need a clearer path.</li><li className="flex gap-1"><span className="mt-2 size-2 shrink-0 rounded-full bg-chart-1" />Visual systems that struggle to scale.</li><li className="flex gap-1"><span className="mt-2 size-2 shrink-0 rounded-full bg-chart-1" />Fragmented systems that need better structure.</li><li className="flex gap-1"><span className="mt-2 size-2 shrink-0 rounded-full bg-chart-1" />Technical challenges that require thoughtful trade-offs.</li></ul></div>
              <div data-reveal className="rounded-[var(--radius)] bg-primary p-6 text-primary-foreground lg:col-span-4"><p className="text-sm font-semibold">What I optimise</p><ul className="mt-5 space-y-4 text-sm leading-6 text-primary-foreground/80"><li className="flex gap-1"><span className="mt-2 size-2 shrink-0 rounded-full bg-accent" />Fast, accessible product experiences.</li><li className="flex gap-1"><span className="mt-2 size-2 shrink-0 rounded-full bg-accent" />Clean, maintainable, and reusable code.</li><li className="flex gap-1"><span className="mt-2 size-2 shrink-0 rounded-full bg-accent" />Scalable architecture and system design.</li><li className="flex gap-1"><span className="mt-2 size-2 shrink-0 rounded-full bg-accent" />Consistent execution across teams.</li></ul></div>
            </div>
            <div ref={techStageRef} data-reveal className="tech-stage relative mt-14 min-h-72 overflow-hidden rounded-[var(--radius)] border border-border bg-card p-6 sm:p-8">
              <div className="relative z-10 max-w-sm">
                <p className="text-xs font-bold uppercase text-muted-foreground">Technology as craft</p>
                <h3 className="mt-3 text-3xl font-semibold">A stack built to move ideas.</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">On desktop, every tool can be picked up and rearranged.</p>
              </div>
              {/* <div className="tech-cloud mt-8 flex flex-wrap gap-3 md:absolute md:inset-0 md:m-0">
                {technologies.map((technology, index) => 
                  <div key={technology} data-tech-chip className="tech-chip select-none rounded-full border border-border bg-background px-5 py-3 text-sm font-bold shadow-lg md:absolute" style={{ left: `${37 + (index % 3) * 20}%`, top: `${16 + Math.floor(index / 3) * 24}%` }}>
                    {technology}
                  </div>
                )}
              </div> */}
              <div className="tech-cloud mt-8 flex flex-wrap items-center gap-x-2 gap-y-5 md:absolute md:bottom-4 md:left-[34%] md:right-4 md:top-4 md:mt-0 md:content-center md:justify-center">
                {technologies.map((technology, index) => (
                  <span
                    key={technology}
                    className={index % 5 === 0 ? "-translate-y-1" : index % 5 === 1 ? "translate-y-1" : index % 5 === 2 ? "translate-y-0" : index % 5 === 3 ? "-translate-y-1" : "translate-y-1"}
                  >
                    <div data-tech-chip className="tech-chip select-none whitespace-nowrap rounded-full border border-border bg-background px-3 py-2 text-xs font-bold shadow-md sm:text-sm">
                      {technology}
                    </div>
                  </span>
                ))}
              </div>
            </div>
            {/* <div ref={techStageRef} data-reveal className="tech-stage relative mt-14 min-h-72 overflow-hidden rounded-[var(--radius)] border border-border bg-card p-6 sm:p-8 md:min-h-[30rem]">
              <div className="relative z-10 max-w-sm">
                <p className="text-xs font-bold uppercase text-muted-foreground">Technology as craft</p>
                <h3 className="mt-3 text-3xl font-semibold">A stack built to move ideas.</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">On desktop, every tool can be picked up and rearranged.</p>
              </div>
              <div className="tech-cloud mt-8 flex flex-wrap items-center gap-x-2 gap-y-5 md:absolute md:bottom-4 md:left-[34%] md:right-4 md:top-4 md:mt-0 md:content-center md:justify-center">
                {technologies.map((technology, index) => (
                  <span
                    key={technology}
                    className={index % 5 === 0 ? "-translate-y-1" : index % 5 === 1 ? "translate-y-1" : index % 5 === 2 ? "translate-y-0" : index % 5 === 3 ? "-translate-y-1" : "translate-y-1"}
                  >
                    <div data-tech-chip className="tech-chip select-none whitespace-nowrap rounded-full border border-border bg-background px-3 py-2 text-xs font-bold shadow-md sm:text-sm">
                      {technology}
                    </div>
                  </span>
                ))}
              </div>
            </div> */}
          </div>
        </section>

        <section id="experience" data-stack-panel className="stack-panel stack-experience relative z-30 border-y border-border px-5 py-24 sm:px-8 sm:py-32">
          <div data-stack-inner className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[0.8fr_1.2fr]">
            <div data-reveal className="lg:sticky lg:top-32 lg:self-start">
              <p className="flex items-center gap-2 text-sm font-semibold text-muted-foreground"><Briefcase className="size-4" /> Experience</p>
              <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-6xl">
                A practiced way of building well.
              </h2>
              <p className="mt-6 max-w-md leading-7 text-muted-foreground">
                From input and context to reliable output, every role sharpened how I turn product direction into working software.
              </p>
              <div className="mt-6 flex-wrap">
                <img
                  src={catPlayingAnimation}
                  alt="Loading animation"
                  width={200}
                  height={200}
                />
              </div>
            </div>
            <div className="experience-line relative space-y-5">{experiences.map((experience, index) => <article data-reveal key={experience.period} className="experience-card relative rounded-[var(--radius)] border border-border bg-background p-6 sm:p-8"><span className="absolute -left-[2.08rem] top-9 hidden size-3 rounded-full border-4 border-card bg-primary lg:block" /><div className="flex flex-col justify-between gap-3 sm:flex-row"><div><p className="text-xs font-bold text-primary">{String(index + 1).padStart(2, "0")}</p><h3 className="mt-3 text-2xl font-semibold">{experience.role}</h3><p className="mt-1 text-sm font-semibold text-muted-foreground">{experience.company}</p></div><p className="text-sm font-semibold text-muted-foreground">{experience.period}</p></div><p className="mt-5 max-w-xl leading-7 text-muted-foreground">{experience.detail}</p></article>)}</div>
          </div>
        </section>

        <section id="writing" data-stack-panel className="stack-panel stack-writing relative z-40 px-5 py-24 sm:px-8 sm:py-32">
          <div data-stack-inner className="mx-auto max-w-6xl">
            <div data-reveal className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-muted-foreground"><BookOpen className="size-4" /> Recent writing</p>
                <h2 className="text-4xl font-semibold sm:text-6xl">Latest from Medium.</h2>
              </div>
              <Button asChild variant="glass"><a href="https://medium.com/@ayuwidyaagata" target="_blank" rel="noreferrer">View Medium <ArrowUpRight /></a></Button>
            </div>
            {isLoading ? (
              <div className="rounded-[var(--radius)] border border-border bg-card p-8 text-center text-muted-foreground">Loading recent posts…</div>
            ) : isFallback ? (
              <div className="rounded-[var(--radius)] border border-border bg-card p-8 text-center">
                <p className="text-lg font-semibold">Medium is temporarily unavailable.</p>
                <p className="mt-2 text-sm text-muted-foreground">Read the latest posts directly on Ayu’s Medium profile.</p>
              </div>
            ) : articles.length === 0 ? (
              <div className="rounded-[var(--radius)] border border-border bg-card p-8 text-center text-muted-foreground">No recent posts found.</div>
            ) : (
              <div className="grid gap-4 lg:grid-cols-3">
                {articles.map((article, index) => (
                  <a key={article.link} href={article.link} target="_blank" rel="noreferrer" className="group overflow-hidden rounded-[var(--radius)] border border-border bg-card">
                    {article.image ? (
                      <div className="aspect-[16/10] overflow-hidden bg-muted"><img src={article.image} alt="" loading="lazy" width={1408} height={912} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]" /></div>
                    ) : (
                      <div className="noise grid aspect-[16/10] place-items-center bg-secondary"><span className="display-type text-7xl italic text-primary/40">{String(index + 1).padStart(2, "0")}</span></div>
                    )}
                    <div className="p-6">
                      <div className="flex items-start justify-between"><span className="text-xs font-bold text-muted-foreground">{article.publishedAt ? new Date(article.publishedAt).toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric" }) : "Medium"}</span><ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></div>
                      <h3 className="mt-8 text-xl font-semibold leading-7">{article.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-muted-foreground">{article.excerpt}</p>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
        </section>

        <footer ref={footerRef} id="contact" className="stack-footer relative z-50 overflow-hidden bg-foreground px-5 py-24 text-background sm:px-8 sm:py-32">
          <div className="pointer-events-none absolute inset-x-0 top-8 overflow-hidden whitespace-nowrap opacity-[0.08]">
            <p data-footer-word className="display-type text-[10rem] italic leading-none sm:text-[18rem]">
              Let’s create · Let’s create ·
            </p>
          </div>
          <div data-footer-content className="relative mx-auto max-w-6xl text-center">
            <p className="text-sm font-semibold text-background/60">
              Have an interesting problem?
            </p>
            <h2 className="mx-auto mt-5 max-w-4xl text-balance text-5xl font-semibold leading-[1.03] sm:text-8xl">
              Let’s make something people love to use.
            </h2>
            <Button asChild variant="glass" size="lg" className="mt-10 border-background/20 bg-background text-foreground">
              <a href="mailto:ayuwagata@gmail.com">Start a conversation <Mail />
              </a>
            </Button>
            <div className="mt-24 flex flex-col items-center justify-between gap-6 border-t border-background/20 pt-7 sm:flex-row">
              <p className="text-sm text-background/60">
                © {new Date().getFullYear()} Ayu Widya Agata · Surabaya, Indonesia
              </p>
              <div className="flex gap-2">
                <Button asChild variant="glass" size="icon">
                  <a href="https://github.com/ayuwidyaagata" target="_blank" rel="noreferrer" aria-label="GitHub"><Github />
                  </a>
                </Button>
                <Button asChild variant="glass" size="icon">
                  <a href="https://www.linkedin.com/in/ayuwidyaagata" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin />
                  </a>
                </Button>
                <Button asChild variant="glass" size="icon">
                  <a href="mailto:ayuwagata@gmail.com" aria-label="Email"><Mail />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

function InteractiveText({ text }: { text: string }) {
  return <>{text.split(/(\s+)/).map((word, wordIndex) => /^\s+$/.test(word) ? word : <span key={`${word}-${wordIndex}`} className="inline-block whitespace-nowrap">{[...word].map((character, characterIndex) => <span key={`${character}-${characterIndex}`} className="hero-letter" onPointerEnter={(event) => { if (window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)").matches) gsap.to(event.currentTarget, { scale: 1.38, y: -6, color: "var(--primary)", duration: 0.22, ease: "back.out(2)", overwrite: true }); }} onPointerLeave={(event) => gsap.to(event.currentTarget, { scale: 1, y: 0, color: "inherit", duration: 0.45, ease: "elastic.out(1, 0.45)", overwrite: true })}>{character}</span>)}</span>)}</>;
}