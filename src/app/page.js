"use client";

import Image from "next/image";
import { useState } from "react";

/* ──────── Project Data ──────── */
const projects = [
  {
    title: "Fish Species Predictor",
    description:
      "Decision Tree ML model predicting fish species from measurements like weight, length, height, and width.",
    badges: ["Streamlit", "Scikit-Learn", "Pickle"],
    href: "https://fish-species-predictor.streamlit.app/",
  },
  {
    title: "Iris Species Predictor",
    description:
      "Decision Tree classification for Iris flower species prediction based on sepal and petal dimensions.",
    badges: ["Streamlit", "Scikit-Learn", "Pandas"],
    href: "https://iris-predictor-model.streamlit.app/",
  },
  {
    title: "AI Search & Email Agent",
    description:
      "LangGraph agent with Groq AI, SerpAPI search, and automated email sends — all in a Streamlit interface for seamless interaction.",
    badges: ["LangGraph", "Groq", "SerpAPI", "Streamlit"],
    href: "https://ai-search-email-agent.streamlit.app/",
  },
  {
    title: "n8n Automation Workflows",
    description:
      "Three automation workflows: Gmail Auto-Reply Agent, Blog Content ETL Pipeline, and Site URL Monitor & Checker.",
    badges: ["n8n", "Gmail API", "Google Sheets", "HTTP"],
    href: "https://github.com/junaidnawaz1",
    screenshots: ["/workflow1.png", "/workflow2.png", "/workflow3.png"],
  },
];

/* ──────── Reusable Components ──────── */

function Badge({ label }) {
  return (
    <span className="inline-block rounded-full border border-purple-accent/30 bg-purple-accent/10 px-3 py-0.5 text-xs font-medium text-purple-accent/90">
      {label}
    </span>
  );
}

function Screenshot({ src, index }) {
  const [error, setError] = useState(false);

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-gray-800 bg-gray-800 transition-all duration-300 group-hover:border-purple-accent/30">
      {!error ? (
        <Image
          src={src}
          alt={`Workflow ${index + 1}`}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
          sizes="(max-width: 768px) 33vw, 150px"
          onError={() => setError(true)}
        />
      ) : (
        <div className="flex h-full items-center justify-center text-xs text-gray-500">
          No image
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project, index }) {
  const isN8n = project.title === "n8n Automation Workflows";

  return (
    <div
      className="group animate-slide-up flex flex-col rounded-2xl border border-gray-800 bg-gray-900/70 p-6 opacity-0 transition-all duration-300 hover:scale-[1.02] hover:border-purple-accent/50 hover:shadow-[0_0_30px_-5px_rgba(108,99,255,0.25)]"
      style={{ animationDelay: `${150 * index}ms`, animationFillMode: "forwards" }}
    >
      {/* Title */}
      <h3 className="mb-2 text-xl font-bold text-white">{project.title}</h3>

      {/* Description */}
      <p className="mb-4 flex-1 text-sm leading-relaxed text-gray-400">{project.description}</p>

      {/* Badges */}
      <div className="mb-4 flex flex-wrap gap-2">
        {project.badges.map((b) => (
          <Badge key={b} label={b} />
        ))}
      </div>

      {/* Screenshots grid (only for n8n card) */}
      {isN8n && project.screenshots && (
        <div className="mb-4 grid grid-cols-3 gap-2">
          {project.screenshots.map((src, i) => (
            <Screenshot key={i} src={src} index={i} />
          ))}
        </div>
      )}

      {/* Live Demo button */}
      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto inline-flex items-center justify-center gap-2 rounded-lg bg-purple-accent px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_20px_rgba(108,99,255,0.4)]"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
        Live Demo
      </a>
    </div>
  );
}

/* ──────── Page ──────── */

export default function Home() {
  return (
    <div className="relative min-h-screen bg-gray-950 text-white">
      {/* ── Navbar ── */}
      <nav className="glass fixed top-0 right-0 left-0 z-50">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          {/* Left: Name */}
          <span className="text-xl font-bold tracking-tight" style={{ color: "#6C63FF" }}>
            Junaid Nawaz
          </span>

          {/* Right: Links */}
          <div className="flex items-center gap-6">
            <a
              href="#projects"
              className="text-sm font-medium text-gray-300 transition-colors duration-200 hover:text-white"
            >
              Projects
            </a>
            <a
              href="https://github.com/junaidnawaz1"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-gray-300 transition-colors duration-200 hover:text-white"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/iamjunaidnawaz/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-gray-300 transition-colors duration-200 hover:text-white"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </nav>

      {/* ── Hero Section ── */}
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
        {/* Gradient background */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-purple-900/60 via-gray-950 to-gray-950" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(108,99,255,0.15)_0%,_transparent_70%)]" />

        {/* Content */}
        <div className="relative z-10 max-w-3xl animate-fade-in">
          <h1 className="mb-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            AI & Agentic Development
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-300">
              Portfolio
            </span>
          </h1>

          <p className="mb-2 text-base text-gray-400 sm:text-lg">
            Built by <span className="font-semibold text-purple-accent">Junaid Nawaz</span>{" "}
            <span className="text-gray-500">|</span> IDEOversity Certificate Submission
          </p>

          <p className="mx-auto mb-8 max-w-xl text-sm leading-relaxed text-gray-500 sm:text-base">
            Showcasing AI/ML projects with Streamlit, LangGraph, and n8n automations
          </p>

          <a
            href="#projects"
            className="animate-glow-pulse inline-flex items-center gap-2 rounded-xl bg-purple-accent px-8 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_40px_rgba(108,99,255,0.5)]"
          >
            View Projects
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
        </div>
      </section>

      {/* ── Projects Section ── */}
      <section id="projects" className="relative z-10 mx-auto max-w-6xl px-6 pb-24 pt-16">
        <h2 className="animate-slide-up mb-3 text-center text-3xl font-bold text-white opacity-0 sm:text-4xl">
          Projects
        </h2>
        <p className="animate-slide-up animation-delay-100 mb-12 text-center text-gray-500 opacity-0">
          AI/ML and automation projects I&lsquo;ve built
        </p>

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="relative z-10 border-t border-gray-800/60 py-8 text-center">
        <p className="text-sm text-gray-400">
          Junaid Nawaz <span className="text-gray-600">|</span> Full-Stack Developer & AI Builder
        </p>
        <p className="mt-1 text-xs text-gray-600">
          © 2026 IDEOversity Certificate Submission
        </p>
      </footer>
    </div>
  );
}
