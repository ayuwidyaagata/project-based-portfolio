import { Link } from "@tanstack/react-router";
import { Download, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";

export function FloatingNav({ home = false }: { home?: boolean }) {
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-3">
      <nav
        className="glass nav-capsule group mx-auto flex max-w-full items-center justify-center rounded-full"
        aria-label="Main navigation"
      >
        <Link to="/" className="nav-monogram grid size-10 shrink-0 place-items-center rounded-full bg-foreground text-xs font-bold text-background" aria-label="Ayu Widya Agata, home">AW</Link>
        <div className="nav-reveal flex min-w-0 items-center gap-0.5 overflow-hidden">
          {home ? (
            <>
              <a className="nav-link" href="#work">Work</a>
              <a className="nav-link" href="#about">About</a>
              <a className="nav-link" href="#experience">Experience</a>
              <a className="nav-link" href="#writing">Writing</a>
            </>
          ) : (
            <>
              <Link to="/" className="nav-link">Home</Link>
              <span className="nav-link bg-secondary">Projects</span>
            </>
          )}
        </div>
        <Button asChild variant="glass" size="sm" className="nav-reveal hidden shrink-0 sm:inline-flex">
          <a href="/ayu-widya-agata-resume.pdf" download><Download /> Résumé</a>
        </Button>
        <Button asChild variant="ios" size="icon" className="nav-reveal size-10 shrink-0">
          <a href="mailto:ayuwagata@gmail.com" aria-label="Email Ayu"><Mail /></a>
        </Button>
      </nav>
    </header>
  );
}