"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import "./experience.css";

const scenes = [
  { no: "01", kicker: "FORM / FORCE", title: "Metal learns to move.", text: "A cinematic study of proportion, shadow and structural calm.", image: "/images/portfolio/adonis-hero.webp", mode: "hero" },
  { no: "02", kicker: "FURNITURE", title: "Weight, made graceful.", text: "Sculptural furniture shaped by engineering discipline and tactile restraint.", image: "/images/portfolio/adonis-furniture.webp", mode: "split" },
  { no: "03", kicker: "ARCHITECTURE", title: "The first gesture of arrival.", text: "Gates and entry systems conceived as identity, security and light.", image: "/images/portfolio/adonis-gate.webp", mode: "mask" },
  { no: "04", kicker: "HOSPITALITY", title: "A room remembers its details.", text: "Reception pieces and spatial elements designed for repeated use and lasting presence.", image: "/images/portfolio/adonis-hospitality.webp", mode: "frame" },
  { no: "05", kicker: "OBJECTS", title: "Utility becomes sculpture.", text: "Small objects, precise joints and a material language that scales from hand to architecture.", image: "/images/portfolio/adonis-decorative.webp", mode: "orbit" },
  { no: "06", kicker: "CRAFT", title: "Heat. Pressure. Patience.", text: "Every line passes through the workshop before it belongs to a room.", image: "/images/portfolio/adonis-workshop.webp", mode: "mono" },
  { no: "07", kicker: "MATERIAL", title: "Steel meets warmth.", text: "Blackened metal, bronze, walnut, stone and smoked glass in controlled dialogue.", image: "/images/portfolio/adonis-furniture.webp", mode: "type" },
  { no: "08", kicker: "COMMISSION", title: "Bring us the idea.", text: "We will turn it into proportion, structure, finish and place.", image: "/images/portfolio/adonis-hero.webp", mode: "final" }
] as const;

export default function ExperiencePage() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const onPointer = (event: PointerEvent) => {
      root.style.setProperty("--mx", `${event.clientX}px`);
      root.style.setProperty("--my", `${event.clientY}px`);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => window.removeEventListener("pointermove", onPointer);
  }, []);

  return (
    <main className="atelier" ref={rootRef}>
      <div className="atelierSpot" aria-hidden="true" />
      <header className="atelierNav">
        <a href="/" className="atelierBrand"><span>A</span><b>ADONIS</b></a>
        <div>Motion Atelier</div>
        <a href="/#contact">Start a project ↗</a>
      </header>

      <nav className="sceneRail" aria-label="Scene navigation">
        {scenes.map((scene) => <a key={scene.no} href={`#scene-${scene.no}`}>{scene.no}</a>)}
      </nav>

      {scenes.map((scene, index) => (
        <section id={`scene-${scene.no}`} className={`atelierScene scene-${scene.mode}`} key={scene.no}>
          <div className="sceneImage" aria-hidden="true">
            <Image src={scene.image} alt="" fill priority={index === 0} sizes="100vw" />
          </div>
          <div className="sceneNoise" aria-hidden="true" />
          <div className="sceneNumber">{scene.no}</div>
          <div className="sceneCopy">
            <span>{scene.kicker}</span>
            <h1>{scene.title}</h1>
            <p>{scene.text}</p>
            {index === scenes.length - 1 && <a className="atelierCta" href="/#contact">Commission Adonis</a>}
          </div>
          <div className="sceneLine" aria-hidden="true"><i /></div>
          <div className="scenePrompt">Scroll to continue ↓</div>
        </section>
      ))}
    </main>
  );
}
