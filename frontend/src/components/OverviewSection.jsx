import Navbar from "./Navbar";
import HeroCarousel from "./HeroCarousel";
import ProcessSection from "./ProcessSection";

export default function OverviewSection() {
  return (
    <div id="home" className="min-h-screen bg-[#F7F3EE]">
      {/* Sticky Navbar + Full-Screen Menu */}
      <Navbar />

      {/* Hero Section */}
      <section className="px-6 pt-24 pb-6 text-center">
        <p className="font-inter text-sm font-medium tracking-widest text-[#997E67]">
          INTELLIGENT WORKFLOWS FOR MODERN BUSINESSES
        </p>

        <h1 className="mt-8 font-dm-serif text-5xl font-normal leading-[1.05] tracking-tight text-[#352A24] sm:text-7xl lg:text-[92px] xl:text-[100px]">
          Turn manual work into{" "}
          <br className="hidden xl:block" />
          <span className="italic text-[#997E67]">intelligent</span> workflows
        </h1>

        <div className="mt-10 flex justify-center">
          <a
            href="#dashboard"
            className="mt-5 inline-flex items-center gap-2 transition-opacity hover:opacity-70"
            style={{
              fontFamily: '"Roboto Mono", monospace',
              fontWeight: 600,
              fontSize: "18px",
              lineHeight: "24px",
              letterSpacing: "normal",
              color: "#000000",
            }}
          >
            Explore Our Services →
          </a>
        </div>
      </section>

      {/* Curved Image Carousel & Process Flow */}
      <HeroCarousel />
      <ProcessSection />
    </div>
  );
}