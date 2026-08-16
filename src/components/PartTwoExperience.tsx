"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { DotOrbit, Water } from "@paper-design/shaders-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import AmbientPointer from "@/components/AmbientPointer";
import AsciiImage from "@/components/AsciiImage";
import { people } from "@/data/people";
import styles from "./part2.module.css";

const GITHUB = "https://github.com/NoisyQubits";

const work = [
  {
    number: "I",
    title: "TripleTap",
    type: "Native interaction",
    href: `${GITHUB}/TripleTap`,
  },
  {
    number: "II",
    title: "SpeechFlow",
    type: "On-device intelligence",
    href: `${GITHUB}/SpeechFlow`,
  },
  {
    number: "III",
    title: "Synccy",
    type: "Connected systems",
    href: `${GITHUB}/Synccy`,
  },
  {
    number: "IV",
    title: "Stitch",
    type: "Open experiment",
    href: `${GITHUB}/Stitch`,
  },
];

function WaveMark() {
  return (
    <svg viewBox="0 0 46 20" fill="none" aria-hidden="true">
      <path
        d="M2 10c5-9 8 9 13 0s8 9 13 0 8 9 16 0"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Monogram() {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="30.5" stroke="currentColor" />
      <path
        d="M14 32c5.5-12 9.5 12 15 0s9.5 12 21 0"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="32" cy="32" r="3" fill="currentColor" />
    </svg>
  );
}

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={styles.textLink}
    >
      <span>{children}</span>
      <ArrowUpRight aria-hidden="true" />
    </a>
  );
}

export default function PartTwoExperience() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    document.body.classList.add("part-two-body");
    return () => document.body.classList.remove("part-two-body");
  }, []);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-p2-reveal]"),
    );
    if (reducedMotion) {
      elements.forEach((element) => element.classList.add(styles.visible));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add(styles.visible);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -9%" },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [reducedMotion]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <div className={styles.page}>
      <span ref={progressRef} className={styles.progress} aria-hidden="true" />
      <AmbientPointer variant="ink" />

      <header className={styles.header}>
        <a href="#p2-top" className={styles.brand} aria-label="NoisyQubits home">
          <WaveMark />
          <span>NoisyQubits</span>
        </a>
        <nav className={styles.nav} aria-label="Primary navigation">
          <a href="#p2-story">Story</a>
          <a href="#p2-principles">Principles</a>
          <a href="#p2-work">Work</a>
          <a href="#p2-people">People</a>
        </nav>
        <a href={GITHUB} target="_blank" rel="noreferrer" className={styles.headerCta}>
          Enter the garden <ArrowUpRight />
        </a>
        <button
          type="button"
          className={styles.menuButton}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ""}`}>
        <p>NOISYQUBITS / INDEX</p>
        <nav>
          {[
            ["Story", "#p2-story"],
            ["Principles", "#p2-principles"],
            ["Work", "#p2-work"],
            ["People", "#p2-people"],
          ].map(([label, href], index) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              <span>0{index + 1}</span>{label}<ArrowUpRight />
            </a>
          ))}
        </nav>
        <span>Curiosity, carefully cultivated.</span>
      </div>

      <main id="p2-top">
        <section className={styles.hero}>
          <Image
            src="/part2/Hero-4.png"
            alt="An engraved Mediterranean terrace overlooking mountains and water"
            fill
            priority
            sizes="100vw"
            className={styles.heroImage}
          />
          <Water
            aria-hidden="true"
            className={styles.heroShader}
            width="100%"
            height="100%"
            image="/part2/Hero-4.png"
            colorBack="#f4ead0"
            colorHighlight="#fff8e6"
            highlights={0.025}
            layering={0.22}
            edges={0.08}
            waves={0.026}
            caustic={0.012}
            size={2.2}
            speed={reducedMotion ? 0 : 0.075}
            scale={1}
            fit="cover"
            maxPixelCount={1600 * 1000}
          />
          <div className={styles.heroShade} />
          <div className={styles.heroEdition}>AN OPEN-SOURCE COLLECTIVE · EDITION II</div>
          <div className={styles.heroCopy} data-p2-reveal>
            <p>The garden of unfinished ideas</p>
            <h1>
              A beautiful<br />kind of <em>noise.</em>
            </h1>
            <div className={styles.heroIntro}>
              <span>We cultivate curious questions into useful software—slowly, openly, and with care.</span>
              <a href="#p2-story" aria-label="Continue to the story"><ArrowDown /></a>
            </div>
          </div>
          <div className={styles.heroCoordinates}>
            <span>34° N / 77° E</span>
            <span>NOISYQUBITS © 2026</span>
          </div>
        </section>

        <section id="p2-story" className={styles.manifesto}>
          <div className={styles.eyebrow} data-p2-reveal>
            <span>01</span>
            <span>THE STORY</span>
            <i />
            <span>FROM NOISE TO SIGNAL</span>
          </div>
          <div className={styles.manifestoInner} data-p2-reveal>
            <Monogram />
            <h2>
              We believe the most interesting work begins before there is a plan.
              <em> A strange thought. A loose thread. A question worth following.</em>
            </h2>
          </div>
          <div className={styles.manifestoFoot} data-p2-reveal>
            <p>
              NoisyQubits is a small collective of builders exploring AI,
              quantum computing and thoughtful software. Not because the path is
              obvious—but because it isn&apos;t.
            </p>
            <TextLink href={GITHUB}>Discover our collective</TextLink>
          </div>
        </section>

        <section className={styles.courtyard}>
          <div className={styles.courtyardImage} data-p2-reveal>
            <Image
              src="/part2/Hero-2.png"
              alt="An engraved colonnade opening onto a garden and reflecting pool"
              fill
              sizes="(max-width: 800px) 100vw, 62vw"
            />
            <span>PLATE II / THE COURTYARD</span>
          </div>
          <div className={styles.courtyardCopy} data-p2-reveal>
            <p className={styles.script}>The place between</p>
            <h2>Where curiosity becomes craft.</h2>
            <p>
              We make room for incomplete ideas. Then we test them, shape them,
              and let the useful ones find their way into the world.
            </p>
            <div className={styles.courtyardStats}>
              <div><strong>08</strong><span>PUBLIC REPOSITORIES</span></div>
              <div><strong>04</strong><span>FIELDS OF CURIOSITY</span></div>
            </div>
          </div>
        </section>

        <section id="p2-principles" className={styles.principles}>
          <div className={styles.principlesTop}>
            <div className={styles.eyebrow} data-p2-reveal>
              <span>02</span>
              <span>OUR PRINCIPLES</span>
              <i />
              <span>A SMALL MANIFESTO</span>
            </div>
            <div className={styles.principlesHeading} data-p2-reveal>
              <p>The view from here</p>
              <h2>Technology should feel<br /><em>more human, not less.</em></h2>
            </div>
            <div className={styles.principleList}>
              {[
                ["I", "Follow the question", "Begin with curiosity, not convention."],
                ["II", "Build with intention", "Make fewer things. Make them matter."],
                ["III", "Share the path", "Open the code and the thinking behind it."],
              ].map(([number, title, copy], index) => (
                <article
                  key={title}
                  data-p2-reveal
                  style={{ "--p2-delay": `${index * 90}ms` } as React.CSSProperties}
                >
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
          </div>
          <figure className={styles.horizon} data-p2-reveal>
            <Image
              src="/part2/Hero-1.png"
              alt="An engraved path through wildflowers towards a distant blue lake"
              fill
              sizes="100vw"
            />
            <figcaption>
              <span>PLATE I / OPEN HORIZONS</span>
              <span>THE PATH IS MADE BY WALKING</span>
            </figcaption>
          </figure>
        </section>

        <section id="p2-work" className={styles.work}>
          <div className={styles.workVisual} data-p2-reveal>
            <div className={styles.workImageWrap}>
              <Image
                src="/part2/Hero-3.png"
                alt="An engraved garden terrace descending towards the sea"
                fill
                sizes="(max-width: 900px) 100vw, 52vw"
              />
            </div>
            <p>PLATE III · BUILT IN PUBLIC · INDIA</p>
          </div>
          <div className={styles.workContent}>
            <div className={styles.eyebrow} data-p2-reveal>
              <span>03</span>
              <span>SELECTED WORK</span>
              <i />
              <span>THE USEFUL THINGS</span>
            </div>
            <h2 data-p2-reveal>Experiments that<br /><em>found their form.</em></h2>
            <div className={styles.workList}>
              {work.map((item, index) => (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  data-p2-reveal
                  style={{ "--p2-delay": `${index * 65}ms` } as React.CSSProperties}
                >
                  <span>{item.number}</span>
                  <div><h3>{item.title}</h3><p>{item.type}</p></div>
                  <ArrowUpRight />
                </a>
              ))}
            </div>
            <TextLink href={`${GITHUB}?tab=repositories`}>View the complete archive</TextLink>
          </div>
        </section>

        <section className={styles.invitation}>
          <div className={styles.invitationShader} aria-hidden="true">
            <DotOrbit
              width="100%"
              height="100%"
              colors={["#0752bd", "#85b6e4", "#f4ead0"]}
              colorBack="#f4ead0"
              stepsPerColor={3}
              size={0.32}
              sizeRange={0.65}
              spreading={0.58}
              speed={reducedMotion ? 0 : 0.13}
              scale={0.82}
              maxPixelCount={1300 * 850}
            />
          </div>
          <AsciiImage
            src="/part2/Hero-1.png"
            columns={104}
            className={styles.invitationAscii}
          />
          <div className={styles.invitationSeal} data-p2-reveal><Monogram /></div>
          <p data-p2-reveal>THE GARDEN IS OPEN</p>
          <h2 data-p2-reveal>
            Bring a curious mind.<br /><em>Leave with something real.</em>
          </h2>
          <div className={styles.invitationActions} data-p2-reveal>
            <a href={GITHUB} target="_blank" rel="noreferrer">
              Start on GitHub <ArrowRight />
            </a>
            <a href="mailto:team.qubits.code@gmail.com">Write to the collective</a>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div id="p2-people" className={styles.footerCollective}>
          <div className={styles.footerCollectiveHeading}>
            <span>04 / THE COLLECTIVE</span>
            <p>The hands tending the garden.</p>
          </div>
          <div className={styles.footerPeople}>
            {people.map((person) => (
              <a
                key={person.login}
                href={person.href}
                target="_blank"
                rel="noreferrer"
                className={styles.footerPerson}
                aria-label={`${person.name}: ${person.bio}`}
              >
                <div
                  className={styles.footerPersonPhoto}
                  role="img"
                  aria-label={`Portrait of ${person.name}`}
                  style={{ backgroundImage: `url(${person.avatar})` }}
                />
                <div className={styles.footerPersonName}>
                  <strong>{person.name}</strong>
                  <span>@{person.login}</span>
                </div>
                <ArrowUpRight />
                <div className={styles.footerPersonBio}>{person.bio}</div>
              </a>
            ))}
          </div>
        </div>
        <div className={styles.footerTop}>
          <a href="#p2-top" className={styles.footerBrand}><WaveMark />NoisyQubits</a>
          <p>Curiosity, carefully cultivated.<br />Software, openly shared.</p>
          <div>
            <a href="#p2-story">Story</a>
            <a href="#p2-principles">Principles</a>
            <a href="#p2-work">Work</a>
            <a href="#p2-people">People</a>
          </div>
          <div>
            <a href={GITHUB} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="mailto:team.qubits.code@gmail.com">Email ↗</a>
          </div>
        </div>
        <div className={styles.footerName} aria-hidden="true">NOISYQUBITS</div>
        <div className={styles.footerBottom}>
          <span>© {new Date().getFullYear()} NOISYQUBITS</span>
          <span>INDIA · THE OPEN WEB</span>
          <a href="#p2-top">BACK TO THE VIEW ↑</a>
        </div>
      </footer>
    </div>
  );
}
