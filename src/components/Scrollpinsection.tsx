import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const items = [
  {
    title: "Data Behind Every Decision",
    description:
      "We don't rely on “gut feeling.” Every move is backed by real data — so your growth is predictable, not accidental.",
    tag: "Analytics",
    accent: "rgba(99,179,237,0.18)",
    accentLine: "linear-gradient(90deg, #63b3ed, #9f7aea)",
    bullets: [
      {
        title: "Transparent Reporting",
        desc: "Live dashboards so you always know your ROI.",
      },
      {
        title: "Conversion Tracking",
        desc: "Know exactly where your revenue comes from.",
      },
      {
        title: "ROI Visibility",
        desc: "Clear metrics tying spend to growth.",
      },
    ],
  },
  {
    title: "Strategy That Scales With You",
    description:
      "Whether you're just starting or scaling fast, we build systems that grow with your business — not ones you outgrow in 3 months.",
    tag: "Strategy",
    accent: "rgba(154,230,180,0.15)",
    accentLine: "linear-gradient(90deg, #9ae6b4, #63b3ed)",
    bullets: [
      {
        title: "Scalable Systems",
        desc: "Infrastructure built for growth from day one.",
      },
      {
        title: "Market Intelligence",
        desc: "Deep research to spot opportunities early.",
      },
      { title: "Agile Execution", desc: "Fast iterations to capitalise on trends." },
    ],
  },
  {
    title: "Creative That Actually Converts",
    description:
      "Good design gets attention. Smart design gets results. We combine visuals with psychology to drive action.",
    tag: "Creative",
    accent: "rgba(252,176,176,0.13)",
    accentLine: "linear-gradient(90deg, #fc90b0, #f6ad55)",
    bullets: [
      {
        title: "Brand Identity",
        desc: "Distinctive aesthetics built for recognition.",
      },
      { title: "Conversion Copywriting", desc: "Words engineered to drive action." },
      {
        title: "Motion & Visual Design",
        desc: "Visuals that stop scrolling and start converting.",
      },
    ],
  },
  {
    title: "Results You Can Measure",
    description:
      "Every campaign is tracked, tested, and optimized — because “we think it's working” isn't good enough.",
    tag: "Performance",
    accent: "rgba(246,173,85,0.14)",
    accentLine: "linear-gradient(90deg, #f6ad55, #fc90b0)",
    bullets: [
      {
        title: "A/B Testing",
        desc: "Continuous experimentation for peak performance.",
      },
      {
        title: "Attribution Tracking",
        desc: "Know exactly what's driving your revenue.",
      },
      {
        title: "Performance Reviews",
        desc: "Full transparency on every metric that matters.",
      },
    ],
  },
];

const LEFT_BULLETS = [
  {
    title: "Transparent Reporting",
    desc: "No confusing dashboards or “marketing jargon.” You see exactly what's working — and what's making you money.",
  },
  {
    title: "Conversion-Focused Approach",
    desc: "Every page, ad, and system is built to convert — not just impress your competitors.",
  },
  {
    title: "Dedicated Growth Team",
    desc: "You work with people who actually execute — not layers of account managers slowing things down.",
  },
];

const STATS = [
  { value: "40+", label: "Brands", subtitle: "Businesses scaled with real systems" },
  { value: "3×", label: "Avg. ROI", subtitle: "Because guesswork isn't a strategy" },
  { value: "12", label: "Industries", subtitle: "Tested across markets, not just one niche" },
];

/* ─────────────── MOBILE CARD ─────────────── */
function MobileCard({
  item,
  index,
}: {
  item: (typeof items)[number];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      // Card fade-in from below
      gsap.fromTo(
        el,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Stagger bullets inside
      const bullets = el.querySelectorAll(".mob-bullet");
      gsap.fromTo(
        bullets,
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={cardRef}
      className="relative border border-white/[0.08] bg-[rgba(12,12,12,0.8)] backdrop-blur-md overflow-hidden"
      style={{ borderRadius: 2 }}
    >
      {/* Accent top line */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: item.accentLine }}
      />

      {/* Ambient glow */}
      <div
        className="absolute -top-20 -right-20 w-[200px] h-[200px] rounded-full pointer-events-none"
        style={{ background: item.accent, opacity: 0.35, filter: "blur(60px)" }}
      />

      <div className="relative z-10 p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <span
            className="flex items-center gap-2 text-[10px] font-bold tracking-[0.16em] uppercase"
            style={{ color: "rgba(255,255,255,0.25)" }}
          >
            <span
              className="inline-block w-5 h-px"
              style={{ background: "rgba(255,255,255,0.18)" }}
            />
            0{index + 1}
          </span>
          <span
            className="px-3 py-1 rounded-full border text-[9px] font-semibold tracking-[0.1em] uppercase"
            style={{
              borderColor: "rgba(255,255,255,0.1)",
              background: "rgba(255,255,255,0.04)",
              color: "rgba(255,255,255,0.3)",
            }}
          >
            {item.tag}
          </span>
        </div>

        {/* Title */}
        <h3
          className="text-white font-bold leading-[1.2] mb-3"
          style={{
            fontSize: "clamp(1.2rem, 5vw, 1.6rem)",
            letterSpacing: "-0.025em",
          }}
        >
          {item.title}
        </h3>

        {/* Description */}
        <p
          className="text-[13px] leading-[1.85] mb-6"
          style={{ color: "rgba(255,255,255,0.4)", fontWeight: 300 }}
        >
          {item.description}
        </p>

        {/* Divider */}
        <div
          className="h-px mb-5"
          style={{ background: "rgba(255,255,255,0.06)" }}
        />

        {/* Bullets */}
        {item.bullets.map((b, j) => (
          <div
            key={j}
            className="mob-bullet flex items-start gap-3 py-3"
            style={{
              borderTop:
                j > 0 ? "1px solid rgba(255,255,255,0.05)" : "none",
            }}
          >
            <div
              className="w-[5px] h-[5px] rounded-full flex-shrink-0 mt-[7px]"
              style={{ background: "rgba(255,255,255,0.45)" }}
            />
            <div>
              <p
                className="text-[13px] font-semibold text-white"
                style={{ marginBottom: 3 }}
              >
                {b.title}
              </p>
              <p
                className="text-[12px] leading-[1.65]"
                style={{ color: "rgba(255,255,255,0.38)", fontWeight: 300 }}
              >
                {b.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────── MOBILE LAYOUT ─────────────── */
function MobileScrollPinSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const bulletsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headingRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // Stats animation
      if (statsRef.current) {
        const statCells = statsRef.current.querySelectorAll(".mob-stat-cell");
        gsap.fromTo(
          statCells,
          { opacity: 0, y: 20, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: statsRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // Left bullets animation
      if (bulletsRef.current) {
        const rows = bulletsRef.current.querySelectorAll(".mob-left-bullet");
        gsap.fromTo(
          rows,
          { opacity: 0, x: -30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            stagger: 0.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: bulletsRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="md:hidden bg-black py-20 px-5"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Noise overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-0 opacity-40"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.035'/%3E%3C/svg%3E")`,
        }}
      />

      <div ref={headingRef} className="relative z-10 mb-10">
        {/* Eyebrow */}
        <span
          className="inline-flex items-center gap-2 px-3 py-[5px] rounded-full border mb-5"
          style={{
            borderColor: "rgba(255,255,255,0.1)",
            background: "rgba(255,255,255,0.03)",
            fontSize: 9,
            fontWeight: 600,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.45)",
          }}
        >
          <span
            className="w-[6px] h-[6px]"
            style={{ background: "rgba(255,255,255,0.4)", flexShrink: 0 }}
          />
          Why we&apos;re different
        </span>

        {/* Heading */}
        <h2
          className="font-extrabold leading-[1.02] tracking-tight text-white mb-2"
          style={{
            fontSize: "clamp(2rem, 8vw, 2.8rem)",
            letterSpacing: "-0.03em",
          }}
        >
          Why We're Different
          <br />
          <span
            style={{
              backgroundImage:
                "linear-gradient(120deg, #fff 0%, rgba(255,255,255,0.38) 100%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontSize: "clamp(1.2rem, 4.5vw, 1.5rem)",
              fontWeight: 600,
              display: "block",
              marginTop: "4px",
            }}
          >
            (And Why It Matters for Your Growth)
          </span>
        </h2>

        {/* Description */}
        <p
          className="mt-4 text-[14px] leading-[1.85]"
          style={{ color: "rgba(255,255,255,0.38)", fontWeight: 300 }}
        >
          We don't just make things look good — we make them perform. By combining design, marketing, and automation, we build systems that actually drive results (not just reports).
        </p>
      </div>

      {/* Stats */}
      <div
        ref={statsRef}
        className="relative z-10 grid grid-cols-3 gap-px mb-10"
        style={{
          border: "1px solid rgba(255,255,255,0.07)",
          background: "rgba(255,255,255,0.07)",
        }}
      >
        {STATS.map((s) => (
          <div
            key={s.label}
            className="mob-stat-cell flex flex-col items-start gap-1 p-3"
            style={{ background: "rgba(255,255,255,0.02)" }}
          >
            <span
              className="text-[18px] font-bold text-white"
              style={{ letterSpacing: "-0.03em" }}
            >
              {s.value}
            </span>
            <span
              className="text-[9px] font-medium uppercase"
              style={{
                color: "rgba(255,255,255,0.3)",
                letterSpacing: "0.08em",
              }}
            >
              {s.label}
            </span>
            <span
              className="text-[8px] leading-tight"
              style={{ color: "rgba(255,255,255,0.18)", marginTop: '2px' }}
            >
              {s.subtitle}
            </span>
          </div>
        ))}
      </div>

      {/* Left bullets */}
      <div ref={bulletsRef} className="relative z-10 mb-12">
        {LEFT_BULLETS.map((b, i) => (
          <div
            key={i}
            className="mob-left-bullet flex items-start gap-3 py-3"
            style={{
              borderTop: i > 0 ? "1px solid rgba(255,255,255,0.05)" : "none",
            }}
          >
            <div
              className="flex-shrink-0 w-[22px] h-[22px] flex items-center justify-center mt-[1px]"
              style={{
                border: "1px solid rgba(255,255,255,0.08)",
                background: "rgba(255,255,255,0.04)",
                fontSize: 8,
                fontWeight: 700,
                color: "rgba(255,255,255,0.3)",
                letterSpacing: "0.05em",
              }}
            >
              0{i + 1}
            </div>
            <div>
              <p
                className="text-[13px] font-semibold text-white"
                style={{ marginBottom: 3 }}
              >
                {b.title}
              </p>
              <p
                className="text-[12px] leading-[1.65]"
                style={{ color: "rgba(255,255,255,0.35)", fontWeight: 300 }}
              >
                {b.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Cards */}
      <div className="relative z-10 flex flex-col gap-5">
        {items.map((item, i) => (
          <MobileCard key={i} item={item} index={i} />
        ))}
      </div>

      {/* Progress indicator */}
      <div className="relative z-10 mt-8 flex items-center justify-center gap-2">
        {items.map((_, i) => (
          <div
            key={i}
            className="h-[2px] rounded-full"
            style={{
              width: 14,
              background: "rgba(255,255,255,0.15)",
            }}
          />
        ))}
      </div>
    </section>
  );
}

/* ─────────────── MAIN EXPORT ─────────────── */
export default function ScrollPinSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const slidesRef = useRef<(HTMLDivElement | null)[]>([]);
  const bigNumRef = useRef<HTMLDivElement>(null);

  const levelFillRef = useRef<HTMLDivElement>(null);
  const levelGlowRef = useRef<HTMLDivElement>(null);
  const levelTickRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [current, setCurrent] = useState(0);
  const currentRef = useRef(0);
  const animatingRef = useRef(false);
  const entryGraceRef = useRef(false);

  /* ─── Level bar + big number ─── */
  const animateLevelBar = useCallback((progress: number, nextIdx: number) => {
    if (!levelFillRef.current || !levelGlowRef.current) return;
    const pct = `${progress * 100}%`;
    gsap.to(levelFillRef.current, {
      height: pct,
      duration: 0.55,
      ease: "power3.out",
    });
    gsap.to(levelGlowRef.current, {
      top: pct,
      duration: 0.55,
      ease: "power3.out",
    });
    gsap.fromTo(
      levelGlowRef.current,
      { scale: 1.8, opacity: 1 },
      { scale: 1, opacity: 1, duration: 0.6, ease: "power3.out" },
    );

    // Highlight active tick
    levelTickRefs.current.forEach((t, i) => {
      if (!t) return;
      gsap.to(t, { opacity: i === nextIdx ? 1 : 0.25, duration: 0.3 });
    });

    // Big background number
    if (bigNumRef.current) {
      gsap.to(bigNumRef.current, {
        opacity: 0,
        y: -20,
        duration: 0.2,
        ease: "power2.in",
        onComplete: () => {
          if (bigNumRef.current) {
            bigNumRef.current.textContent = `0${nextIdx + 1}`;
            gsap.fromTo(
              bigNumRef.current,
              { opacity: 0, y: 20 },
              { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" },
            );
          }
        },
      });
    }
  }, []);

  /* ─── goTo ─── */
  const goTo = useCallback(
    (idx: number) => {
      if (animatingRef.current) return;
      const next = ((idx % items.length) + items.length) % items.length;
      if (next === currentRef.current) return;
      animatingRef.current = true;
      const prev = currentRef.current;
      const slides = slidesRef.current.filter(Boolean) as HTMLDivElement[];

      const tl = gsap.timeline({
        onComplete: () => {
          currentRef.current = next;
          setCurrent(next);
          setTimeout(() => {
            animatingRef.current = false;
          }, 120);
        },
      });

      tl.to(slides[prev], {
        opacity: 0,
        y: -24,
        duration: 0.35,
        ease: "power2.inOut",
      });
      tl.add(() => animateLevelBar((next + 1) / items.length, next));
      tl.fromTo(
        slides[next],
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.48, ease: "power3.out" },
        "<0.05",
      );
    },
    [animateLevelBar],
  );

  /* ─── ScrollTrigger pin ─── */
  useEffect(() => {
    // Only run desktop pin on md+
    if (window.innerWidth < 768) return;

    const ctx = gsap.context(() => {
      const slides = slidesRef.current.filter(Boolean) as HTMLDivElement[];
      if (!slides.length) return;
      gsap.set(slides[0], { opacity: 1, y: 0 });
      slides.slice(1).forEach((s) => gsap.set(s, { opacity: 0, y: 28 }));
      if (levelFillRef.current)
        gsap.set(levelFillRef.current, {
          height: `${(1 / items.length) * 100}%`,
        });

      // Init tick highlights
      levelTickRefs.current.forEach((t, i) => {
        if (!t) return;
        gsap.set(t, { opacity: i === 0 ? 1 : 0.25 });
      });

      ScrollTrigger.create({
        trigger: ".pin-section",
        start: "top top",
        end: `+=${items.length * 100}%`,
        pin: true,
        anticipatePin: 1,
        onEnter: () => {
          entryGraceRef.current = true;
          setTimeout(() => {
            entryGraceRef.current = false;
          }, 800);
        },
        onEnterBack: () => {
          entryGraceRef.current = true;
          setTimeout(() => {
            entryGraceRef.current = false;
          }, 800);
        },
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  /* ─── Wheel snap ─── */
  useEffect(() => {
    if (window.innerWidth < 768) return;

    let cooldown = false;
    const onWheel = (e: WheelEvent) => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      if (!(rect.top <= 1 && rect.bottom >= window.innerHeight - 1)) return;
      e.preventDefault();
      e.stopPropagation();
      if (entryGraceRef.current || cooldown || animatingRef.current) return;
      const dir = e.deltaY > 0 ? 1 : -1;
      const next = currentRef.current + dir;
      if (next < 0 || next >= items.length) {
        cooldown = true;
        setTimeout(() => {
          cooldown = false;
        }, 700);
        return;
      }
      cooldown = true;
      setTimeout(() => {
        cooldown = false;
      }, 650);
      goTo(next);
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, [goTo]);

  /* ─── Keyboard ─── */
  useEffect(() => {
    if (window.innerWidth < 768) return;

    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        const n = currentRef.current + 1;
        if (n < items.length) goTo(n);
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        const n = currentRef.current - 1;
        if (n >= 0) goTo(n);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [goTo]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap');

        .sp-wrap { font-family: 'Inter', sans-serif; }

        /* ── NOISE OVERLAY ── */
        .sp-noise {
          position: absolute; inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.035'/%3E%3C/svg%3E");
          pointer-events: none; z-index: 1; opacity: 0.4;
        }

        /* ── LEVEL BAR ── */
        .sp-track {
          position: absolute; left: 50%;
          top: 14%; bottom: 8%;
          transform: translateX(-50%);
          width: 1px;
          background: rgba(255,255,255,0.06);
          display: none; z-index: 10;
        }
        @media (min-width: 1024px) { .sp-track { display: block; } }

        .sp-fill {
          position: absolute; top: 0; left: 0; width: 100%;
          background: linear-gradient(to bottom, rgba(255,255,255,0.85), rgba(255,255,255,0.15));
          border-radius: 1px;
        }
        .sp-glow {
          position: absolute; left: 50%;
          transform: translateX(-50%) translateY(-50%);
          width: 8px; height: 8px; border-radius: 50%;
          background: #fff;
          box-shadow: 0 0 0 3px rgba(255,255,255,0.12), 0 0 16px 4px rgba(255,255,255,0.4), 0 0 32px 10px rgba(255,255,255,0.1);
        }
        .sp-tick {
          position: absolute; left: 50%;
          transform: translateX(-50%);
          width: 4px; height: 1px;
          background: rgba(255,255,255,0.35);
          transition: all 0.3s;
        }
        .sp-tick-label {
          position: absolute; right: 9px;
          font-size: 8px; font-weight: 600;
          letter-spacing: 0.14em; text-transform: uppercase;
          color: rgba(255,255,255,0.35);
          transform: translateY(50%); white-space: nowrap;
          font-family: 'Inter', sans-serif;
          transition: all 0.3s;
          text-align: right;
        }

        /* ── LEFT ── */
        .sp-eyebrow {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 5px 14px 5px 8px;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 100px;
          font-size: 9px; font-weight: 600;
          letter-spacing: 0.18em; text-transform: uppercase;
          color: rgba(255,255,255,0.45);
          width: fit-content;
          background: rgba(255,255,255,0.03);
        }
        .sp-left-h {
          font-size: clamp(2.4rem, 3.6vw, 4rem);
          font-weight: 800; line-height: 1.02;
          letter-spacing: -0.03em; color: #fff; margin: 0;
        }
        .sp-left-desc {
          font-size: 14px; line-height: 1.85;
          color: rgba(255,255,255,0.38);
          font-weight: 300; margin: 0;
        }
        .sp-stat-grid {
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          border: 1px solid rgba(255,255,255,0.07);
          
          background: rgba(255,255,255,0.07);
        }
        .sp-stat-cell {
          background: rgba(255,255,255,0.02);
          padding: 14px 16px;
          display: flex; flex-direction: column; align-items: flex-start; gap: 2px;
        }
        .sp-stat-val { font-size: 20px; font-weight: 700; color: #fff; letter-spacing: -0.03em; }
        .sp-stat-lbl { font-size: 10px; font-weight: 500; color: rgba(255,255,255,0.3); letter-spacing: 0.08em; text-transform: uppercase; }

        .sp-bullet-row {
          display: flex; align-items: flex-start; gap: 14px;
          padding: 14px 0;
        }
        .sp-bullet-row + .sp-bullet-row { border-top: 1px solid rgba(255,255,255,0.05); }
        .sp-bullet-idx {
          flex-shrink: 0; width: 22px; height: 22px;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.04);
          display: flex; align-items: center; justify-content: center;
          font-size: 8px; font-weight: 700;
          color: rgba(255,255,255,0.3); letter-spacing: 0.05em;
          margin-top: 1px;
        }

        /* ── RIGHT CARD ── */
        .sp-card {
          position: absolute; inset: 0;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(12,12,12,0.8);
          backdrop-filter: blur(16px);
          display: flex; flex-direction: column; justify-content: space-between;
          overflow: hidden;
        }
        .sp-card-accent-bar {
          position: absolute; top: 0; left: 0; right: 0;
          height: 1px;
        }
        .sp-card-glow {
          position: absolute; top: -80px; right: -80px;
          width: 280px; height: 280px; border-radius: 50%;
          pointer-events: none; opacity: 0.35;
          filter: blur(60px);
        }
        .sp-card-inner { padding: 2.4rem 2.6rem; position: relative; z-index: 1; }
        .sp-card-footer { padding: 0 2.6rem 2.4rem; position: relative; z-index: 1; }

        .sp-card-hd {
          display: flex; align-items: center; justify-content: space-between;
          margin-bottom: 1.5rem;
        }
        .sp-card-num-badge {
          display: inline-flex; align-items: center; gap: 8px;
          font-size: 10px; font-weight: 700;
          letter-spacing: 0.16em; color: rgba(255,255,255,0.25);
          text-transform: uppercase;
        }
        .sp-card-num-badge::before {
          content: ''; width: 20px; height: 1px;
          background: rgba(255,255,255,0.18); display: block;
        }
        .sp-card-tag-pill {
          padding: 4px 11px;
          border-radius: 100px;
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(255,255,255,0.04);
          font-size: 9px; font-weight: 600;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: rgba(255,255,255,0.3);
        }
        .sp-card-title {
          font-size: clamp(1.45rem, 2.2vw, 2.2rem);
          font-weight: 700; line-height: 1.2;
          color: #fff; margin: 0 0 0.9rem;
          letter-spacing: -0.025em;
        }
        .sp-card-desc {
          font-size: 13.5px; line-height: 1.85;
          color: rgba(255,255,255,0.4); margin: 0; font-weight: 300;
        }
        .sp-card-divider {
          height: 1px; background: rgba(255,255,255,0.06);
          margin: 0 2.6rem;
        }
        .sp-b-row {
          display: flex; align-items: flex-start; gap: 12px;
          padding: 13px 0;
        }
        .sp-b-row + .sp-b-row { border-top: 1px solid rgba(255,255,255,0.05); }
        .sp-b-dot {
          width: 5px; height: 5px; border-radius: 50%;
          background: rgba(255,255,255,0.45); flex-shrink: 0; margin-top: 7px;
        }
        .sp-b-title { font-size: 13px; font-weight: 600; color: #fff; }
        .sp-b-desc { font-size: 12px; font-weight: 300; color: rgba(255,255,255,0.38); line-height: 1.65; margin: 3px 0 0; }

        /* ── DOTS ── */
        .sp-seg {
          height: 2px; border-radius: 2px; border: none; padding: 0; cursor: pointer;
          background: rgba(255,255,255,0.1);
          transition: all 0.4s cubic-bezier(0.22,1,0.36,1);
        }
        .sp-seg.active { background: #fff; }
      `}</style>

      {/* ── MOBILE VERSION ── */}
      <MobileScrollPinSection />

      {/* ── DESKTOP VERSION ── */}
      <div ref={containerRef} className="bg-black sp-wrap hidden md:block">
        <section
          ref={sectionRef}
          className="pin-section relative w-full h-screen bg-black flex flex-col justify-center overflow-hidden"
        >
          {/* Noise */}
          <div className="sp-noise" />

          {/* ── LEVEL BAR ── */}
          <div className="sp-track">
            {items.map((_, i) => {
              const topPct = `${((i + 1) / items.length) * 100}%`;
              return (
                <div
                  key={i}
                  className="sp-tick"
                  ref={(el) => {
                    levelTickRefs.current[i] = el;
                  }}
                  style={{ top: topPct }}
                >
                  <span className="sp-tick-label">0{i + 1}</span>
                </div>
              );
            })}
            <div className="sp-fill" ref={levelFillRef} />
            <div
              className="sp-glow"
              ref={levelGlowRef}
              style={{ top: `${(1 / items.length) * 100}%` }}
            />
          </div>

          {/* ── LAYOUT ── */}
          <div
            className="relative z-10 w-full mx-auto flex items-center"
            style={{ maxWidth: "1340px", padding: "0 4.5rem", gap: "6rem" }}
          >
            {/* ════ LEFT — static ════ */}
            <div
              className="hidden md:flex flex-col"
              style={{
                flex: "0 0 43%",
                minWidth: 0,
                gap: "1.8rem",
                position: "relative",
              }}
            >
              {/* Giant faded background number */}
              <div
                ref={bigNumRef}
                style={{
                  position: "absolute",
                  right: "-20px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  fontSize: "clamp(12rem, 16vw, 18rem)",
                  fontWeight: 800,
                  color: "rgba(255,255,255,0.025)",
                  letterSpacing: "-0.06em",
                  lineHeight: 1,
                  userSelect: "none",
                  pointerEvents: "none",
                  zIndex: 0,
                }}
              >
                01
              </div>

              <div
                style={{
                  position: "relative",
                  zIndex: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.8rem",
                }}
              >
                {/* Eyebrow */}
                <span className="sp-eyebrow">
                  <span
                    style={{
                      width: 6,
                      height: 6,

                      background: "rgba(255,255,255,0.4)",
                      flexShrink: 0,
                    }}
                  />
                  Why we&apos;re different
                </span>

                {/* Heading */}
                <h2 className="sp-left-h">
                  Why We're Different
                  <span
                    style={{
                      backgroundImage:
                        "linear-gradient(120deg, #fff 0%, rgba(255,255,255,0.38) 100%)",
                      backgroundClip: "text",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
                      fontWeight: 600,
                      display: "block",
                      marginTop: "12px",
                      letterSpacing: "-0.02em"
                    }}
                  >
                    (And Why It Matters for Your Growth)
                  </span>
                </h2>

                {/* Description */}
                <p className="sp-left-desc">
                  We don't just make things look good — we make them perform. By combining design, marketing, and automation, we build systems that actually drive results (not just reports).
                </p>

                {/* Stats */}
                <div className="sp-stat-grid">
                  {STATS.map((s) => (
                    <div key={s.label} className="sp-stat-cell flex-1 flex flex-col" style={{ padding: "16px" }}>
                      <span className="sp-stat-val mb-1">{s.value}</span>
                      <span className="sp-stat-lbl mb-2">{s.label}</span>
                      <span className="text-[11px] leading-[1.3] text-white/30 font-medium">{s.subtitle}</span>
                    </div>
                  ))}
                </div>

                {/* Bullets */}
                <div>
                  {LEFT_BULLETS.map((b, i) => (
                    <div key={i} className="sp-bullet-row">
                      <div className="sp-bullet-idx">0{i + 1}</div>
                      <div>
                        <p
                          style={{
                            fontSize: "13px",
                            fontWeight: 600,
                            color: "#fff",
                            margin: "0 0 3px",
                          }}
                        >
                          {b.title}
                        </p>
                        <p
                          style={{
                            fontSize: "12px",
                            color: "rgba(255,255,255,0.35)",
                            lineHeight: 1.65,
                            margin: 0,
                            fontWeight: 300,
                          }}
                        >
                          {b.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ════ RIGHT CARDS ════ */}
            <div style={{ flex: "0 0 50%", minWidth: 0 }}>
              <div style={{ position: "relative", height: "510px" }}>
                {items.map((itm, i) => (
                  <div
                    key={i}
                    ref={(el) => {
                      slidesRef.current[i] = el;
                    }}
                    className="sp-card"
                  >
                    {/* Ambient glow */}
                    <div
                      className="sp-card-glow"
                      style={{ background: itm.accent }}
                    />

                    {/* Top content */}
                    <div className="sp-card-inner">
                      <div className="sp-card-hd">
                        <span className="sp-card-num-badge">0{i + 1}</span>
                        <span className="sp-card-tag-pill">{itm.tag}</span>
                      </div>
                      <h3 className="sp-card-title">{itm.title}</h3>
                      <p className="sp-card-desc">{itm.description}</p>
                    </div>

                    <div className="sp-card-divider" />

                    {/* Bullets */}
                    <div className="sp-card-footer">
                      {itm.bullets.map((b, j) => (
                        <div key={j} className="sp-b-row">
                          <div className="sp-b-dot" />
                          <div>
                            <p className="sp-b-title">{b.title}</p>
                            <p className="sp-b-desc">{b.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Progress bar + counter + nav buttons */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginTop: "1.5rem",
                }}
              >
                {/* Prev button */}
                <button
                  onClick={() => { const n = currentRef.current - 1; if (n >= 0) goTo(n); }}
                  className="group flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] backdrop-blur-md transition-all duration-200 text-white/50 hover:text-white text-sm font-medium"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  <span className="group-hover:-translate-x-0.5 transition-transform inline-block text-xs">←</span>
                  Prev
                </button>

                {/* Dot segments */}
                {items.map((_, i) => (
                  <button
                    key={i}
                    className={`sp-seg${i === current ? " active" : ""}`}
                    style={{ width: i === current ? "36px" : "14px" }}
                    onClick={() => goTo(i)}
                  />
                ))}

                {/* Counter */}
                <span
                  style={{
                    marginLeft: "4px",
                    fontSize: "11px",
                    fontWeight: 600,
                    color: "rgba(255,255,255,0.22)",
                    letterSpacing: "0.08em",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  {String(current + 1).padStart(2, "0")}{" "}
                  <span style={{ color: "rgba(255,255,255,0.1)" }}>/</span>{" "}
                  {String(items.length).padStart(2, "0")}
                </span>

                {/* Next button */}
                <button
                  onClick={() => { const n = currentRef.current + 1; if (n < items.length) goTo(n); }}
                  className="group flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] backdrop-blur-md transition-all duration-200 text-white/50 hover:text-white text-sm font-medium"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  Next
                  <span className="group-hover:translate-x-0.5 transition-transform inline-block text-xs">→</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
