import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { HARDWARE_MODELS, type HardwareModel } from '../data/medxData';

interface ProductFamilySectionProps {
  onSelectModel: (model: HardwareModel) => void;
}

export default function ProductFamilySection({ onSelectModel }: ProductFamilySectionProps) {
  const [scaleMode, setScaleMode] = useState<'proportional' | 'detail'>('proportional');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="hardware"
      aria-labelledby="product-family-heading"
      className="w-full bg-[#F6F4F1] py-20 sm:py-24 lg:py-32 xl:py-[136px] border-b border-[#DEDCD8]"
    >
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-12 xl:px-[72px]">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-14 lg:mb-20">
          <div className="lg:col-span-8">
            <p className="technical-caption text-[#5C6066] mb-5">
              01 / PRODUCT FAMILY
            </p>
            <h2
              id="product-family-heading"
              className="editorial-headline font-extrabold text-[#0C0C0C] text-[clamp(2.75rem,5.4vw,5.25rem)] leading-[0.94] tracking-[-0.04em]"
            >
              One platform.
              <br />
              Scaled to the room.
            </h2>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-between gap-6">
            <p className="text-[17px] leading-[1.5] text-[#3B3E42] max-w-[38ch] lg:text-right">
              Four physical enclosures sharing one multimodal probe ecosystem, deterministic edge compute core, and anodized aluminum industrial language.
            </p>

            {/* Interactive Scale Mode Toggle */}
            <div
              role="group"
              aria-label="Product display scale mode"
              className="inline-flex border border-[#C2C6CC] bg-[#FFFFFF] p-0.5"
            >
              <button
                type="button"
                onClick={() => setScaleMode('proportional')}
                className={`px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.09em] whitespace-nowrap cursor-pointer transition-colors duration-150 ${
                  scaleMode === 'proportional'
                    ? 'bg-[#0C0C0C] text-[#FFFFFF]'
                    : 'text-[#4E5157] hover:text-[#0C0C0C]'
                }`}
              >
                Relative Scale
              </button>
              <button
                type="button"
                onClick={() => setScaleMode('detail')}
                className={`px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.09em] whitespace-nowrap cursor-pointer transition-colors duration-150 ${
                  scaleMode === 'detail'
                    ? 'bg-[#0C0C0C] text-[#FFFFFF]'
                    : 'text-[#4E5157] hover:text-[#0C0C0C]'
                }`}
              >
                Uniform Fill
              </button>
            </div>
          </div>
        </div>

        {/* 4 -> 2 -> 1 Responsive Studio Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5">
          {HARDWARE_MODELS.map((model) => {
            const proportionalWidth = Math.min(96, model.relativeWidthPercent + 6);
            const widthPercent =
              scaleMode === 'proportional' ? proportionalWidth : 92;
            const imgFailed = failedImages[model.id];

            return (
              <article
                key={model.id}
                className="group flex flex-col min-w-0"
              >
                <button
                  type="button"
                  onClick={() => onSelectModel(model)}
                  className="text-left flex flex-col w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF5500]"
                  aria-label={`Inspect ${model.name} specifications`}
                >
                  {/* Studio-Gray Photographic Frame */}
                  <div
                    className={`relative w-full aspect-[4/5] bg-[#DCDFE4] overflow-hidden flex flex-col px-4 sm:px-5 transition-colors duration-200 group-hover:bg-[#D3D7DD] ${
                      model.studioAlignment === 'floor'
                        ? 'justify-end pb-9 sm:pb-11'
                        : 'justify-center'
                    }`}
                  >
                    <div
                      className="mx-auto flex items-center justify-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      style={{ width: `${widthPercent}%` }}
                    >
                      {!imgFailed ? (
                        <img
                          src={model.image}
                          alt={`${model.name} — ${model.category} (${model.diagonal})`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [model.id]: true }))
                          }
                          className="w-full h-auto object-contain mix-blend-multiply select-none"
                        />
                      ) : (
                        <div className="aspect-[4/3] w-full border border-[#B0B5BC] flex items-center justify-center p-4">
                          <span className="technical-caption text-[#4E5157]">
                            {model.name}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Clean Technical Model Label Strip */}
                  <div className="pt-5 pb-2 border-b border-[#DEDCD8] transition-colors duration-150 group-hover:border-[#0C0C0C]">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-[24px] xl:text-[28px] 2xl:text-[32px] font-bold tracking-[-0.03em] leading-[1.05] text-[#0C0C0C] whitespace-nowrap">
                        {model.name}
                      </h3>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.09em] text-[#5C6066] group-hover:text-[#FF5500] transition-colors duration-150 whitespace-nowrap shrink-0">
                        <span>Specs</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    <p className="mt-1.5 text-[15px] xl:text-[16px] font-normal text-[#3B3E42]">
                      {model.category}
                    </p>

                    <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.09em] text-[#6E7278] tabular-figure">
                      {model.diagonal}
                    </p>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
