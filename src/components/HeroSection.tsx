import { useState } from 'react';
import { ArrowDownRight } from 'lucide-react';

export default function HeroSection() {
  const [imgSrc, setImgSrc] = useState('/assets/medx/medx-12-hero.jpg');
  const [heroImgError, setHeroImgError] = useState(false);

  const handleHeroImgError = () => {
    if (imgSrc !== '/assets/aistudio/7_d860f409.jpeg') {
      setImgSrc('/assets/aistudio/7_d860f409.jpeg');
    } else {
      setHeroImgError(true);
    }
  };

  return (
    <section
      id="top"
      aria-label="MED-X Platform Overview"
      className="w-full border-b border-[#DEDCD8] bg-[#F6F4F1]"
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 lg:grid-cols-[45%_55%] lg:min-h-[calc(100vh-4rem)] lg:max-h-[960px] items-stretch">
        {/* LEFT PANEL — WARM EDITORIAL WHITE (45%) */}
        <div className="bg-[#F6F4F1] flex flex-col justify-between px-6 py-12 sm:px-10 sm:py-16 lg:px-10 lg:py-14 xl:px-14 xl:py-16 2xl:px-[72px] 2xl:py-20 min-w-0">
          <div>
            <p className="technical-caption text-[#4E5157]">
              MED-X™ / MULTIMODAL MEDICAL HARDWARE
            </p>
          </div>

          <div className="my-10 lg:my-12 xl:my-16">
            <h1 className="editorial-headline font-extrabold text-[#0C0C0C] text-[clamp(3.25rem,5.7vw,7rem)] leading-[0.92] tracking-[-0.045em]">
              See tissue
              <br />
              differently.
            </h1>

            <p className="mt-7 max-w-[36ch] text-[18px] sm:text-[19px] xl:text-[20px] font-normal leading-[1.45] tracking-[-0.015em] text-[#2B2D30]">
              One modular hardware platform. Multiple sensing perspectives.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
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
        <div className="relative bg-[#DDE0E5] min-h-[380px] sm:min-h-[520px] lg:min-h-full flex items-center justify-center overflow-hidden border-t lg:border-t-0 lg:border-l border-[#D4D7DC]">
          {!heroImgError ? (
            <img
              src={imgSrc}
              alt="MED-X 12 precision-machined multimodal medical imaging tablet, docking station, and modular handheld probe in a light-gray studio environment"
              referrerPolicy="no-referrer"
              onError={handleHeroImgError}
              className="h-full w-full max-h-[820px] object-contain object-center p-4 sm:p-8 lg:p-8 xl:p-10 mix-blend-multiply select-none"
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
