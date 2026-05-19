"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const sections = [
  {
    title: "We Don't Just Build — We Make It Convert.",
    desc: "Most agencies build websites. We build systems that bring traffic, convert visitors, and turn clicks into actual customers — not just compliments.",
  },
  {
    title: "Design Meets Strategy — Finally.",
    desc: "Good design grabs attention. Smart strategy makes money. We combine both so your brand doesn't just look good… it performs.",
  },
  {
    title: "Built for Impact. Not Just Impressions.",
    desc: "We focus on what actually matters — conversions, growth, and results. Because likes don't pay bills, customers do.",
  },
  {
    title: "This Is Huespire.",
    desc: "A digital growth agency that blends web design, marketing, automation, and creativity into one system — built to scale businesses, not just decorate them.",
  },
];

export default function AboutPinned() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>(".panel");

      panels.slice(0, -1).forEach((panel, i) => {
        const inner = panel.querySelector(".panel-inner") as HTMLElement;

        const panelHeight = inner.offsetHeight;
        const windowHeight = window.innerHeight;

        const difference = panelHeight - windowHeight;

        const fakeScrollRatio =
          difference > 0 ? difference / (difference + windowHeight) : 0;

        if (!isMobile && fakeScrollRatio) {
          panel.style.marginBottom = panelHeight * fakeScrollRatio + "px";
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: panel,
            start: "bottom bottom",
            end: () => {
              if (isMobile) {
                // Mobile: give enough scroll distance so the panel fully fades
                // before the next one arrives — prevents overlap
                return `+=${windowHeight * 0.8}`;
              }
              return fakeScrollRatio ? `+=${inner.offsetHeight}` : "bottom top";
            },
            scrub: true,
            pin: true,
            pinSpacing: isMobile, // mobile: true (creates scroll room), desktop: false (original)
          },
        });

        // ✅ SCALE + FADE
        tl.fromTo(
          panel,
          { scale: 1, opacity: 1 },
          { scale: 0.7, opacity: 0.5, duration: 0.9 },
        ).to(panel, { opacity: 0, duration: 0.1 });

        // ✅ FIRST SECTION SPECIAL INTRO
        if (i === 0) {
          const heading = panel.querySelector(".about-heading");

          gsap.fromTo(
            heading,
            { y: 80, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              scrollTrigger: {
                trigger: panel,
                start: "top 80%",
              },
            },
          );

          gsap.fromTo(
            inner,
            { y: 100, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              delay: 0.2,
              scrollTrigger: {
                trigger: panel,
                start: "top 70%",
              },
            },
          );
        }
      });
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <main
      ref={containerRef}
      className="bg-black text-white overflow-hidden font-sans"
    >
      <div className="mt-10 md:mt-16 space-y-4 md:space-y-6">
        {sections.map((item, i) => (
          <section
            key={i}
            className="panel min-h-[82vh] md:h-screen flex flex-col items-center justify-center px-4 md:px-6 py-10 md:py-0"
          >
            {/* ✅ ABOUT HEADING ONLY FIRST SECTION */}
            {i === 0 && (
              <h2 className="about-heading text-white text-3xl md:text-7xl mb-4 tracking-widest font-bold text-center">
                About Us
              </h2>
            )}

            <div className="panel-inner text-center max-w-5xl">
              <h1 className="text-[clamp(30px,10vw,120px)] font-extrabold leading-[0.95] mb-5 md:mb-6">
                {item.title}
              </h1>

              <p className="text-[clamp(14px,4.2vw,24px)] text-zinc-400 max-w-xl mx-auto leading-relaxed">
                {item.desc}
              </p>
            </div>
          </section>
        ))}
      </div>

      {/* ✅ FINAL SECTION (MATCHED FONT) */}
      <section className="min-h-screen flex items-center justify-center px-4 md:px-6 border-t border-white/10 font-sans">
        <div className="text-center max-w-5xl">
          <h2 className="text-[clamp(36px,6vw,95px)] font-extrabold leading-none mb-6 tracking-tight">
            Ready to Turn Your Website Into a Revenue Machine?
          </h2>

          <p className="text-[clamp(16px,2vw,24px)] text-zinc-400 mb-8 max-w-3xl mx-auto">
            Let's build something that actually brings you customers — not just
            compliments.
          </p>

          <button className="bg-white text-black px-8 py-4 rounded-full font-bold text-[15px] hover:scale-105 transition">
            Book a Free Strategy Call
          </button>

          <p className="text-zinc-500 mt-6 text-sm font-medium tracking-wide">
            No pressure. Just real growth talk.
          </p>
        </div>
      </section>
    </main>
  );
}
