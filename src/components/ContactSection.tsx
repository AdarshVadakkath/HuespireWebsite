"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const infoItemsRef = useRef<HTMLDivElement>(null);
  const marqueRef = useRef<HTMLDivElement>(null);

  // ── Country codes ──────────────────────────────────────────
  const countryCodes = [
    { code: "+91", flag: "🇮🇳", country: "India" },
    { code: "+1", flag: "🇺🇸", country: "USA" },
    { code: "+44", flag: "🇬🇧", country: "UK" },
    { code: "+61", flag: "🇦🇺", country: "Australia" },
    { code: "+971", flag: "🇦🇪", country: "UAE" },
    { code: "+966", flag: "🇸🇦", country: "Saudi Arabia" },
    { code: "+974", flag: "🇶🇦", country: "Qatar" },
    { code: "+968", flag: "🇴🇲", country: "Oman" },
    { code: "+973", flag: "🇧🇭", country: "Bahrain" },
    { code: "+965", flag: "🇰🇼", country: "Kuwait" },
    { code: "+49", flag: "🇩🇪", country: "Germany" },
    { code: "+33", flag: "🇫🇷", country: "France" },
    { code: "+81", flag: "🇯🇵", country: "Japan" },
    { code: "+86", flag: "🇨🇳", country: "China" },
    { code: "+82", flag: "🇰🇷", country: "South Korea" },
    { code: "+65", flag: "🇸🇬", country: "Singapore" },
    { code: "+60", flag: "🇲🇾", country: "Malaysia" },
    { code: "+55", flag: "🇧🇷", country: "Brazil" },
    { code: "+52", flag: "🇲🇽", country: "Mexico" },
    { code: "+27", flag: "🇿🇦", country: "South Africa" },
    { code: "+234", flag: "🇳🇬", country: "Nigeria" },
    { code: "+254", flag: "🇰🇪", country: "Kenya" },
    { code: "+7", flag: "🇷🇺", country: "Russia" },
    { code: "+39", flag: "🇮🇹", country: "Italy" },
    { code: "+34", flag: "🇪🇸", country: "Spain" },
    { code: "+31", flag: "🇳🇱", country: "Netherlands" },
    { code: "+46", flag: "🇸🇪", country: "Sweden" },
    { code: "+41", flag: "🇨🇭", country: "Switzerland" },
    { code: "+48", flag: "🇵🇱", country: "Poland" },
    { code: "+63", flag: "🇵🇭", country: "Philippines" },
    { code: "+62", flag: "🇮🇩", country: "Indonesia" },
    { code: "+66", flag: "🇹🇭", country: "Thailand" },
    { code: "+84", flag: "🇻🇳", country: "Vietnam" },
    { code: "+92", flag: "🇵🇰", country: "Pakistan" },
    { code: "+880", flag: "🇧🇩", country: "Bangladesh" },
    { code: "+94", flag: "🇱🇰", country: "Sri Lanka" },
    { code: "+977", flag: "🇳🇵", country: "Nepal" },
  ];

  // ── Form state ──────────────────────────────────────────
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    countryCode: "+91",
    phone: "",
    service: "Select a service",
    budget: "Select budget",
    message: "",
  });
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field on edit
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errors.name = "Name is required (min 2 characters).";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }

    if (
      formData.phone.trim() &&
      !/^[\d\s()-]{6,15}$/.test(formData.phone.trim())
    ) {
      errors.phone = "Please enter a valid phone number.";
    }

    if (!formData.service || formData.service === "Select a service") {
      errors.service = "Please select a service.";
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errors.message = "Message is required (min 10 characters).";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage("");

    if (!validateForm()) return;

    setSubmitStatus("loading");

    try {
      // Combine countryCode + phone for the backend
      const payload = {
        ...formData,
        phone: formData.phone.trim()
          ? `${formData.countryCode} ${formData.phone.trim()}`
          : "",
      };

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSubmitStatus("success");
        setStatusMessage(data.message || "Message sent successfully!");
        setFormData({
          name: "",
          email: "",
          company: "",
          countryCode: "+91",
          phone: "",
          service: "Select a service",
          budget: "Select budget",
          message: "",
        });
        setFormErrors({});
      } else {
        setSubmitStatus("error");
        setStatusMessage(data.message || "Failed to send message.");
      }
    } catch {
      setSubmitStatus("error");
      setStatusMessage("Failed to send message. Please try again later.");
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading split animation
      const chars = headingRef.current?.querySelectorAll(".char");
      if (chars) {
        gsap.fromTo(
          chars,
          { y: 120, opacity: 0, skewY: 8 },
          {
            y: 0,
            opacity: 1,
            skewY: 0,
            duration: 1,
            stagger: 0.04,
            ease: "expo.out",
            scrollTrigger: {
              trigger: headingRef.current,
              start: "top 85%",
            },
          },
        );
      }

      // Line expand
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.4,
          ease: "expo.out",
          scrollTrigger: {
            trigger: lineRef.current,
            start: "top 90%",
          },
        },
      );

      // Left panel
      gsap.fromTo(
        leftRef.current,
        { x: -60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.1,
          ease: "expo.out",
          scrollTrigger: {
            trigger: leftRef.current,
            start: "top 80%",
          },
        },
      );

      // Right panel
      gsap.fromTo(
        rightRef.current,
        { x: 60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.1,
          ease: "expo.out",
          scrollTrigger: {
            trigger: rightRef.current,
            start: "top 80%",
          },
        },
      );

      // Info items stagger
      const items = infoItemsRef.current?.querySelectorAll(".info-item");
      if (items) {
        gsap.fromTo(
          items,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: "expo.out",
            scrollTrigger: {
              trigger: infoItemsRef.current,
              start: "top 80%",
            },
          },
        );
      }

      // Marquee infinite scroll
      if (marqueRef.current) {
        gsap.to(marqueRef.current.querySelector(".marquee-track"), {
          x: "-50%",
          duration: 18,
          ease: "none",
          repeat: -1,
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const headingText = "Let's Work Together";
  const words = headingText.split(" ");

  return (
    <section
      ref={sectionRef}
      className="bg-black text-white overflow-hidden"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Google Fonts */}
      <style>{`
        .mono { font-family: 'Inter', sans-serif; }

        input::placeholder,
        textarea::placeholder {
          color: rgba(255,255,255,0.2);
        }

        input, textarea, select {
          font-family: 'Inter', sans-serif;
          font-size: 13px;
        }

        .field-wrap input:focus ~ .field-border,
        .field-wrap textarea:focus ~ .field-border,
        .field-wrap select:focus ~ .field-border {
          transform: scaleX(1);
        }

        .field-border {
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.4s cubic-bezier(0.22,1,0.36,1);
        }

        .submit-btn::after {
          content: '';
          position: absolute;
          inset: 0;
          background: white;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.5s cubic-bezier(0.22,1,0.36,1);
          z-index: 0;
        }

        .submit-btn:hover::after {
          transform: scaleX(1);
        }

        .submit-btn span {
          position: relative;
          z-index: 1;
          transition: color 0.5s ease;
        }

        .submit-btn:hover span {
          color: black;
        }

        .info-link {
          position: relative;
          display: inline-block;
        }

        .info-link::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 100%;
          height: 1px;
          background: white;
          transform: scaleX(0);
          transform-origin: right;
          transition: transform 0.4s cubic-bezier(0.22,1,0.36,1);
        }

        .info-link:hover::after {
          transform: scaleX(1);
          transform-origin: left;
        }

        .char {
          display: inline-block;
          overflow: hidden;
        }

        select option {
          background: black;
          color: white;
        }

        .noise-overlay {
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E");
          background-size: 256px 256px;
        }
      `}</style>

      {/* Noise texture overlay */}
      <div
        className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.025] z-0"
        aria-hidden
      />

      {/* Top marquee */}
      <div
        ref={marqueRef}
        className="border-b border-white/10 overflow-hidden py-3"
      >
        <div
          className="marquee-track flex gap-0 whitespace-nowrap"
          style={{ width: "max-content" }}
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="mono text-[11px] tracking-[0.3em] uppercase text-white/20 px-10"
            >
              Contact Us&nbsp;&nbsp;✦&nbsp;&nbsp;Let's
              Talk&nbsp;&nbsp;✦&nbsp;&nbsp;Start a
              Project&nbsp;&nbsp;✦&nbsp;&nbsp;Get in Touch&nbsp;&nbsp;✦
            </span>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-5 md:px-8 lg:px-16 pt-14 md:pt-20 pb-20 md:pb-32">
        {/* Big heading */}
        <div className="mb-4">
          <p className="mono text-[11px] tracking-[0.4em] uppercase text-white/30 mb-6">
            — 04 / Contact
          </p>
          <h2
            ref={headingRef}
            className="text-[clamp(32px,9vw,140px)] font-normal leading-[0.9] tracking-tight mb-0"
            style={{ overflow: "hidden" }}
          >
            {words.map((word, wi) => (
              <span
                key={wi}
                className="inline-block mr-[0.25em] last:mr-0"
                style={{ overflow: "hidden", verticalAlign: "bottom" }}
              >
                {word.split("").map((ch, ci) => (
                  <span
                    key={ci}
                    className="char"
                    style={{ display: "inline-block" }}
                  >
                    {ch}
                  </span>
                ))}
              </span>
            ))}
          </h2>
        </div>

        {/* Divider */}
        <div
          ref={lineRef}
          className="w-full h-px bg-white/20 mb-10 md:mb-20 origin-left"
        />

        {/* Two column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20 xl:gap-32 items-start">
          {/* LEFT */}
          <div ref={leftRef}>
            <p className="mono text-white/40 text-[13px] leading-relaxed mb-10 md:mb-16 max-w-xs">
              Have a project in mind? We turn ambitions into extraordinary
              digital realities. Reach out — we respond within 24 hours.
            </p>

            {/* Contact info */}
            <div ref={infoItemsRef} className="space-y-0">
              {[
                {
                  label: "Email",
                  value: "hello@huespire.com",
                  href: "mailto:hello@huespire.com",
                },
                {
                  label: "Phone",
                  value: "+91 9742010874",
                  href: "tel:+91 9742010874",
                },
                { label: "Location", value: "Global — Remote", href: null },
              ].map((item) => (
                <div
                  key={item.label}
                  className="info-item border-t border-white/10 py-5 md:py-6 flex flex-col sm:flex-row sm:justify-between sm:items-center items-start gap-2 group"
                >
                  <span className="mono text-[11px] tracking-[0.3em] uppercase text-white/30">
                    {item.label}
                  </span>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="info-link text-white text-[15px] tracking-tight"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span
                      className="text-white text-[15px] tracking-tight"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {item.value}
                    </span>
                  )}
                </div>
              ))}
              <div className="info-item border-t border-b border-white/10 py-6" />
            </div>

            {/* Strategy call */}
            <div className="mt-14">
              <p className="mono text-[11px] tracking-[0.3em] uppercase text-white/30 mb-4">
                Prefer to talk?
              </p>
              <p
                className="text-white/70 text-xl md:text-2xl mb-6 leading-snug"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Book a free 30-minute
                <br />
                <em>strategy call.</em>
              </p>
              <button className="group relative mono text-[11px] md:text-[12px] tracking-[0.2em] md:tracking-[0.25em] uppercase border border-white/30 px-5 md:px-7 py-3.5 md:py-4 overflow-hidden hover:border-white transition-colors duration-500">
                <span className="relative z-10 text-white group-hover:text-black transition-colors duration-500">
                  Schedule Now →
                </span>
                <span className="absolute inset-0 bg-white scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 z-0" />
              </button>
            </div>
          </div>

          {/* RIGHT — Form */}
          <div ref={rightRef}>
            {/* Form border frame */}
            <div className="relative border border-white/10 p-6 md:p-10 lg:p-12">
              {/* Corner decorations */}
              <span className="absolute top-0 left-0 w-3 h-3 border-t border-l border-white" />
              <span className="absolute top-0 right-0 w-3 h-3 border-t border-r border-white" />
              <span className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-white" />
              <span className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-white" />

              <p className="mono text-[11px] tracking-[0.3em] uppercase text-white/30 mb-8">
                Send a Message
              </p>

              <form className="space-y-8" onSubmit={handleSubmit}>
                {/* Row: Name + Email */}
                <div className="grid sm:grid-cols-2 gap-8">
                  {[
                    {
                      label: "Your Name *",
                      name: "name",
                      type: "text",
                      placeholder: "John Doe",
                    },
                    {
                      label: "Email Address *",
                      name: "email",
                      type: "email",
                      placeholder: "john@company.com",
                    },
                  ].map((f) => (
                    <div key={f.label} className="field-wrap relative">
                      <label className="mono text-[10px] tracking-[0.3em] uppercase text-white/30 block mb-3">
                        {f.label}
                      </label>
                      <input
                        type={f.type}
                        name={f.name}
                        value={formData[f.name as keyof typeof formData]}
                        onChange={handleChange}
                        placeholder={f.placeholder}
                        className={`w-full bg-transparent border-b pb-3 text-white focus:outline-none transition-colors duration-300 ${
                          formErrors[f.name]
                            ? "border-red-500"
                            : "border-white/15 focus:border-white"
                        }`}
                      />
                      <div className="field-border absolute bottom-0 left-0 right-0 h-px bg-white" />
                      {formErrors[f.name] && (
                        <p className="text-red-400 text-[11px] mt-2 tracking-wide">
                          {formErrors[f.name]}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                {/* Row: Company + Phone */}
                <div className="grid sm:grid-cols-2 gap-8">
                  <div className="field-wrap relative">
                    <label className="mono text-[10px] tracking-[0.3em] uppercase text-white/30 block mb-3">
                      Company Name
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Your Company"
                      className="w-full bg-transparent border-b border-white/15 pb-3 text-white focus:outline-none focus:border-white transition-colors duration-300"
                    />
                    <div className="field-border absolute bottom-0 left-0 right-0 h-px bg-white" />
                  </div>
                  <div className="field-wrap relative">
                    <label className="mono text-[10px] tracking-[0.3em] uppercase text-white/30 block mb-3">
                      Mobile Number
                    </label>
                    <div className="flex gap-3 items-end">
                      <select
                        name="countryCode"
                        value={formData.countryCode}
                        onChange={handleChange}
                        className="bg-transparent border-b border-white/15 pb-3 text-white/80 focus:outline-none focus:border-white transition-colors duration-300 appearance-none cursor-pointer shrink-0 pr-1"
                        style={{ width: "90px", fontSize: "13px" }}
                      >
                        {countryCodes.map((c) => (
                          <option
                            key={c.code + c.country}
                            value={c.code}
                            style={{ background: "#111" }}
                          >
                            {c.flag} {c.code}
                          </option>
                        ))}
                      </select>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="98765 43210"
                        className={`flex-1 bg-transparent border-b pb-3 text-white focus:outline-none transition-colors duration-300 ${
                          formErrors.phone
                            ? "border-red-500"
                            : "border-white/15 focus:border-white"
                        }`}
                      />
                    </div>
                    <div className="field-border absolute bottom-0 left-0 right-0 h-px bg-white" />
                    {formErrors.phone && (
                      <p className="text-red-400 text-[11px] mt-2 tracking-wide">
                        {formErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row: Service + Budget */}
                <div className="grid sm:grid-cols-2 gap-8">
                  {[
                    {
                      label: "Service *",
                      name: "service",
                      options: [
                        "Select a service",
                        "Web Design",
                        "Branding",
                        "Development",
                        "Marketing",
                      ],
                    },
                    {
                      label: "Budget",
                      name: "budget",
                      options: [
                        "Select budget",
                        "$1k – $5k",
                        "$5k – $10k",
                        "$10k+",
                      ],
                    },
                  ].map((f) => (
                    <div key={f.label} className="field-wrap relative">
                      <label className="mono text-[10px] tracking-[0.3em] uppercase text-white/30 block mb-3">
                        {f.label}
                      </label>
                      <select
                        name={f.name}
                        value={formData[f.name as keyof typeof formData]}
                        onChange={handleChange}
                        className={`w-full bg-transparent border-b pb-3 text-white/60 focus:outline-none focus:text-white transition-colors duration-300 appearance-none cursor-pointer ${
                          formErrors[f.name]
                            ? "border-red-500"
                            : "border-white/15 focus:border-white"
                        }`}
                      >
                        {f.options.map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                      <div className="field-border absolute bottom-0 left-0 right-0 h-px bg-white" />
                      {formErrors[f.name] && (
                        <p className="text-red-400 text-[11px] mt-2 tracking-wide">
                          {formErrors[f.name]}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                {/* Message */}
                <div className="field-wrap relative">
                  <label className="mono text-[10px] tracking-[0.3em] uppercase text-white/30 block mb-3">
                    Project Details *
                  </label>
                  <textarea
                    rows={4}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project, goals, and timeline..."
                    className={`w-full bg-transparent border-b pb-3 text-white focus:outline-none transition-colors duration-300 resize-none ${
                      formErrors.message
                        ? "border-red-500"
                        : "border-white/15 focus:border-white"
                    }`}
                  />
                  <div className="field-border absolute bottom-0 left-0 right-0 h-px bg-white" />
                  {formErrors.message && (
                    <p className="text-red-400 text-[11px] mt-2 tracking-wide">
                      {formErrors.message}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6">
                  <p className="mono text-[10px] text-white/20 leading-relaxed max-w-[280px]">
                    By submitting you agree to our privacy policy.
                  </p>
                  <button
                    type="submit"
                    disabled={submitStatus === "loading"}
                    className="submit-btn relative w-full sm:w-auto border border-white px-8 sm:px-10 py-3.5 sm:py-4 overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    <span className="mono text-[11px] tracking-[0.3em] uppercase text-white">
                      {submitStatus === "loading" ? "Sending..." : "Send →"}
                    </span>
                  </button>
                </div>
                {statusMessage && (
                  <p
                    className={`mono text-[11px] tracking-[0.15em] mt-2 ${
                      submitStatus === "success"
                        ? "text-green-400"
                        : "text-red-400"
                    }`}
                  >
                    {statusMessage}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="border-t border-white/10 px-5 md:px-8 lg:px-16 py-5 flex flex-col md:flex-row gap-2 justify-between items-center">
        <p className="mono text-[10px] tracking-[0.3em] uppercase text-white/20">
          © 2025 Huespire
        </p>
        <p className="mono text-[10px] tracking-[0.3em] uppercase text-white/20">
          All rights reserved
        </p>
      </div>
    </section>
  );
}
