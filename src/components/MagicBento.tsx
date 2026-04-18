import { Heading } from "./Heading";

import bento from "../assets/bento1.mp4";
import bento1 from "../assets/bento2.mp4";
import bento5 from "../assets/bento5.mp4";
import bento3 from "../assets/bento3.mp4";

const CapabilitiesSection = () => {
  return (
    <div className="relative w-full overflow-hidden">
      <section
        className="relative w-full flex flex-col items-center justify-start px-4 md:px-6 pb-20"
        style={{
          paddingTop: "100px",
          zIndex: 0,
        }}
      >
        <div className="max-w-7xl mx-auto w-full">
          {/* Heading — just above the bento cards */}
          <Heading />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-5 relative z-0">
            <div className="md:col-span-2 group relative bg-white border border-zinc-200 rounded-3xl">
              <div className="p-6 h-full flex flex-col justify-between">
                <div className="flex gap-6 h-full">
                  {/* LEFT: Content */}
                  <div className="flex flex-col justify-between flex-1">
                    <div>
                      <h3 className="text-zinc-900 text-lg font-bold mb-1">
                        Marketing Automation & AI
                      </h3>
                      <p className="text-zinc-700 font-medium text-sm mb-5">
                        Systems that scale you.
                      </p>
                      <ul className="space-y-3 mb-6 font-semibold">
                        {[
                          {
                            label: "AI Workflows",
                            icon: (
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 16 16"
                                fill="none"
                              >
                                <circle
                                  cx="8"
                                  cy="4"
                                  r="2"
                                  stroke="currentColor"
                                  strokeWidth="1.2"
                                />
                                <circle
                                  cx="4"
                                  cy="12"
                                  r="2"
                                  stroke="currentColor"
                                  strokeWidth="1.2"
                                />
                                <circle
                                  cx="12"
                                  cy="12"
                                  r="2"
                                  stroke="currentColor"
                                  strokeWidth="1.2"
                                />
                                <path
                                  d="M7 6l-2 4M9 6l2 4"
                                  stroke="currentColor"
                                  strokeWidth="1.2"
                                  strokeLinecap="round"
                                />
                              </svg>
                            ),
                          },
                          {
                            label: "Email Automation",
                            icon: (
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 16 16"
                                fill="none"
                              >
                                <rect
                                  x="2"
                                  y="4"
                                  width="12"
                                  height="8"
                                  rx="1"
                                  stroke="currentColor"
                                  strokeWidth="1.2"
                                />
                                <path
                                  d="M2 5l6 4 6-4"
                                  stroke="currentColor"
                                  strokeWidth="1.2"
                                  strokeLinecap="round"
                                />
                                <path
                                  d="M11 15l2-2-2-2"
                                  stroke="currentColor"
                                  strokeWidth="1.2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                                <path
                                  d="M13 13H7"
                                  stroke="currentColor"
                                  strokeWidth="1.2"
                                  strokeLinecap="round"
                                />
                              </svg>
                            ),
                          },
                          {
                            label: "Lead Scoring",
                            icon: (
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 16 16"
                                fill="none"
                              >
                                <circle
                                  cx="8"
                                  cy="8"
                                  r="6"
                                  stroke="currentColor"
                                  strokeWidth="1.2"
                                />
                                <path
                                  d="M8 4l1.2 2.5 2.8.4-2 2 .5 2.8L8 10.4l-2.5 1.3.5-2.8-2-2 2.8-.4L8 4z"
                                  stroke="currentColor"
                                  strokeWidth="1.2"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            ),
                          },
                          {
                            label: "CRM Integrations",
                            icon: (
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 16 16"
                                fill="none"
                              >
                                <rect
                                  x="2"
                                  y="2"
                                  width="5"
                                  height="5"
                                  rx="1"
                                  stroke="currentColor"
                                  strokeWidth="1.2"
                                />
                                <rect
                                  x="9"
                                  y="9"
                                  width="5"
                                  height="5"
                                  rx="1"
                                  stroke="currentColor"
                                  strokeWidth="1.2"
                                />
                                <path
                                  d="M4.5 7v4.5H9M11.5 9V4.5H7"
                                  stroke="currentColor"
                                  strokeWidth="1.2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            ),
                          },
                        ].map((f) => (
                          <li
                            key={f.label}
                            className="flex items-center gap-3 text-sm text-zinc-700"
                          >
                            <span className="w-7 h-7 rounded-lg  bg-zinc-50 flex items-center justify-center text-zinc-500 flex-shrink-0">
                              {f.icon}
                            </span>
                            {f.label}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button className="self-start flex items-center gap-2 bg-zinc-900 text-white text-sm font-medium px-5 py-2.5 rounded-2xl hover:bg-zinc-700 transition-colors">
                      See How It Works
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                      >
                        <path
                          d="M2 6h8M6 2l4 4-4 4"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>

                  {/* RIGHT: AI Hub + Video */}
                  <div className="flex flex-col gap-4 w-40 md:w-52 flex-shrink-0 hidden md:flex">
                    {/* AI Hub */}

                    {/* Video */}
                    <div className="rounded-2xl overflow-hidden flex-1 min-h-[100px]">
                      <video
                        className="w-full h-full object-cover"
                        src={bento}
                        autoPlay
                        muted
                        loop
                        playsInline
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-3 group relative bg-white border border-zinc-200 rounded-3xl overflow-hidden">
              <div className="grid md:grid-cols-2 h-full mobile-bento-inner-2">
                {/* LEFT SIDE */}
                <div className="p-8 flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-zinc-900 mb-3">
                      Funnel & Web Design
                    </h3>
                    <p className="text-zinc-500 mb-6">
                      Built to convert, not just look good.
                    </p>

                    <ul className="space-y-3 text-sm text-zinc-700 font-medium">
                      {[
                        {
                          label: "Landing Pages",
                          icon: (
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 16 16"
                              fill="none"
                            >
                              <rect
                                x="3"
                                y="2"
                                width="10"
                                height="12"
                                rx="1.5"
                                stroke="currentColor"
                                strokeWidth="1.2"
                              />
                              <path
                                d="M5 5h6M5 8h4"
                                stroke="currentColor"
                                strokeWidth="1.2"
                                strokeLinecap="round"
                              />
                            </svg>
                          ),
                        },
                        {
                          label: "Sales Funnels",
                          icon: (
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 16 16"
                              fill="none"
                            >
                              <polygon
                                points="2,2 14,2 9,8 9,13 7,15 7,8"
                                stroke="currentColor"
                                strokeWidth="1.2"
                                strokeLinejoin="round"
                              />
                            </svg>
                          ),
                        },
                        {
                          label: "Mobile Optimization",
                          icon: (
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 16 16"
                              fill="none"
                            >
                              <rect
                                x="4"
                                y="2"
                                width="8"
                                height="12"
                                rx="2"
                                stroke="currentColor"
                                strokeWidth="1.2"
                              />
                              <circle
                                cx="8"
                                cy="12"
                                r="0.5"
                                stroke="currentColor"
                                strokeWidth="1.2"
                              />
                            </svg>
                          ),
                        },
                        {
                          label: "High-Speed UX",
                          icon: (
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 16 16"
                              fill="none"
                            >
                              <path
                                d="M9 2L3 9h5l-1 5 6-7H8l1-5z"
                                stroke="currentColor"
                                strokeWidth="1.2"
                                strokeLinejoin="round"
                              />
                            </svg>
                          ),
                        },
                      ].map((f) => (
                        <li key={f.label} className="flex items-center gap-3">
                          <span className="w-7 h-7 rounded-lg border border-zinc-200 bg-zinc-50 flex items-center justify-center text-zinc-500 flex-shrink-0">
                            {f.icon}
                          </span>
                          {f.label}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button className="self-start flex items-center gap-2 bg-zinc-900 text-white text-sm font-medium px-5 py-2.5 rounded-2xl hover:bg-zinc-700 transition-colors">
                    See How It Works
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M2 6h8M6 2l4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>

                {/* RIGHT SIDE (VIDEO) */}
                <div className="relative h-[260px] md:h-full hide-video-mobile">
                  <video
                    src={bento5}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />

                  {/* Optional overlay glow */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent pointer-events-none" />
                </div>
              </div>
            </div>

            <div className="md:col-span-3 group relative bg-white border border-zinc-200 rounded-3xl overflow-hidden">
              <div className="grid md:grid-cols-2 h-full mobile-bento-inner-2">
                {/* LEFT SIDE */}
                <div className="p-8 flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-zinc-900 mb-3">
                      Performance Marketing
                    </h3>
                    <p className="text-zinc-500 mb-6">
                      Ads that actually convert.
                    </p>

                    <ul className="space-y-3 text-sm text-zinc-700 font-medium">
                      {[
                        {
                          label: "Meta Ads & Google Ads",
                          icon: (
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 16 16"
                              fill="none"
                            >
                              <circle
                                cx="8"
                                cy="8"
                                r="6"
                                stroke="currentColor"
                                strokeWidth="1.2"
                              />
                              <circle
                                cx="8"
                                cy="8"
                                r="2"
                                stroke="currentColor"
                                strokeWidth="1.2"
                              />
                            </svg>
                          ),
                        },
                        {
                          label: "Conversion Tracking",
                          icon: (
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 16 16"
                              fill="none"
                            >
                              <path
                                d="M2 14h12M3 10l3-5 3 3 4-6"
                                stroke="currentColor"
                                strokeWidth="1.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          ),
                        },
                        {
                          label: "Retargeting Campaigns",
                          icon: (
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 16 16"
                              fill="none"
                            >
                              <path
                                d="M2.5 7.5A5.5 5.5 0 0 1 13 5M13 5V2M13 5H10"
                                stroke="currentColor"
                                strokeWidth="1.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <path
                                d="M13.5 8.5A5.5 5.5 0 0 1 3 11M3 11v3M3 11h3"
                                stroke="currentColor"
                                strokeWidth="1.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          ),
                        },
                        {
                          label: "ROI-Focused Scaling",
                          icon: (
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 16 16"
                              fill="none"
                            >
                              <rect
                                x="2"
                                y="8"
                                width="3"
                                height="6"
                                rx="0.5"
                                stroke="currentColor"
                                strokeWidth="1.2"
                              />
                              <rect
                                x="6.5"
                                y="5"
                                width="3"
                                height="9"
                                rx="0.5"
                                stroke="currentColor"
                                strokeWidth="1.2"
                              />
                              <rect
                                x="11"
                                y="2"
                                width="3"
                                height="12"
                                rx="0.5"
                                stroke="currentColor"
                                strokeWidth="1.2"
                              />
                            </svg>
                          ),
                        },
                      ].map((f) => (
                        <li key={f.label} className="flex items-center gap-3">
                          <span className="w-7 h-7 rounded-lg border border-zinc-200 bg-zinc-50 flex items-center justify-center text-zinc-500 flex-shrink-0">
                            {f.icon}
                          </span>
                          {f.label}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button className="self-start flex items-center gap-2 bg-zinc-900 text-white text-sm font-medium px-5 py-2.5 rounded-2xl hover:bg-zinc-700 transition-colors">
                    See How It Works
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M2 6h8M6 2l4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>

                {/* RIGHT SIDE (VIDEO) */}
                <div className="relative h-[260px] md:h-full hide-video-mobile">
                  <video
                    src={bento3}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />

                  {/* Optional overlay glow */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent pointer-events-none" />
                </div>
              </div>
            </div>

            <div className="md:col-span-2 group relative bg-white border border-zinc-200 rounded-3xl">
              <div className="p-6 h-full flex flex-col justify-between">
                <div className="flex gap-6 h-full">
                  {/* LEFT: Content */}
                  <div className="flex flex-col justify-between flex-1">
                    <div>
                      <h3 className="text-zinc-900 text-lg font-bold mb-1">
                        Branding & Creative
                      </h3>
                      <p className="text-zinc-700 text-sm mb-5 font-medium">
                        Attention, engineered.
                      </p>
                      <ul className="space-y-3 mb-6 font-semibold">
                        {[
                          {
                            label: "Ad Creatives",
                            icon: (
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 16 16"
                                fill="none"
                              >
                                <rect
                                  x="2"
                                  y="3"
                                  width="12"
                                  height="10"
                                  rx="1"
                                  stroke="currentColor"
                                  strokeWidth="1.2"
                                />
                                <path
                                  d="M6 6l4 2-4 2V6z"
                                  stroke="currentColor"
                                  strokeWidth="1.2"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            ),
                          },
                          {
                            label: "Social Media Design",
                            icon: (
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 16 16"
                                fill="none"
                              >
                                <path
                                  d="M11 3C9.5 3 8 4.2 8 5.5 8 4.2 6.5 3 5 3 2.5 3 1 5 1 7.5 1 10.5 8 15 8 15s7-4.5 7-7.5C15 5 13.5 3 11 3z"
                                  stroke="currentColor"
                                  strokeWidth="1.2"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            ),
                          },
                          {
                            label: "Brand Identity",
                            icon: (
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 16 16"
                                fill="none"
                              >
                                <polygon
                                  points="8,2 14,5 14,11 8,14 2,11 2,5"
                                  stroke="currentColor"
                                  strokeWidth="1.2"
                                  strokeLinejoin="round"
                                />
                                <circle
                                  cx="8"
                                  cy="8"
                                  r="2"
                                  stroke="currentColor"
                                  strokeWidth="1.2"
                                />
                              </svg>
                            ),
                          },
                          {
                            label: "Scroll-Stopping Visuals",
                            icon: (
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 16 16"
                                fill="none"
                              >
                                <path
                                  d="M1 8c0 0 3-5 7-5s7 5 7 5-3 5-7 5-7-5-7-5z"
                                  stroke="currentColor"
                                  strokeWidth="1.2"
                                  strokeLinejoin="round"
                                />
                                <circle
                                  cx="8"
                                  cy="8"
                                  r="2.5"
                                  stroke="currentColor"
                                  strokeWidth="1.2"
                                />
                              </svg>
                            ),
                          },
                        ].map((f) => (
                          <li
                            key={f.label}
                            className="flex items-center gap-3 text-sm text-zinc-700"
                          >
                            <span className="w-7 h-7 rounded-lg border border-zinc-200 bg-zinc-50 flex items-center justify-center text-zinc-500 flex-shrink-0">
                              {f.icon}
                            </span>
                            {f.label}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button className="self-start flex items-center gap-2 bg-zinc-900 text-white text-sm font-medium px-5 py-2.5 rounded-2xl hover:bg-zinc-700 transition-colors">
                      See How It Works
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                      >
                        <path
                          d="M2 6h8M6 2l4 4-4 4"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                  <div className="flex flex-row gap-4 w-40 md:w-52 flex-shrink-0 hidden md:flex">
                    {/* AI Hub */}

                    {/* Video */}
                    <div className="rounded-2xl overflow-hidden  flex-1 min-h-[100px]">
                      <video
                        className="w-full h-full object-cover"
                        src={bento1}
                        autoPlay
                        muted
                        loop
                        playsInline
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .mobile-bento-inner {
              flex-direction: column !important;
            }
            .mobile-bento-inner-2 {
              display: flex !important;
              flex-direction: column !important;
            }
            /* Hide all video sections on mobile natively (already hidden md:flex handles the others) */
            .hide-video-mobile {
              display: none !important;
            }
            /* Adjust paddings for mobile */
            .p-8 {
              padding: 24px !important;
            }
            .grid-cols-1 > div {
              margin-bottom: 0;
            }
          }
        `}</style>
      </section>
    </div>
  );
};

export default CapabilitiesSection;
