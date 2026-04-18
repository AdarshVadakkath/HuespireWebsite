import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ─────────────────────────────────────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────────────────────────────────────

const SLIDES = [
  {
    label: "PAID ADVERTISING",
    num: "01",
    title: "Ads that don't just spend — ",
    titleEm: "they perform.",
    stats: [
      { val: "1M+", unit: "Ad Reach Managed", desc: "Across all campaigns" },
      { val: "Multi", unit: "Platform", desc: "Meta + Google Ads" },
    ],
    cards: [
      {
        num: "04",
        title: "Creative Testing",
        desc: "Multiple variations for better performance.",
      },
      {
        num: "05",
        title: "Audience Targeting",
        desc: "Right people, right time.",
      },
      {
        num: "06",
        title: "Performance Tracking",
        desc: "Every rupee tracked, optimized.",
      },
    ],
    nodeLabel: "DATA",
    left: [
      {
        type: "stat" as const,
        val: "3x+",
        unit: "ROAS Focus",
        detail: "Campaigns optimized for real returns.",
      },
      {
        type: "stat" as const,
        val: "< 48h",
        unit: "Launch Speed",
        detail: "From idea to live campaigns, fast.",
      },
      {
        type: "tag" as const,
        content: "Built on Meta & Google ecosystems — no guesswork, just data.",
      },
    ],
    right: [
      {
        type: "metric" as const,
        val: "0 BS",
        label: "No vanity metrics",
        detail: "Only results that matter.",
      },
      {
        type: "quote" as const,
        text: "Clicks are easy. Conversions are what matter.",
      },
      {
        type: "metric" as const,
        val: "Real-Time",
        label: "Optimization",
        detail: "Campaign adjustments.",
      },
    ],
  },
  {
    label: "AUTOMATION & CRM",
    num: "02",
    title: "Turn leads into customers — ",
    titleEm: "automatically.",
    stats: [
      { val: "5x", unit: "Faster Follow-ups", desc: "Speed to lead" },
      { val: "Multi", unit: "Channel", desc: "Email + WhatsApp" },
    ],
    cards: [
      {
        num: "04",
        title: "Lead Capture",
        desc: "Funnels + forms.",
      },
      {
        num: "05",
        title: "Nurturing Sequences",
        desc: "Convert cold → hot.",
      },
      {
        num: "06",
        title: "CRM Systems",
        desc: "Organized pipeline.",
      },
    ],
    nodeLabel: "SYNC",
    left: [
      {
        type: "stat" as const,
        val: "100%",
        unit: "Lead Tracking",
        detail: "No missed opportunities.",
      },
      {
        type: "stat" as const,
        val: "24/7",
        unit: "Automation Running",
        detail: "Even when you sleep.",
      },
      {
        type: "tag" as const,
        content: "Integrated with CRM, WhatsApp, Email & AI tools.",
      },
    ],
    right: [
      {
        type: "metric" as const,
        val: "Zero",
        label: "Manual Work",
        detail: "Everything automated.",
      },
      {
        type: "quote" as const,
        text: "The money is in the follow-up. We automate it.",
      },
      {
        type: "metric" as const,
        val: "Smart",
        label: "Workflows",
        detail: "AI-powered actions.",
      },
    ],
  },
  {
    label: "CREATIVE MAKING",
    num: "03",
    title: "Creative that grabs attention — ",
    titleEm: "and converts it.",
    stats: [
      { val: "500+", unit: "Creatives Produced", desc: "Across all platforms" },
      { val: "Multi", unit: "Format", desc: "Video + Static" },
    ],
    cards: [
      {
        num: "04",
        title: "Ad Creatives",
        desc: "Performance-focused.",
      },
      {
        num: "05",
        title: "Video Content",
        desc: "Reels, ads, promos.",
      },
      {
        num: "06",
        title: "Content Strategy",
        desc: "What to show, when.",
      },
    ],
    nodeLabel: "ARTS",
    left: [
      {
        type: "stat" as const,
        val: "4x",
        unit: "Higher Engagement",
        detail: "Metrics that stand out.",
      },
      {
        type: "stat" as const,
        val: "72hr",
        unit: "Fast Delivery",
        detail: "For standard assets.",
      },
      {
        type: "tag" as const,
        content: "Designed for ads, social media, and brand growth.",
      },
    ],
    right: [
      {
        type: "metric" as const,
        val: "Scroll",
        label: "Stopping",
        detail: "Built for attention.",
      },
      {
        type: "quote" as const,
        text: "If it doesn't stop the scroll, it doesn't work.",
      },
      {
        type: "metric" as const,
        val: "High",
        label: "CTR",
        detail: "Designed to click.",
      },
    ],
  },
  {
    label: "GRAPHIC DESIGN",
    num: "04",
    title: "Design that makes your brand ",
    titleEm: "impossible to ignore.",
    stats: [
      { val: "100+", unit: "Design Assets Created", desc: "Custom content" },
      { val: "Brand", unit: "Systems", desc: "Colors, fonts, visuals" },
    ],
    cards: [
      {
        num: "04",
        title: "Social Media Design",
        desc: "Daily content.",
      },
      {
        num: "05",
        title: "Branding",
        desc: "Logos & identity.",
      },
      {
        num: "06",
        title: "Marketing Assets",
        desc: "Ads, banners.",
      },
    ],
    nodeLabel: "VIBE",
    left: [
      {
        type: "stat" as const,
        val: "100%",
        unit: "Consistent",
        detail: "Brand Identity.",
      },
      {
        type: "stat" as const,
        val: "Modern",
        unit: "UI Design",
        detail: "Clean and sleek.",
      },
      {
        type: "tag" as const,
        content: "Built for recognition across all platforms.",
      },
    ],
    right: [
      {
        type: "metric" as const,
        val: "A+",
        label: "Premium Feel",
        detail: "Stand out instantly.",
      },
      {
        type: "quote" as const,
        text: "Good design is seen. Great design is remembered.",
      },
      {
        type: "metric" as const,
        val: "Visual",
        label: "Consistency",
        detail: "Across platforms.",
      },
    ],
  },
  {
    label: "WEB DEVELOPMENT",
    num: "05",
    title: "Websites that don't just look good — ",
    titleEm: "they bring you clients.",
    stats: [
      { val: "100%", unit: "Custom Built", desc: "No templates, no shortcuts" },
      { val: "Mobile", unit: "First", desc: "Optimized for all devices" },
    ],
    cards: [
      {
        num: "04",
        title: "Landing Pages",
        desc: "Built for ads & lead generation.",
      },
      {
        num: "05",
        title: "Funnel Systems",
        desc: "Guide visitors to convert.",
      },
      {
        num: "06",
        title: "UI/UX Design",
        desc: "Smooth, modern experience.",
      },
    ],
    nodeLabel: "CODE",
    left: [
      {
        type: "stat" as const,
        val: "Day 1",
        unit: "SEO-Ready",
        detail: "Built to rank from day one.",
      },
      {
        type: "stat" as const,
        val: "Fast",
        unit: "Lightning Speed",
        detail: "Optimized for better conversions.",
      },
      {
        type: "tag" as const,
        content:
          "Built with modern tech, optimized for performance, and designed for growth.",
      },
    ],
    right: [
      {
        type: "metric" as const,
        val: "ROI",
        label: "Conversion Focused",
        detail: "Every section has a purpose.",
      },
      {
        type: "quote" as const,
        text: "A good website looks nice. A great one sells.",
      },
      {
        type: "metric" as const,
        val: "Scale",
        label: "Scalable",
        detail: "Grows with your business.",
      },
    ],
  },
] as const;

const N = SLIDES.length;

// ─────────────────────────────────────────────────────────────────────────────
// TINY PRESENTATIONAL SUB-COMPONENTS (pure, no hooks, no gsap)
// ─────────────────────────────────────────────────────────────────────────────

type StatItem = { type: "stat"; val: string; unit: string; detail: string };
type TagItem = { type: "tag"; content: string };
type MetricItem = {
  type: "metric";
  val: string;
  label: string;
  detail: string;
};
type QuoteItem = { type: "quote"; text: string };

function LeftCell({ item }: { item: StatItem | TagItem }) {
  if (item.type === "tag") {
    return (
      <div className="flex-1 min-h-0 flex items-center justify-center p-[18px] bg-[#050505] border border-[#181818]">
        <p
          style={{
            fontSize: 9,
            letterSpacing: "0.05em",
            color: "rgba(255,255,255,0.22)",
            lineHeight: 1.9,
          }}
        >
          {item.content}
        </p>
      </div>
    );
  }
  return (
    <div className="flex-1 min-h-0 relative flex flex-col justify-end p-[18px] bg-[#080808] border border-[#181818] overflow-hidden">
      <span
        className="absolute bottom-1 right-3 select-none pointer-events-none leading-none"
        style={{
          fontSize: "3.5rem",
          fontWeight: 700,
          color: "rgba(255,255,255,0.03)",
        }}
      >
        {item.val.replace(/[^0-9]/g, "") || "★"}
      </span>
      <div
        style={{
          fontSize: "clamp(1.2rem,1.7vw,1.6rem)",
          fontWeight: 600,
          letterSpacing: "-0.02em",
          color: "#fff",
          lineHeight: 1,
        }}
      >
        {item.val}
      </div>
      <div
        style={{
          fontSize: 9,
          letterSpacing: "0.07em",
          color: "rgba(255,255,255,0.3)",
          marginTop: 4,
        }}
      >
        {item.unit}
      </div>
      <div
        style={{
          fontSize: 9,
          color: "rgba(255,255,255,0.15)",
          lineHeight: 1.65,
          marginTop: 6,
        }}
      >
        {item.detail}
      </div>
    </div>
  );
}

function RightCell({ item }: { item: MetricItem | QuoteItem }) {
  if (item.type === "quote") {
    return (
      <div className="flex-1 min-h-0 flex flex-col justify-center p-[18px] bg-[#050505] border border-[#181818]">
        <div
          style={{
            fontSize: 9,
            color: "rgba(255,255,255,0.15)",
            marginBottom: 8,
          }}
        >
          —
        </div>
        <div
          style={{
            fontSize: 10,
            color: "rgba(255,255,255,0.28)",
            lineHeight: 1.9,
            fontStyle: "italic",
            letterSpacing: "0.02em",
          }}
        >
          "{item.text}"
        </div>
      </div>
    );
  }
  return (
    <div className="flex-1 min-h-0 flex flex-col justify-end p-[18px] bg-[#080808] border border-[#181818] overflow-hidden">
      <div
        style={{
          fontSize: "clamp(1.2rem,1.7vw,1.6rem)",
          fontWeight: 600,
          letterSpacing: "-0.02em",
          color: "#fff",
          lineHeight: 1,
        }}
      >
        {item.val}
      </div>
      <div
        style={{
          fontSize: 9,
          letterSpacing: "0.07em",
          color: "rgba(255,255,255,0.3)",
          marginTop: 4,
        }}
      >
        {item.label}
      </div>
      <div
        style={{
          fontSize: 9,
          color: "rgba(255,255,255,0.15)",
          lineHeight: 1.65,
          marginTop: 6,
        }}
      >
        {item.detail}
      </div>
    </div>
  );
}

function BentoSlide({ slide }: { slide: (typeof SLIDES)[number] }) {
  return (
    <div
      className="bento-slide absolute inset-0 w-full h-full"
      style={{ willChange: "opacity, transform" }}
    >
      {/* 3-column grid */}
      <div
        className="w-full h-full grid"
        style={{ gridTemplateColumns: "200px 1fr 200px", gap: 3 }}
      >
        {/* ── LEFT SIDEBAR ── */}
        <div className="flex flex-col" style={{ gap: 3 }}>
          {slide.left.map((item, i) => (
            <LeftCell key={i} item={item} />
          ))}
        </div>

        {/* ── CENTER BENTO GRID ── */}
        <div
          className="grid"
          style={{
            gridTemplateColumns: "repeat(3,1fr)",
            gridTemplateRows: "repeat(3,1fr)",
            gap: 3,
          }}
        >
          {/* Featured — 2×2 */}
          <div className="col-span-2 row-span-2 relative flex flex-col justify-between p-6 bg-[#050505] border border-[#181818] overflow-hidden">
            {/* Ghost number */}
            <span
              className="absolute bottom-2 right-3 select-none pointer-events-none leading-none"
              style={{
                fontSize: "clamp(4rem,8vw,7rem)",
                fontWeight: 700,
                color: "rgba(255,255,255,0.03)",
                letterSpacing: "-0.02em",
              }}
            >
              {slide.num}
            </span>
            {/* Label tag */}
            <div>
              <span
                className="inline-block px-2 py-1 border border-white/10"
                style={{
                  fontSize: 8,
                  letterSpacing: "0.22em",
                  color: "rgba(255,255,255,0.2)",
                }}
              >
                {slide.label.toUpperCase()}
              </span>
            </div>
            {/* Title */}
            <div>
              <p
                style={{
                  fontSize: 9,
                  letterSpacing: "0.16em",
                  color: "rgba(255,255,255,0.2)",
                  marginBottom: 10,
                }}
              >
                {slide.num}
              </p>
              <h2
                className="text-white leading-[1.18]"
                style={{
                  fontSize: "clamp(1.4rem,2.2vw,2.1rem)",
                  fontWeight: 300,
                  letterSpacing: "-0.01em",
                }}
              >
                {slide.title}
                <br />
                <span style={{ fontWeight: 600 }}>{slide.titleEm}</span>
              </h2>
            </div>
            {/* Accent line — animated by GSAP on enter */}
            <div
              className="featured-accent absolute bottom-0 left-0 h-[2px] bg-white"
              style={{ width: 0 }}
            />
          </div>

          {/* Stat 1 */}
          <div className="relative flex flex-col justify-end p-5 bg-[#080808] border border-[#181818] overflow-hidden group">
            <p
              style={{
                fontSize: 9,
                letterSpacing: "0.18em",
                color: "rgba(255,255,255,0.18)",
                marginBottom: 6,
              }}
            >
              02
            </p>
            <p
              style={{
                fontSize: "clamp(1.7rem,2.5vw,2.2rem)",
                fontWeight: 600,
                letterSpacing: "-0.02em",
                color: "#fff",
                lineHeight: 1,
              }}
            >
              {slide.stats[0].val}
            </p>
            <p
              style={{
                fontSize: 10,
                letterSpacing: "0.07em",
                color: "rgba(255,255,255,0.3)",
                margin: "4px 0 2px",
              }}
            >
              {slide.stats[0].unit}
            </p>
            <p style={{ fontSize: 10, color: "rgba(255,255,255,0.18)" }}>
              {slide.stats[0].desc}
            </p>
            <div className="absolute bottom-0 left-0 h-px bg-white/20 w-0 group-hover:w-full transition-all duration-500" />
          </div>

          {/* Stat 2 */}
          <div className="relative flex flex-col justify-end p-5 bg-[#080808] border border-[#181818] overflow-hidden group">
            <p
              style={{
                fontSize: 9,
                letterSpacing: "0.18em",
                color: "rgba(255,255,255,0.18)",
                marginBottom: 6,
              }}
            >
              03
            </p>
            <p
              style={{
                fontSize: "clamp(1.7rem,2.5vw,2.2rem)",
                fontWeight: 600,
                letterSpacing: "-0.02em",
                color: "#fff",
                lineHeight: 1,
              }}
            >
              {slide.stats[1].val}
            </p>
            <p
              style={{
                fontSize: 10,
                letterSpacing: "0.07em",
                color: "rgba(255,255,255,0.3)",
                margin: "4px 0 2px",
              }}
            >
              {slide.stats[1].unit}
            </p>
            <p style={{ fontSize: 10, color: "rgba(255,255,255,0.18)" }}>
              {slide.stats[1].desc}
            </p>
            <div className="absolute bottom-0 left-0 h-px bg-white/20 w-0 group-hover:w-full transition-all duration-500" />
          </div>

          {/* Node */}
          <div className="flex items-center justify-center bg-white border border-white">
            <div
              className="w-11 h-11 rounded-full bg-black flex items-center justify-center text-white transition-transform duration-300 hover:scale-110"
              style={{ fontSize: 9, letterSpacing: "0.14em" }}
            >
              {slide.nodeLabel}
            </div>
          </div>

          {/* Cards */}
          {slide.cards.map((card, i) => (
            <div
              key={i}
              className="relative flex flex-col justify-end p-5 bg-[#080808] border border-[#181818] overflow-hidden group"
            >
              <p
                style={{
                  fontSize: 9,
                  letterSpacing: "0.18em",
                  color: "rgba(255,255,255,0.18)",
                  marginBottom: 6,
                }}
              >
                {card.num}
              </p>
              <h4
                style={{
                  fontSize: "clamp(0.8rem,1.1vw,0.95rem)",
                  fontWeight: 400,
                  color: "#fff",
                  marginBottom: 4,
                  lineHeight: 1.35,
                }}
              >
                {card.title}
              </h4>
              <p
                style={{
                  fontSize: 10,
                  color: "rgba(255,255,255,0.35)",
                  lineHeight: 1.7,
                }}
              >
                {card.desc}
              </p>
              <div className="absolute bottom-0 left-0 h-px bg-white/20 w-0 group-hover:w-full transition-all duration-500" />
            </div>
          ))}
        </div>

        {/* ── RIGHT SIDEBAR ── */}
        <div className="flex flex-col" style={{ gap: 3 }}>
          {slide.right.map((item, i) => (
            <RightCell key={i} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MOBILE SLIDE COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

function MobileSlide({
  slide,
  index,
}: {
  slide: (typeof SLIDES)[number];
  index: number;
}) {
  const slideRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = slideRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      // Slide fade-in
      gsap.fromTo(
        el,
        { opacity: 0, y: 60 },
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
        },
      );

      // Stats stagger
      const statEls = el.querySelectorAll(".mob-s-stat");
      gsap.fromTo(
        statEls,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: el,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        },
      );

      // Cards stagger
      const cardEls = el.querySelectorAll(".mob-s-card");
      gsap.fromTo(
        cardEls,
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 65%",
            toggleActions: "play none none reverse",
          },
        },
      );

      // Featured accent line animation
      const accentLine = el.querySelector(".mob-featured-accent");
      if (accentLine) {
        gsap.fromTo(
          accentLine,
          { width: 0 },
          {
            width: "100%",
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 70%",
              toggleActions: "play none none reverse",
            },
          },
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div ref={slideRef} className="mb-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <span
          className="flex items-center gap-2"
          style={{
            fontSize: 9,
            letterSpacing: "0.22em",
            color: "rgba(255,255,255,0.2)",
          }}
        >
          <span className="w-5 h-px bg-white/20 inline-block" />
          {slide.num}
        </span>
        <span
          className="px-3 py-1 border rounded-full"
          style={{
            fontSize: 8,
            letterSpacing: "0.22em",
            borderColor: "rgba(255,255,255,0.1)",
            background: "rgba(255,255,255,0.04)",
            color: "rgba(255,255,255,0.2)",
          }}
        >
          {slide.label.toUpperCase()}
        </span>
      </div>

      {/* Featured Area */}
      <div className="relative bg-[#050505] border border-[#181818] p-5 mb-[3px] overflow-hidden">
        {/* Ghost number */}
        <span
          className="absolute bottom-1 right-2 select-none pointer-events-none leading-none"
          style={{
            fontSize: "4rem",
            fontWeight: 700,
            color: "rgba(255,255,255,0.03)",
          }}
        >
          {slide.num}
        </span>
        <h2
          className="text-white leading-[1.18] relative z-10"
          style={{
            fontSize: "clamp(1.3rem, 5.5vw, 1.8rem)",
            fontWeight: 300,
            letterSpacing: "-0.01em",
          }}
        >
          {slide.title}
          <br />
          <span style={{ fontWeight: 600 }}>{slide.titleEm}</span>
        </h2>
        {/* Accent line */}
        <div
          className="mob-featured-accent absolute bottom-0 left-0 h-[2px] bg-white"
          style={{ width: 0 }}
        />
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-[3px] mb-[3px]">
        {slide.stats.map((stat, i) => (
          <div
            key={i}
            className="mob-s-stat relative flex flex-col justify-end p-4 bg-[#080808] border border-[#181818] overflow-hidden"
          >
            <p
              style={{
                fontSize: 9,
                letterSpacing: "0.18em",
                color: "rgba(255,255,255,0.18)",
                marginBottom: 6,
              }}
            >
              0{index * 2 + i + 2}
            </p>
            <p
              style={{
                fontSize: "clamp(1.4rem, 6vw, 1.8rem)",
                fontWeight: 600,
                letterSpacing: "-0.02em",
                color: "#fff",
                lineHeight: 1,
              }}
            >
              {stat.val}
            </p>
            <p
              style={{
                fontSize: 10,
                letterSpacing: "0.07em",
                color: "rgba(255,255,255,0.3)",
                margin: "4px 0 2px",
              }}
            >
              {stat.unit}
            </p>
            <p style={{ fontSize: 10, color: "rgba(255,255,255,0.18)" }}>
              {stat.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Node + Cards */}
      <div className="flex flex-col gap-[3px]">
        {/* Centered node */}
        <div className="flex items-center justify-center bg-white border border-white py-3">
          <div
            className="w-10 h-10 rounded-full bg-black flex items-center justify-center text-white"
            style={{ fontSize: 9, letterSpacing: "0.14em" }}
          >
            {slide.nodeLabel}
          </div>
        </div>

        {/* Cards */}
        {slide.cards.map((card, i) => (
          <div
            key={i}
            className="mob-s-card relative flex flex-col justify-end p-4 bg-[#080808] border border-[#181818] overflow-hidden"
          >
            <p
              style={{
                fontSize: 9,
                letterSpacing: "0.18em",
                color: "rgba(255,255,255,0.18)",
                marginBottom: 6,
              }}
            >
              {card.num}
            </p>
            <h4
              style={{
                fontSize: 14,
                fontWeight: 400,
                color: "#fff",
                marginBottom: 4,
                lineHeight: 1.35,
              }}
            >
              {card.title}
            </h4>
            <p
              style={{
                fontSize: 11,
                color: "rgba(255,255,255,0.35)",
                lineHeight: 1.7,
              }}
            >
              {card.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MOBILE SERVICE SECTION
// ─────────────────────────────────────────────────────────────────────────────

function MobileServiceSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="md:hidden bg-black px-4 py-16"
      style={{ fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif" }}
    >
      {/* Header */}
      <div ref={headerRef} className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <span
            style={{
              fontSize: 9,
              letterSpacing: "0.22em",
              color: "rgba(255,255,255,0.2)",
            }}
          >
            WHY WE'RE DIFFERENT
          </span>
        </div>
        <div className="h-px bg-white/[0.06] mb-6" />
      </div>

      {/* Slides */}
      {SLIDES.map((slide, i) => (
        <MobileSlide key={i} slide={slide} index={i} />
      ))}

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
        <span
          style={{
            fontSize: 9,
            color: "rgba(255,255,255,0.18)",
            letterSpacing: "0.14em",
          }}
        >
          SCROLL TO EXPLORE
        </span>
        <span
          style={{
            fontSize: 9,
            color: "rgba(255,255,255,0.18)",
            letterSpacing: "0.14em",
          }}
        >
          SERVICES — HUESPIRE
        </span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

export default function ServiceSection() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const slidesRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  // Header refs — updated imperatively, never via React state
  const labelRef = useRef<HTMLSpanElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  // Dot refs
  const dotRefs = useRef<(HTMLDivElement | null)[]>([]);
  // Current slide index for button nav
  const currentSlideRef = useRef(0);
  const prevBtnRef = useRef<HTMLButtonElement>(null);
  const nextBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Only run desktop scroll animations on md+
    if (window.innerWidth < 768) return;

    const ctx = gsap.context(() => {
      const slides = gsap.utils.toArray<HTMLElement>(".bento-slide");
      if (!slides.length) return;

      // ── Initial state: first slide visible, rest invisible ──
      gsap.set(slides, { opacity: 0, y: 20 });
      gsap.set(slides[0], { opacity: 1, y: 0 });

      // ── Animate accent line on first slide ──
      const firstAccent = slides[0].querySelector(".featured-accent");
      if (firstAccent) {
        gsap.fromTo(
          firstAccent,
          { width: 0 },
          { width: "100%", duration: 1, ease: "power3.out", delay: 0.3 },
        );
      }

      let lastIdx = 0;

      // Update header / dots / progress imperatively (no React state)
      const updateUI = (idx: number) => {
        if (idx === lastIdx) return;
        lastIdx = idx;
        currentSlideRef.current = idx;

        // Update prev/next button states
        if (prevBtnRef.current) {
          prevBtnRef.current.style.opacity = idx === 0 ? "0.3" : "1";
          prevBtnRef.current.style.pointerEvents = idx === 0 ? "none" : "auto";
        }
        if (nextBtnRef.current) {
          nextBtnRef.current.style.opacity = idx === N - 1 ? "0.3" : "1";
          nextBtnRef.current.style.pointerEvents =
            idx === N - 1 ? "none" : "auto";
        }

        // Label
        if (labelRef.current) {
          gsap.to(labelRef.current, {
            opacity: 0,
            y: -6,
            duration: 0.2,
            ease: "power2.in",
            onComplete: () => {
              if (labelRef.current)
                labelRef.current.textContent = SLIDES[idx].label.toUpperCase();
              gsap.to(labelRef.current, {
                opacity: 1,
                y: 0,
                duration: 0.25,
                ease: "power2.out",
              });
            },
          });
        }
        // Counter
        if (counterRef.current) {
          counterRef.current.textContent = `0${idx + 1} / 0${N}`;
        }
        // Dots
        dotRefs.current.forEach((dot, i) => {
          if (!dot) return;
          gsap.to(dot, {
            width: i === idx ? 36 : 16,
            backgroundColor: i === idx ? "#fff" : "rgba(255,255,255,0.15)",
            duration: 0.35,
            ease: "power2.out",
          });
        });
        // Progress bar
        if (progressRef.current) {
          gsap.to(progressRef.current, {
            width: `${((idx + 1) / N) * 100}%`,
            duration: 0.5,
            ease: "power2.out",
          });
        }
        // Accent bar on incoming slide
        const accent = slides[idx]?.querySelector(".featured-accent");
        if (accent) {
          gsap.fromTo(
            accent,
            { width: 0 },
            { width: "100%", duration: 0.8, ease: "power3.out", delay: 0.15 },
          );
        }
      };

      // ── Build per-slide ScrollTriggers ──
      // Each slide occupies 1/N of the total scroll range


      slides.forEach((slide, i) => {
        const startPct = i / N;
        const endPct = (i + 1) / N;

        // Enter: fade in when this slide's range starts
        ScrollTrigger.create({
          trigger: wrapperRef.current,
          start: () =>
            `top+=${startPct * (wrapperRef.current!.offsetHeight - window.innerHeight)} top`,
          end: () =>
            `top+=${endPct * (wrapperRef.current!.offsetHeight - window.innerHeight)} top`,
          onEnter: () => {
            gsap.to(slide, {
              opacity: 1,
              y: 0,
              duration: 0.5,
              ease: "power3.out",
            });
            if (i > 0)
              gsap.to(slides[i - 1], {
                opacity: 0,
                y: -18,
                duration: 0.4,
                ease: "power2.in",
              });
            updateUI(i);
          },
          onEnterBack: () => {
            gsap.to(slide, {
              opacity: 1,
              y: 0,
              duration: 0.5,
              ease: "power3.out",
            });
            if (i < N - 1)
              gsap.to(slides[i + 1], {
                opacity: 0,
                y: 20,
                duration: 0.4,
                ease: "power2.in",
              });
            updateUI(i);
          },
        });
      });

      // ── Master ScrollTrigger just for pinning ──
      ScrollTrigger.create({
        trigger: wrapperRef.current,
        start: "top top",
        end: `+=${(N - 1) * 100}%`,
        pin: stickyRef.current,
        pinSpacing: false,
        anticipatePin: 1,
        scrub: 1,
        snap: {
          snapTo: 1 / (N - 1),
          duration: { min: 0.4, max: 0.8 },
          ease: "power2.inOut",
          delay: 0.05,
        },
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* ── MOBILE VERSION ── */}
      <MobileServiceSection />

      {/* ── DESKTOP VERSION ── */}
      <div
        ref={wrapperRef}
        style={{ height: `${N * 100}vh` }}
        className="relative bg-black hidden md:block"
      >
        {/* ── STICKY VIEWPORT ── */}
        <div
          ref={stickyRef}
          className="w-full h-screen bg-black flex flex-col overflow-hidden"
          style={{ fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif" }}
        >
          <div className="flex-1 flex flex-col min-h-0 max-w-[1440px] mx-auto w-full px-4">
            {/* ── HEADER ── */}
            <div className="flex items-center justify-between py-[14px] border-b border-white/[0.06] shrink-0">
              <div className="flex items-center gap-[10px]">
                <span
                  style={{
                    fontSize: 9,
                    letterSpacing: "0.22em",
                    color: "rgba(255,255,255,0.2)",
                  }}
                >
                  SERVICES DESIGNED TO GROW YOUR BUSINESS
                </span>
                <span className="w-8 h-px bg-white/10 inline-block" />
                <span
                  ref={labelRef}
                  style={{
                    fontSize: 9,
                    letterSpacing: "0.18em",
                    color: "rgba(255,255,255,0.42)",
                  }}
                >
                  {SLIDES[0].label.toUpperCase()}
                </span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex gap-[6px] items-center">
                  {SLIDES.map((_, i) => (
                    <div
                      key={i}
                      ref={(el) => {
                        dotRefs.current[i] = el;
                      }}
                      style={{
                        height: 2,
                        width: i === 0 ? 36 : 16,
                        borderRadius: 1,
                        backgroundColor:
                          i === 0 ? "#fff" : "rgba(255,255,255,0.15)",
                      }}
                    />
                  ))}
                </div>
                <span
                  ref={counterRef}
                  style={{
                    fontSize: 10,
                    letterSpacing: "0.12em",
                    color: "rgba(255,255,255,0.22)",
                  }}
                  className="tabular-nums"
                >
                  01 / 0{N}
                </span>
              </div>
            </div>

            {/* ── SLIDE CONTAINER ── */}
            <div
              ref={slidesRef}
              className="relative flex-1 min-h-0"
              style={{ paddingTop: 3, paddingBottom: 3 }}
            >
              {SLIDES.map((slide, i) => (
                <BentoSlide key={i} slide={slide} />
              ))}
            </div>

            {/* ── PROGRESS BAR ── */}
            <div className="h-[2px] bg-white/[0.05] relative shrink-0">
              <div
                ref={progressRef}
                className="absolute left-0 top-0 h-full bg-white"
                style={{ width: `${(1 / N) * 100}%` }}
              />
            </div>

            {/* ── FOOTER ── */}
            <div className="flex items-center justify-between py-[10px] shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 border border-white/20 rounded-sm flex items-center justify-center">
                  <div className="w-[3px] h-[3px] bg-white/40 rounded-sm" />
                </div>
                <span
                  style={{
                    fontSize: 9,
                    color: "rgba(255,255,255,0.18)",
                    letterSpacing: "0.14em",
                  }}
                >
                  SCROLL TO EXPLORE
                </span>
              </div>
              {/* Prev / Next nav buttons */}
              <div className="flex items-center gap-3">
                <button
                  ref={prevBtnRef}
                  onClick={() => {
                    const idx = currentSlideRef.current;
                    if (idx <= 0 || !wrapperRef.current) return;
                    const wrapper = wrapperRef.current;
                    const wrapperTop =
                      wrapper.getBoundingClientRect().top + window.scrollY;
                    const segH = wrapper.offsetHeight / N;
                    window.scrollTo({
                      top: wrapperTop + (idx - 1) * segH,
                      behavior: "smooth",
                    });
                  }}
                  className="group flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] transition-all duration-200 text-white/50 hover:text-white text-[11px] font-medium"
                  style={{
                    fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif",
                    letterSpacing: "0.04em",
                  }}
                >
                  <span className="group-hover:-translate-x-0.5 transition-transform inline-block">
                    ←
                  </span>
                  Prev
                </button>
                <button
                  ref={nextBtnRef}
                  onClick={() => {
                    const idx = currentSlideRef.current;
                    if (idx >= N - 1 || !wrapperRef.current) return;
                    const wrapper = wrapperRef.current;
                    const wrapperTop =
                      wrapper.getBoundingClientRect().top + window.scrollY;
                    const segH = wrapper.offsetHeight / N;
                    window.scrollTo({
                      top: wrapperTop + (idx + 1) * segH,
                      behavior: "smooth",
                    });
                  }}
                  className="group flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] transition-all duration-200 text-white/50 hover:text-white text-[11px] font-medium"
                  style={{
                    fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif",
                    letterSpacing: "0.04em",
                  }}
                >
                  Next
                  <span className="group-hover:translate-x-0.5 transition-transform inline-block">
                    →
                  </span>
                </button>
              </div>
              <span
                style={{
                  fontSize: 9,
                  color: "rgba(255,255,255,0.18)",
                  letterSpacing: "0.14em",
                }}
              >
                SERVICES — HUESPIRE AGENCY
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
