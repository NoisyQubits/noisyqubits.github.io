"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";
import {
  DotOrbit,
  GodRays,
  ImageDithering,
  MeshGradient,
  Water,
} from "@paper-design/shaders-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import AmbientPointer from "@/components/AmbientPointer";
import AsciiImage from "@/components/AsciiImage";
import { people } from "@/data/people";

const GITHUB = "https://github.com/NoisyQubits";

const projects = [
  {
    index: "01",
    name: "TripleTap",
    label: "Native macOS utility",
    description:
      "A three-finger trackpad gesture that turns into play and pause. Tiny interaction, deeply native execution.",
    language: "Swift",
    href: `${GITHUB}/TripleTap`,
    visual: "orbit",
  },
  {
    index: "02",
    name: "SpeechFlow",
    label: "On-device intelligence",
    description:
      "Private, offline dictation for macOS—speech becomes text wherever your cursor happens to be.",
    language: "Swift",
    href: `${GITHUB}/SpeechFlow`,
    visual: "wave",
  },
  {
    index: "03",
    name: "Synccy",
    label: "Connected systems",
    description:
      "An experiment in making devices feel less like islands and more like one continuous workspace.",
    language: "Swift",
    href: `${GITHUB}/Synccy`,
    visual: "dither",
  },
];

const fields = [
  ["01", "Artificial intelligence", "Useful, local and human-centred."],
  ["02", "Quantum computing", "Beyond the familiar model of computation."],
  ["03", "Systems engineering", "Software that feels inevitable in the hand."],
  ["04", "Open source", "Learning in public, one commit at a time."],
];

function Mark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M2 12c5.5-12 9.5 12 15 0s9.5 12 15 0 9.5 12 14 0"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M12 .7A11.5 11.5 0 0 0 8.36 23.1c.58.1.79-.25.79-.56v-2.23c-3.22.7-3.9-1.37-3.9-1.37-.52-1.34-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.57-.3-5.27-1.29-5.27-5.73 0-1.26.45-2.3 1.19-3.1-.12-.3-.52-1.48.11-3.07 0 0 .97-.31 3.19 1.18A11.1 11.1 0 0 1 12 6.05c.98 0 1.97.13 2.9.38 2.21-1.5 3.18-1.18 3.18-1.18.63 1.6.23 2.78.11 3.07.74.8 1.2 1.83 1.2 3.1 0 4.45-2.71 5.43-5.29 5.72.42.36.79 1.07.79 2.15v3.25c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7Z" />
    </svg>
  );
}

function SignalSeal() {
  return (
    <svg viewBox="0 0 72 72" fill="none" aria-hidden="true">
      <circle cx="36" cy="36" r="34.5" stroke="currentColor" />
      <circle cx="36" cy="36" r="25" stroke="currentColor" strokeDasharray="2 5" />
      <path
        d="M15 36c5.5-11 9.5 11 15 0s9.5 11 15 0 9.5 11 12 0"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="36" cy="36" r="2.5" fill="currentColor" />
    </svg>
  );
}

function ArrowLink({
  href,
  children,
  dark = false,
}: {
  href: string;
  children: React.ReactNode;
  dark?: boolean;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`arrow-link${dark ? " arrow-link--dark" : ""}`}
    >
      <span>{children}</span>
      <span className="arrow-link__icon" aria-hidden="true">
        <ArrowUpRight size={16} strokeWidth={1.7} />
      </span>
    </a>
  );
}

function HeroVisual({ still }: { still: boolean }) {
  return (
    <div className="hero-visual" data-cursor="Explore">
      <Image
        src="/part1/hero-1.png"
        alt="A wide sunlit landscape under an expansive blue sky"
        fill
        priority
        sizes="100vw"
        className="hero-fallback"
      />
      <Water
        aria-hidden="true"
        className="hero-water"
        width="100%"
        height="100%"
        image="/part1/hero-1.png"
        colorBack="#8ecdf2"
        colorHighlight="#ffffff"
        highlights={0.05}
        layering={0.35}
        edges={0.16}
        waves={0.055}
        caustic={0.025}
        size={1.65}
        speed={still ? 0 : 0.12}
        scale={1}
        fit="cover"
        maxPixelCount={1920 * 1080}
      />
      <div className="hero-visual__wash" />
      <div className="hero-readout hero-readout--top">
        <span>NOISYQUBITS / FIELD NOTE 001</span>
        <span>34.047° N</span>
      </div>
      <div className="hero-readout hero-readout--bottom">
        <span>FROM INDIA, TO THE OPEN WEB</span>
        <span className="hero-live"><i /> SIGNAL OPEN</span>
      </div>
      <a className="hero-scroll" href="#about" aria-label="Scroll to about">
        <ArrowDown size={17} />
      </a>
    </div>
  );
}

function ProjectVisual({ type, still }: { type: string; still: boolean }) {
  if (type === "orbit") {
    return (
      <div className="project-visual project-visual--orbit">
        <GodRays
          width="100%"
          height="100%"
          colors={["#f4f5d9", "#b8e8ff", "#247be8", "#161d55"]}
          colorBack="#0b1b43"
          colorBloom="#88cfff"
          bloom={0.36}
          intensity={0.72}
          density={0.32}
          spotty={0.24}
          midSize={0.18}
          midIntensity={0.55}
          speed={still ? 0 : 0.16}
          offsetY={-0.18}
          maxPixelCount={900 * 700}
        />
        <span className="gesture-dot gesture-dot--1" />
        <span className="gesture-dot gesture-dot--2" />
        <span className="gesture-dot gesture-dot--3" />
      </div>
    );
  }

  if (type === "dither") {
    return (
      <div className="project-visual project-visual--dither">
        <ImageDithering
          width="100%"
          height="100%"
          image="/part1/hero-1.png"
          colorBack="#e8f6f2"
          colorFront="#1759bd"
          colorHighlight="#7bc4ec"
          originalColors={false}
          inverted={false}
          type="8x8"
          size={3}
          colorSteps={3}
          scale={1.1}
          fit="cover"
          maxPixelCount={900 * 700}
        />
      </div>
    );
  }

  return (
    <div className="project-visual project-visual--wave">
      <div className="voice-wave" aria-hidden="true">
        {Array.from({ length: 31 }, (_, i) => (
          <i key={i} style={{ "--i": i } as React.CSSProperties} />
        ))}
      </div>
      <span className="voice-caption">ON-DEVICE / PRIVATE / FAST</span>
    </div>
  );
}

export default function SiteExperience() {
  const [menuOpen, setMenuOpen] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (reducedMotion) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10%", threshold: 0.08 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [reducedMotion]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <span ref={progressRef} className="page-progress" aria-hidden="true" />
      <AmbientPointer variant="sky" />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="NoisyQubits home">
          <Mark />
          <span>NoisyQubits</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#about">About</a>
          <a href="#fields">Fields</a>
          <a href="#field-notes">Journal</a>
          <a href="#work">Work</a>
          <a href="#people">People</a>
        </nav>
        <a className="nav-github" href={GITHUB} target="_blank" rel="noreferrer">
          <GithubIcon />
          GitHub
          <ArrowUpRight size={14} />
        </a>
        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <div className={`mobile-menu${menuOpen ? " is-open" : ""}`}>
        <nav aria-label="Mobile navigation">
          {[
            ["About", "#about"],
            ["Fields", "#fields"],
            ["Journal", "#field-notes"],
            ["Work", "#work"],
            ["People", "#people"],
          ].map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}<ArrowUpRight />
            </a>
          ))}
        </nav>
        <p>Curious minds. Useful software. Built in the open.</p>
      </div>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy" data-reveal>
            <p className="kicker"><span /> Open-source collective · India</p>
            <h1>
              Ideas arrive<br />
              as <em>noise.</em>
            </h1>
            <p className="hero-copy__dek">
              We turn curious experiments into thoughtful, useful software—then
              share every step.
            </p>
            <div className="hero-actions">
              <ArrowLink href="#work" dark>Explore our work</ArrowLink>
              <a href="#about" className="text-link">Our story <ArrowDown size={14} /></a>
            </div>
          </div>
          <HeroVisual still={reducedMotion} />
        </section>

        <section id="about" className="statement-section section-shell">
          <div className="section-index" data-reveal>
            <span>01 / ABOUT</span>
            <span>THE CLEAR PART OF THE NOISE</span>
          </div>
          <div className="statement-grid">
            <h2 data-reveal>
              Just some lads who know how to reach outcomes
              <em> using technology.</em>
            </h2>
            <div className="statement-copy" data-reveal>
              <p>
                NoisyQubits is a small, student-led collective for people who
                learn by making. We follow interesting questions across software,
                systems, AI and quantum computing.
              </p>
              <p>
                Some ideas become products. Some remain experiments. All of them
                teach us something worth sharing.
              </p>
              <ArrowLink href={GITHUB}>Meet us on GitHub</ArrowLink>
            </div>
          </div>
        </section>

        <section id="fields" className="fields-section">
          <div className="fields-shader" aria-hidden="true">
            <MeshGradient
              width="100%"
              height="100%"
              colors={["#071332", "#164b9b", "#5db3dc", "#d7f0d5", "#f3e9ae"]}
              distortion={0.78}
              swirl={0.18}
              grainMixer={0.08}
              grainOverlay={0.04}
              speed={reducedMotion ? 0 : 0.16}
              maxPixelCount={1600 * 1000}
            />
          </div>
          <div className="fields-inner section-shell">
            <div className="section-index section-index--light" data-reveal>
              <span>02 / FIELDS</span>
              <span>WHERE THE SIGNAL LEADS</span>
            </div>
            <div className="fields-heading" data-reveal>
              <h2>One collective.<br /><em>Many frequencies.</em></h2>
              <p>
                We are not organised around a single technology. We are organised
                around curiosity—and the discipline to make it real.
              </p>
            </div>
            <div className="field-list">
              {fields.map(([number, title, description], i) => (
                <article key={title} data-reveal style={{ "--delay": `${i * 70}ms` } as React.CSSProperties}>
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <i aria-hidden="true"><ArrowUpRight /></i>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="field-notes" className="field-notes-section">
          <div className="field-notes-shell section-shell">
            <div className="section-index" data-reveal>
              <span>03 / FIELD JOURNAL</span>
              <span>AN IDEA, OBSERVED IN DIFFERENT LIGHT</span>
            </div>
            <div className="field-notes-heading">
              <div className="field-notes-seal" data-reveal><SignalSeal /></div>
              <h2 data-reveal>
                We stay with the question<br />
                <em>until the light changes.</em>
              </h2>
              <p data-reveal>
                Good work rarely arrives fully formed. It changes through
                conversation, prototypes, wrong turns and the patience to look
                again.
              </p>
            </div>

            <div className="field-notes-gallery">
              <figure className="field-note field-note--sunset" data-reveal>
                <div className="field-note__image">
                  <Image
                    src="/part1/hero-2.png"
                    alt="A luminous sunset with a crescent moon and distant meteor"
                    fill
                    sizes="(max-width: 800px) 100vw, 64vw"
                  />
                </div>
                <figcaption>
                  <span>PLATE 02 / GOLDEN HOUR</span>
                  <span>FOLLOW THE FIRST GLIMMER</span>
                </figcaption>
              </figure>

              <div className="field-note-aside">
                <div className="field-note-quote" data-reveal>
                  <span>OBSERVATION 01</span>
                  <p>
                    “Curiosity is not a phase before the work. It is the work.”
                  </p>
                </div>
                <figure className="field-note field-note--clouds" data-reveal>
                  <div className="field-note__image">
                    <Image
                      src="/part1/hero-3.png"
                      alt="Soft peach clouds filled with late afternoon light"
                      fill
                      sizes="(max-width: 800px) 100vw, 31vw"
                    />
                  </div>
                  <figcaption>
                    <span>PLATE 03 / CLOUD STUDY</span>
                    <span>LOOK AGAIN</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="work-section section-shell">
          <div className="section-index" data-reveal>
            <span>04 / SELECTED WORK</span>
            <span>SMALL TOOLS. REAL OUTCOMES.</span>
          </div>
          <div className="work-heading" data-reveal>
            <h2>Experiments that<br /><em>escaped the lab.</em></h2>
            <ArrowLink href={`${GITHUB}?tab=repositories`}>View all repositories</ArrowLink>
          </div>
          <div className="projects-grid">
            {projects.map((project, i) => (
              <a
                key={project.name}
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="project-card"
                data-reveal
                style={{ "--delay": `${i * 90}ms` } as React.CSSProperties}
              >
                <ProjectVisual type={project.visual} still={reducedMotion} />
                <div className="project-card__meta">
                  <span>{project.index} / {project.label}</span>
                  <ArrowUpRight />
                </div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-card__footer">
                  <span><i /> {project.language}</span>
                  <span>OPEN SOURCE</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section id="open-source" className="open-section">
          <div className="open-live-shader" aria-hidden="true">
            <DotOrbit
              width="100%"
              height="100%"
              colors={["#1c5ed2", "#75c9ee", "#e7ef8a", "#eef7f5"]}
              colorBack="#101b28"
              stepsPerColor={2}
              size={0.48}
              sizeRange={0.55}
              spreading={0.72}
              speed={reducedMotion ? 0 : 0.18}
              scale={0.85}
              maxPixelCount={1400 * 900}
            />
          </div>
          <AsciiImage
            src="/part1/hero-4.png"
            columns={100}
            className="open-ascii"
          />
          <div className="open-orbit" aria-hidden="true">
            <span /><span /><span /><i />
          </div>
          <div className="open-content" data-reveal>
            <p className="kicker kicker--center"><span /> OUR COMMITMENT</p>
            <h2>Built in public.<br /><em>Shared by default.</em></h2>
            <p>
              Everything we build will be public. Everything we learn will be
              shared. Because progress moves faster when knowledge stays open.
            </p>
            <ArrowLink href={GITHUB} dark>Explore the organisation</ArrowLink>
          </div>
        </section>

        <section id="join" className="join-section section-shell">
          <div className="join-card join-card--twilight" data-reveal>
            <div className="join-card__image" aria-hidden="true">
              <Image
                src="/part1/hero-4.png"
                alt=""
                fill
                sizes="(max-width: 820px) 100vw, 1320px"
              />
              <div className="join-card__constellation">
                <span /><span /><span /><i />
              </div>
            </div>
            <div className="join-card__content">
              <span>PLATE 04 / AN OPEN INVITATION</span>
              <h2>Bring an idea.<br /><em>Make some noise.</em></h2>
              <p>
                The destination is uncertain. The journey is open. If that sounds
                like your kind of thing, we should talk.
              </p>
              <div className="join-actions">
                <ArrowLink href={GITHUB} dark>Start on GitHub</ArrowLink>
                <a href="mailto:team.qubits.code@gmail.com">team.qubits.code@gmail.com</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div id="people" className="footer-collective section-shell">
          <div className="footer-collective__heading">
            <span>05 / THE COLLECTIVE</span>
            <p>Seven minds behind the signal.</p>
          </div>
          <div className="footer-people">
            {people.map((person) => (
              <a
                key={person.login}
                href={person.href}
                target="_blank"
                rel="noreferrer"
                className="footer-person"
                aria-label={`${person.name}: ${person.bio}`}
              >
                <div
                  className="footer-person__photo"
                  role="img"
                  aria-label={`Portrait of ${person.name}`}
                  style={{ backgroundImage: `url(${person.avatar})` }}
                />
                <div className="footer-person__name">
                  <strong>{person.name}</strong>
                  <span>@{person.login}</span>
                </div>
                <ArrowUpRight />
                <div className="footer-person__bio">{person.bio}</div>
              </a>
            ))}
          </div>
        </div>
        <div className="footer-top section-shell">
          <a className="brand brand--footer" href="#top"><Mark /> NoisyQubits</a>
          <p>Curious minds.<br />Useful software.<br />Built in the open.</p>
          <div>
            <span>EXPLORE</span>
            <a href="#about">About</a>
            <a href="#fields">Fields</a>
            <a href="#work">Selected work</a>
            <a href="#people">People</a>
          </div>
          <div>
            <span>CONNECT</span>
            <a href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
            <a href="mailto:team.qubits.code@gmail.com">Email us</a>
          </div>
        </div>
        <div className="footer-wordmark" aria-hidden="true">NOISYQUBITS</div>
        <div className="footer-bottom section-shell">
          <span>© {new Date().getFullYear()} NOISYQUBITS</span>
          <span>INDIA / OPEN WEB</span>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>
    </>
  );
}
