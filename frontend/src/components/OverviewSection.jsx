import HeroCarousel from "./HeroCarousel";
import ProcessSection from "./ProcessSection";

export default function OverviewSection() {
  return (
    <section className="min-h-screen bg-[#F7F3EE]">
        <section id="Header" className=" flex w-full px-6 md:px-20 py-6 items-center justify-between">
            <h1 className="font-inter text-3xl text-[#3D3027] font-extrabold"> LEADFLOW </h1>

            <button
            type="button"
            aria-label="Open navbar"
            className="flex h-12 w-14 cursor-pointer flex-col items-center justify-center gap-[3px] rounded-[14px] border border-[#664930] bg-[#242421] transition hover:bg-[#302e29]"
            >
            <span className="block h-[2.5px] w-4 bg-[#F5F3ED]" />
            <span className="block h-[2.5px] w-4 bg-[#F5F3ED]" />
            <span className="block h-[2.5px] w-4 bg-[#F5F3ED]" />
            </button>
        </section>

        <section >
          <p className="font-inter mt-30 font-medium text-sm text-center tracking-widest text-[#997E67]"> INTELLIGENT WORKFLOWS FOR MODERN BUSINESSES </p>
          <h1 className="font-dm-serif text-5xl text-center mt-8 font-normal leading-[1.05] tracking-tight text-[#352A24] sm:text-7xl lg:text-[92px] xl:text-[100px]">
          Turn manual work into{" "}
          <br className="hidden xl:block" />
          <span className="italic text-[#997E67]">intelligent</span> workflows
        </h1>
          <div className="mt-10 flex justify-center">
          <a
            href="#dashboard"
            className="inline-flex items-center mt-5 gap-2 transition-opacity hover:opacity-70"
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
                      {/* Hero Text Block */}
          <div className="flex flex-col items-center px-6 pt-14 pb-6 text-center">
            {/* Eyebrow, h1, and Explore Our Services → link */}
          </div>

          {/* Curved Image Carousel */}
          <HeroCarousel />
          <ProcessSection />  
        
        </section>
    </section>
  );
}