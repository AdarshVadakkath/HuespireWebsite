import logo from "../../public/logo.png";

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

const SERVICE_SITELINKS = [
  { label: "Paid Advertising", id: "service-paid-advertising" },
  { label: "Automation & CRM", id: "service-automation-crm" },
  { label: "Creative Making", id: "service-creative-making" },
  { label: "Graphic Design", id: "service-graphic-design" },
  { label: "Web Development", id: "service-web-development" },
] as const;

const Footer: React.FC = () => {
  return (
    <footer
      className="bg-black text-white relative pt-16 pb-36 md:pb-56 overflow-x-hidden"
      style={{ fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif" }}
    >
      {/* Top border */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.08) 30%, rgba(255,255,255,0.08) 70%, transparent)",
        }}
      />

      {/* Main content */}
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 flex gap-10 md:gap-16 flex-wrap relative z-10">
        {/* Brand */}
        <div className="flex-none w-full md:w-[280px]">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-20 h-20 flex items-center justify-center flex-shrink-0">
              <img src={logo} alt="logo" />
            </div>
            <span className="text-[1.1rem] font-bold tracking-tight text-white">
              HUESPIRE
            </span>
          </div>
          <p className="text-white/40 text-sm leading-relaxed m-0">
            Growth systems that drive real results for startups and scaling
            businesses.
          </p>
          <p className="text-white/25 text-xs leading-relaxed mt-3 m-0">
            © {new Date().getFullYear()} Huespire. All rights reserved.
          </p>
        </div>

        {/* Links */}
        <div className="flex-1 flex gap-8 md:gap-12 flex-wrap justify-start md:justify-end">
          {/* Navigate */}
          <div className="min-w-[140px]">
            <h4 className="text-white text-[0.95rem] font-semibold mb-5 tracking-wide">
              Navigate
            </h4>
            <ul className="list-none p-0 m-0 flex flex-col gap-3">
              {[
                { label: "Home", id: "home" },
                { label: "Services", id: "services" },
                { label: "About Us", id: "about" },
                { label: "Contact", id: "contact" },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.id);
                    }}
                    className="text-sm tracking-wide text-white/60 hover:text-white transition-colors duration-200"
                    style={{ textDecoration: "none" }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="min-w-[200px]">
            <h4 className="text-white text-[0.95rem] font-semibold mb-5 tracking-wide">
              Services
            </h4>
            <ul className="list-none p-0 m-0 flex flex-col gap-3">
              {SERVICE_SITELINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={`#${item.id}`}
                    className="text-sm tracking-wide text-white/60 hover:text-white transition-colors duration-200"
                    style={{ textDecoration: "none" }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div className="min-w-[140px]">
            <h4 className="text-white text-[0.95rem] font-semibold mb-5 tracking-wide">
              Socials
            </h4>
            <ul className="list-none p-0 m-0 flex flex-col gap-3">
              {[
                { label: "Instagram", href: "https://instagram.com/huespire" },
                {
                  label: "LinkedIn",
                  href: "https://linkedin.com/company/huespire",
                },
                { label: "Facebook", href: "https://facebook.com/huespire" },
                { label: "Twitter / X", href: "https://x.com/huespire" },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm tracking-wide text-white/60 hover:text-white transition-colors duration-200"
                    style={{ textDecoration: "none" }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="min-w-[140px]">
            <h4 className="text-white text-[0.95rem] font-semibold mb-5 tracking-wide">
              Legal
            </h4>
            <ul className="list-none p-0 m-0 flex flex-col gap-3">
              {[
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm tracking-wide text-white/60 hover:text-white transition-colors duration-200"
                    style={{ textDecoration: "none" }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Wordmark */}
      <style>{`
        @media (max-width: 768px) {
          .footer-wordmark {
            font-size: clamp(44px, 13vw, 90px) !important;
            letter-spacing: 0.04em !important;
          }
        }
      `}</style>
      <div
        className="absolute inset-x-0 flex justify-center pointer-events-none overflow-hidden"
        style={{ bottom: "2rem" }}
      >
        <span
          className="footer-wordmark font-extrabold whitespace-nowrap select-none leading-none text-white"
          style={{
            fontSize: "clamp(90px, 15vw, 200px)",
            letterSpacing: "0.2em",
          }}
        >
          HUESPIRE
        </span>
      </div>
    </footer>
  );
};

export default Footer;
