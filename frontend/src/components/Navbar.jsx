import { useEffect, useState } from "react";

const PRIMARY_LINKS = [
  { num: "(01)", label: "HOME", href: "#home" },
  { num: "(02)", label: "DASHBOARD", href: "#dashboard" },
  { num: "(03)", label: "AUTOMATION", href: "#automation" },
  { num: "(04)", label: "DOCUMENTATION", href: "#tech-stack" },
  { num: "(05)", label: "ABOUT", href: "#contact" },
];

const SERVICE_LINKS = [
  { label: "Lead Management", href: "#form-intake" },
  { label: "Data Analytics", href: "#dashboard" },
  { label: "CRM Data Hygiene", href: "#form-intake" },
  { label: "Workflow Automation", href: "#automate-workflows" },
];

// TODO: Replace with external links (GitHub, Case Study, Email) if preferred
const PIPELINE_LINKS = [
  { label: "Form Intake", href: "#form-intake" },
  { label: "Automate Workflows", href: "#automate-workflows" },
  { label: "Summarize Funnel", href: "#summarize-funnel" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Fade in the bottom hairline rule only after scrolling past the top
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll and allow closing with Escape while menu is open
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      {/* Sticky Top Bar */}
      <header className="sticky top-0 z-[100] w-full bg-cream text-ink">
        <div className="flex w-full items-center justify-between px-6 py-5 md:px-12">
          <a
            href="#home"
            onClick={closeMenu}
            className="font-inter text-2xl font-bold tracking-tight text-ink sm:text-3xl"
          >
            LEADFLOW
          </a>

          <button
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="fullscreen-menu"
            onClick={() => setIsOpen((prev) => !prev)}
            className="flex h-12 w-14 cursor-pointer flex-col items-center justify-center gap-[3px] rounded-[14px] border border-umber bg-charcoal transition-opacity hover:opacity-90"
          >
            <span
              className={`block h-[2.5px] w-4 bg-offwhite transition-transform duration-300 ${
                isOpen ? "translate-y-[5.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[2.5px] w-4 bg-offwhite transition-opacity duration-200 ${
                isOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`block h-[2.5px] w-4 bg-offwhite transition-transform duration-300 ${
                isOpen ? "-translate-y-[5.5px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>

        {/* Soft Edge-Fading 1px Hairline Divider (Visible Only While Scrolled & Closed) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none h-px w-full bg-gradient-to-r from-transparent via-line to-transparent transition-opacity duration-300 ${
            isScrolled && !isOpen ? "opacity-100" : "opacity-0"
          }`}
        />
      </header>

      {/* Full-Screen Editorial Menu Overlay */}
      <div
        id="fullscreen-menu"
        aria-hidden={!isOpen}
        className={`fixed inset-0 z-[90] overflow-y-auto bg-cream pt-28 pb-16 text-ink transition-opacity duration-300 ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div className="mx-auto grid min-h-[calc(100vh-11rem)] max-w-6xl grid-cols-1 items-center gap-16 px-6 md:px-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Numbered Primary Navigation */}
          <nav aria-label="Primary navigation" className="lg:col-span-7">
            <ul className="flex flex-col gap-5 sm:gap-7">
              {PRIMARY_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    tabIndex={isOpen ? 0 : -1}
                    onClick={closeMenu}
                    className="group inline-flex items-center gap-4 sm:gap-6"
                  >
                    <span className="font-roboto-mono text-base font-medium text-umber transition-colors group-hover:text-ink">
                      {item.num}
                    </span>
                    <span className="font-inter text-4xl font-bold tracking-tight text-ink transition-all duration-200 group-hover:translate-x-2 group-hover:text-umber sm:text-5xl lg:text-6xl">
                      {item.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right Column: Services & Pipeline Quick Links */}
          <div className="flex flex-col gap-12 lg:col-span-5 lg:max-w-md">
            <div>
              <p className="font-roboto-mono text-base font-semibold uppercase tracking-[0.14em] text-umber">
                Our Services
              </p>
              <ul className="mt-4">
                {SERVICE_LINKS.map((item) => (
                  <li key={item.label} className="border-b border-line">
                    <a
                      href={item.href}
                      tabIndex={isOpen ? 0 : -1}
                      onClick={closeMenu}
                      className="group flex items-center justify-between py-3.5 font-inter text-lg font-medium text-ink transition-colors hover:text-umber"
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className="font-roboto-mono text-base text-umber transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                      >
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-roboto-mono text-base font-semibold uppercase tracking-[0.14em] text-umber">
                Pipeline Stages
              </p>
              <ul className="mt-4">
                {PIPELINE_LINKS.map((item) => (
                  <li key={item.label} className="border-b border-line">
                    <a
                      href={item.href}
                      tabIndex={isOpen ? 0 : -1}
                      onClick={closeMenu}
                      className="group flex items-center justify-between py-3.5 font-inter text-lg font-medium text-ink transition-colors hover:text-umber"
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className="font-roboto-mono text-base text-umber transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                      >
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}