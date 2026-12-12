import { useState } from 'react';
import { ArrowDownRight } from 'lucide-react';

export default function HeroSection() {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <section
      id="top"
      aria-label="MED-X Platform Overview"
      className="w-full border-b border-[#DEDCD8] bg-[#F6F4F1]"
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 lg:grid-cols-[45%_55%] lg:min-h-[calc(100vh-4rem)] lg:max-h-[980px] items-stretch">
        {/* LEFT PANEL — WARM EDITORIAL WHITE (45%) */}
        <div className="bg-[#F6F4F1] flex flex-col justify-between px-6 py-14 sm:px-10 sm:py-16 lg:px-12 lg:py-16 xl:px-[72px] xl:py-20">
          <div>
            <p className="technical-caption text-[#4E5157]">
              MED-X™ / MULTIMODAL MEDICAL HARDWARE
            </p>
          </div>

          <div className="my-12 lg:my-16">
            <h1 className="editorial-headline font-extrabold text-[#0C0C0C] text-[clamp(3.75rem,7.1vw,7.5rem)] leading-[0.91] tracking-[-0.045em]">
              See tissue
              <br />
              differently.
            </h1>

            <p className="mt-8 max-w-[38ch] text-[18px] sm:text-[20px] font-normal leading-[1.45] tracking-[-0.015em] text-[#2B2D30]">
              One modular hardware platform. Multiple sensing perspectives.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#hardware"
                className="group inline-flex min-h-[50px] items-center gap-3 bg-[#0C0C0C] px-7 py-3.5 font-mono text-[12px] font-medium uppercase tracking-[0.1em] text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:bg-[#FF5500]"
              >
                <span>Explore the Hardware</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>

          <div className="border-t border-[#DEDCD8] pt-5 flex flex-wrap items-center justify-between gap-4">
            <span className="technical-caption text-[#5C6066]">
              ULTRASOUND · DOPPLER · PHOTOACOUSTIC · NANO-SPECTROMETER
            </span>
          </div>
        </div>

        {/* RIGHT PANEL — MONUMENTAL PRODUCT PHOTOGRAPHY (55%) */}
        <div className="relative bg-[#DDE0E5] min-h-[420px] sm:min-h-[540px] lg:min-h-full flex items-center justify-center overflow-hidden border-t lg:border-t-0 lg:border-l border-[#D4D7DC]">
          {!heroImgError ? (
            <img
              src="/assets/medx/medx-12-hero.jpg"
              alt="MED-X 12 precision-machined multimodal medical imaging tablet, docking station, and modular handheld probe in a light-gray studio environment"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgError(true)}
              className="h-full w-full object-contain object-center p-6 sm:p-10 lg:p-12 xl:p-14 mix-blend-multiply select-none"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-12 text-center">
              <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-[#4E5157]">
                MED-X 12 — Modular Core &amp; Docking Architecture
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
