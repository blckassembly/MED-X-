import { useState } from 'react';
import { POWER_SPECIFICATIONS } from '../data/medxData';

export default function DesignSection() {
  const [powerImgError, setPowerImgError] = useState(false);

  return (
    <section
      id="design"
      aria-labelledby="industrial-design-heading"
      className="w-full bg-[#F6F4F1] py-20 sm:py-24 lg:py-32 xl:py-[136px] border-b border-[#DEDCD8]"
    >
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-12 xl:px-[72px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-14 lg:mb-20">
          <div className="lg:col-span-7">
            <p className="technical-caption text-[#5C6066] mb-5">
              06 / INDUSTRIAL DESIGN &amp; POWER
            </p>
            <h2
              id="industrial-design-heading"
              className="editorial-headline font-extrabold text-[#0C0C0C] text-[clamp(2.5rem,5.2vw,5rem)] leading-[0.95] tracking-[-0.04em]"
            >
              Continuous power across every mission.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[18px] leading-[1.55] text-[#3B3E42] max-w-[44ch]">
              CNC-machined aluminum housings, sealed military-grade circular connectors, and isolated analog power rails unify surgical cleanliness with all-domain field resilience.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Seamless Studio-Gray Hardware Photograph */}
          <div className="lg:col-span-7 bg-[#DCDFE4] flex items-center justify-center p-6 sm:p-10 lg:p-14 min-h-[340px]">
            {!powerImgError ? (
              <img
                src="/assets/medx/medx-power.jpg"
                alt="MED-X rugged aluminum 12-inch tablet beside the 9-36V MIL-STD-1275E docking station with dual hot-swap LiFePO4 battery packs"
                referrerPolicy="no-referrer"
                onError={() => setPowerImgError(true)}
                className="w-full h-auto max-h-[480px] object-contain mix-blend-multiply select-none"
              />
            ) : (
              <span className="technical-caption text-[#4E5157]">
                MED-X All-Domain Power Architecture
              </span>
            )}
          </div>

          {/* Engineering Specifications Column */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#FFFFFF] border border-[#DEDCD8] p-6 sm:p-8 lg:p-10">
            <div className="divide-y divide-[#DEDCD8]">
              {POWER_SPECIFICATIONS.map((spec) => (
                <div key={spec.index} className="py-6 first:pt-0 last:pb-0">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-[20px] font-bold tracking-[-0.02em] text-[#0C0C0C]">
                      {spec.title}
                    </h3>
                    <span className="font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[#FF5500] tabular-figure whitespace-nowrap shrink-0">
                      {spec.metric}
                    </span>
                  </div>
                  <p className="mt-2.5 text-[16px] leading-[1.55] text-[#4A4D52]">
                    {spec.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#DEDCD8] grid grid-cols-2 gap-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6E7278]">
                  Chassis Material
                </p>
                <p className="mt-1 text-[15px] font-semibold text-[#0C0C0C]">
                  Bead-blasted CNC aluminum
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6E7278]">
                  Probe Coupling
                </p>
                <p className="mt-1 text-[15px] font-semibold text-[#0C0C0C]">
                  Flush inductive &amp; magnetic
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
