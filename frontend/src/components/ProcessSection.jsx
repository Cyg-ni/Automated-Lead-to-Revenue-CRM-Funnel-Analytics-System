import { useEffect, useRef, useState } from "react";

// Drop your actual logo files into frontend/public/logos/ and adjust width/height per logo.
// Set invert: true if your logo file is dark and needs to appear light on the charcoal strip.
const TECH_STACK = [
  { name: "n8n", src: "/logos/n8n.svg", width: 92, height: 30, invert: false },
  { name: "Airtable", src: "/logos/airtable.svg", width: 120, height: 30, invert: false },
  { name: "Cloudflare", src: "/logos/cloudflare.svg", width: 136, height: 30, invert: false },
  { name: "Supabase", src: "/logos/supabase.svg", width: 128, height: 30, invert: false },
  { name: "Looker Studio", src: "/logos/looker-studio.svg", width: 148, height: 30, invert: false },
  { name: "Power BI", src: "/logos/power-bi.svg", width: 112, height: 30, invert: false },
];

// TODO: Replace stock placeholder URLs with real screenshots in frontend/public/images/
const PIPELINE_STAGES = [
  {
    id: "form-intake",
    label: "Form intake",
    lead: "Clean records from the first touchpoint.",
    detail:
      "Web forms and Airtable bases validate required fields, strip malformed entries, and pass normalized lead payloads through Cloudflare straight into Supabase.",
    mainImage: "https://picsum.photos/id/1/1280/760",
    mainAlt: "Placeholder preview of Leadflow form intake and normalized CRM table",
    subFeatures: [
      {
        lead: "Zero dirty rows.",
        detail:
          "Required fields, domain checks, and source attribution are validated before any record touches your database.",
        image: "https://picsum.photos/id/180/800/520",
        alt: "Placeholder preview of form schema validation",
      },
      {
        lead: "Instant deduplication.",
        detail:
          "Incoming submissions match against existing company and contact keys so reps never work the same lead twice.",
        image: "https://picsum.photos/id/201/800/520",
        alt: "Placeholder preview of duplicate record matching",
      },
    ],
  },
  {
    id: "automate-workflows",
    label: "Automate workflows",
    lead: "Zero manual handoffs between tools.",
    detail:
      "n8n pipelines listen for new Supabase rows, enrich lead attributes, assign deal stages, and route qualified records without spreadsheet copy-pasting.",
    mainImage: "https://picsum.photos/id/60/1280/760",
    mainAlt: "Placeholder preview of automated n8n workflow canvas",
    subFeatures: [],
  },
  {
    id: "summarize-funnel",
    label: "Summarize funnel",
    lead: "Pipeline math ready before anyone asks.",
    detail:
      "Structured SQL views aggregate stage conversion, deal velocity, and channel attribution into Looker Studio, Power BI, and the live Leadflow dashboard.",
    mainImage: "https://picsum.photos/id/48/1280/760",
    mainAlt: "Placeholder preview of executive funnel summary dashboard",
    subFeatures: [
      {
        lead: "Live stage conversion.",
        detail:
          "Spot drop-offs between form intake, qualification, and closed revenue as records move through Supabase.",
        image: "https://picsum.photos/id/119/800/520",
        alt: "Placeholder preview of stage conversion breakdown",
      },
      {
        lead: "BI-ready reporting.",
        detail:
          "Clean database views sync directly into Looker Studio and Power BI so weekly pipeline reviews run on live numbers.",
        image: "https://picsum.photos/id/160/800/520",
        alt: "Placeholder preview of Looker Studio and Power BI reporting",
      },
    ],
  },
];

const FOOTER_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Dashboard", href: "#dashboard" },
  { label: "Automation", href: "#automation" },
  { label: "Documentation", href: "#tech-stack" },
  { label: "About", href: "#contact" },
];

function TechLogo({ name, src, width, height, invert }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      style={{ width: `${width}px`, height: `${height}px` }}
      className="flex shrink-0 items-center justify-center"
    >
      {!imgFailed && src ? (
        <img
          src={src}
          alt={name}
          width={width}
          height={height}
          onError={() => setImgFailed(true)}
          style={{ width: `${width}px`, height: `${height}px` }}
          className={`block object-contain ${invert ? "brightness-0 invert" : ""}`}
          draggable={false}
        />
      ) : (
        <span className="font-inter text-base font-semibold tracking-tight text-offwhite">
          {name}
        </span>
      )}
    </div>
  );
}

export default function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stageRefs = useRef([]);

  // Sync sticky left rail highlight with whichever stage is currently in view
  useEffect(() => {
    let rafId = null;

    const updateActiveStage = () => {
      rafId = null;
      const triggerY = window.innerHeight * 0.35;
      let currentIdx = 0;

      stageRefs.current.forEach((el, idx) => {
        if (!el) return;
        if (el.getBoundingClientRect().top <= triggerY) {
          currentIdx = idx;
        }
      });

      setActiveIndex(currentIdx);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateActiveStage);
      }
    };

    updateActiveStage();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToStage = (index) => {
    const el = stageRefs.current[index];
    if (!el) return;
    setActiveIndex(index);
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="bg-cream text-ink">
      {/* Dark Rounded-Top Tech Stack Strip */}
      <section
        id="tech-stack"
        aria-label="Core technology stack"
        className="mt-8 rounded-t-[32px] bg-charcoal px-6 pt-14 pb-24 text-offwhite md:rounded-t-[44px] md:px-12 md:pt-16 md:pb-28"
      >
        <div className="mx-auto max-w-6xl">
          <p className="text-center font-roboto-mono text-base font-semibold uppercase tracking-[0.18em] text-offwhite">
            Built With Our Core Stack
          </p>

          <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 md:gap-x-14">
            {TECH_STACK.map((tool) => (
              <li key={tool.name} className="flex items-center justify-center">
                <TechLogo {...tool} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Overlapping Cream Sheet Holding the Attio-Style Scroll Frame */}
      <div className="-mt-10 rounded-t-[32px] bg-cream md:-mt-12 md:rounded-t-[44px]">
        <section
          id="process"
          aria-labelledby="process-heading"
          className="mx-auto max-w-6xl px-4 pt-12 pb-20 md:px-8 md:pt-16 md:pb-28"
        >
          {/* Architectural Outer Hairline Frame */}
          <div className="border border-ink/15">
            {/* Full-Width Two-Tone Editorial Header */}
            <div className="border-b border-ink/15 px-6 py-12 md:px-14 md:py-16">
              <h2
                id="process-heading"
                className="max-w-4xl font-dm-serif text-3xl font-normal leading-[1.15] tracking-tight text-ink sm:text-5xl"
              >
                The revenue system that never drops a lead.{" "}
                <span className="text-umber">
                  Captures form intake around the clock. Routes records through
                  n8n automatically. Hands you live funnel math before you ask.
                </span>
              </h2>
            </div>

            {/* 2-Column Scroll Layout: Sticky Left Rail + Stacked Stage Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Sticky Left Navigation Column */}
              <aside className="border-b border-ink/15 lg:col-span-3 lg:border-r lg:border-b-0">
                <nav
                  aria-label="Pipeline stages"
                  className="flex flex-row overflow-x-auto lg:sticky lg:top-24 lg:flex-col lg:overflow-visible lg:py-14"
                >
                  {PIPELINE_STAGES.map((stage, index) => {
                    const isActive = index === activeIndex;

                    return (
                      <button
                        key={stage.id}
                        type="button"
                        aria-current={isActive ? "step" : undefined}
                        onClick={() => scrollToStage(index)}
                        className={`relative shrink-0 cursor-pointer px-6 py-4 text-left font-inter text-base transition-colors lg:w-full lg:px-8 lg:py-3 ${
                          isActive
                            ? "font-semibold text-ink"
                            : "font-normal text-umber hover:text-ink"
                        }`}
                      >
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute right-0 bottom-0 left-0 h-[2px] bg-ink lg:top-2 lg:right-auto lg:bottom-2 lg:left-0 lg:h-auto lg:w-[2.5px]"
                          />
                        )}
                        {stage.label}
                      </button>
                    );
                  })}
                </nav>
              </aside>

              {/* Right Column: Vertically Stacked Attio-Style Stage Blocks */}
              <div className="divide-y divide-ink/15 lg:col-span-9">
                {PIPELINE_STAGES.map((stage, index) => (
                  <article
                    key={stage.id}
                    id={stage.id}
                    ref={(el) => {
                      stageRefs.current[index] = el;
                    }}
                    className="scroll-mt-10"
                  >
                    {/* Stage Editorial Statement Cell */}
                    <div className="border-b border-ink/15 px-6 py-10 md:px-12 md:py-14">
                      <p className="max-w-2xl font-inter text-xl leading-relaxed md:text-2xl">
                        <span className="font-semibold text-ink">
                          {stage.lead}{" "}
                        </span>
                        <span className="font-normal text-umber">
                          {stage.detail}
                        </span>
                      </p>
                    </div>

                    {/* Primary Stage Showcase Cell */}
                    <div className="bg-ink/[0.03] p-6 md:p-10">
                      <div className="overflow-hidden rounded-[14px] border border-ink/15 bg-cream">
                        <img
                          src={stage.mainImage}
                          alt={stage.mainAlt}
                          className="aspect-[16/10] w-full object-cover"
                        />
                      </div>
                    </div>

                    {/* Optional 2-Column Sub-Feature Row (Mirrors Attio's Split Cells) */}
                    {stage.subFeatures.length > 0 && (
                      <div className="grid grid-cols-1 divide-y divide-ink/15 border-t border-ink/15 md:grid-cols-2 md:divide-x md:divide-y-0">
                        {stage.subFeatures.map((sub) => (
                          <div
                            key={sub.lead}
                            className="flex flex-col justify-between p-6 md:p-10"
                          >
                            <p className="font-inter text-base leading-relaxed">
                              <span className="font-semibold text-ink">
                                {sub.lead}{" "}
                              </span>
                              <span className="font-normal text-umber">
                                {sub.detail}
                              </span>
                            </p>

                            <div className="mt-8 overflow-hidden rounded-[12px] border border-ink/15 bg-ink/[0.03]">
                              <img
                                src={sub.image}
                                alt={sub.alt}
                                className="aspect-[16/10] w-full object-cover"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* TODO: Bind live Supabase pipeline count or conversion metrics below once connected */}
        </section>
      </div>

      {/* Full-Width Flat CTA Band */}
      <section
        aria-labelledby="cta-heading"
        className="border-y border-umber bg-charcoal text-offwhite"
      >
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-6 py-16 md:flex-row md:items-center md:px-12 md:py-20">
          <h2
            id="cta-heading"
            className="max-w-xl font-dm-serif text-3xl font-normal leading-[1.12] text-offwhite sm:text-5xl"
          >
            Inspect the live Leadflow pipeline.
          </h2>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#dashboard"
              className="inline-flex items-center gap-2 rounded-[14px] bg-cream px-6 py-3.5 font-roboto-mono text-base font-semibold text-charcoal transition-opacity hover:opacity-90"
            >
              Open Dashboard →
            </a>

            <a
              href="#automation"
              className="inline-flex items-center rounded-[14px] border border-offwhite/40 px-6 py-3.5 font-roboto-mono text-base font-medium text-offwhite transition-colors hover:border-offwhite"
            >
              View n8n Flow
            </a>
          </div>
        </div>
      </section>

      {/* Minimal Editorial Footer */}
      <footer className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-6 py-12 sm:flex-row sm:items-center md:px-12">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <a
            href="#home"
            className="font-inter text-base font-bold tracking-widest text-ink"
          >
            LEADFLOW
          </a>
          <p className="font-inter text-base text-umber">© 2026 Leadflow</p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2"
        >
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-roboto-mono text-base font-medium text-ink transition-colors hover:text-umber"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </footer>
    </div>
  );
}