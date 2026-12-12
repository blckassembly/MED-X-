import { ArrowUpRight } from 'lucide-react';
import {
  APPLICATION_DOMAINS,
  HARDWARE_MODELS,
  type HardwareModel,
} from '../data/medxData';

interface ApplicationsSectionProps {
  onSelectModel: (model: HardwareModel) => void;
}

export default function ApplicationsSection({ onSelectModel }: ApplicationsSectionProps) {
  const getModelById = (id: string) => HARDWARE_MODELS.find((m) => m.id === id);

  return (
    <section
      id="applications"
      aria-labelledby="applications-heading"
      className="w-full bg-[#FFFFFF] py-20 sm:py-24 lg:py-32 xl:py-[136px] border-b border-[#DEDCD8]"
    >
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-12 xl:px-[72px]">
        <div className="max-w-4xl mb-14 lg:mb-20">
          <p className="technical-caption text-[#5C6066] mb-5">
            07 / OPERATIONAL FIT
          </p>
          <h2
            id="applications-heading"
            className="editorial-headline font-extrabold text-[#0C0C0C] text-[clamp(2.5rem,5.2vw,5rem)] leading-[0.95] tracking-[-0.04em]"
          >
            Built for how teams
            <br />
            actually operate.
          </h2>
        </div>

        {/* 2x2 Architectural Hairline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#DEDCD8] border-t border-b border-[#DEDCD8]">
          {APPLICATION_DOMAINS.map((domain, index) => (
            <div
              key={domain.index}
              className={`bg-[#FFFFFF] py-10 sm:py-12 flex flex-col justify-between ${
                index % 2 === 1 ? 'md:pl-10 lg:pl-14' : 'md:pr-10 lg:pr-14'
              }`}
            >
              <div>
                <p className="font-mono text-[12px] font-medium uppercase tracking-[0.1em] text-[#5C6066] tabular-figure">
                  {domain.index}. Deployment Profile
                </p>
                <h3 className="mt-3 text-[28px] sm:text-[34px] font-bold tracking-[-0.03em] leading-[1.08] text-[#0C0C0C]">
                  {domain.title}
                </h3>
                <p className="mt-4 text-[17px] leading-[1.55] text-[#3B3E42] max-w-[48ch]">
                  {domain.summary}
                </p>
                <p className="mt-4 font-mono text-[12px] leading-[1.6] text-[#6E7278]">
                  {domain.environments}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#ECEAE6] flex flex-wrap items-center gap-x-6 gap-y-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6E7278]">
                  Configured Hardware
                </span>
                <div className="flex flex-wrap items-center gap-4">
                  {domain.recommendedModelIds.map((modelId) => {
                    const model = getModelById(modelId);
                    if (!model) return null;
                    return (
                      <button
                        key={model.id}
                        type="button"
                        onClick={() => onSelectModel(model)}
                        className="inline-flex items-center gap-1 font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0C0C0C] hover:text-[#FF5500] cursor-pointer transition-colors duration-150 whitespace-nowrap"
                      >
                        <span>{model.name}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
