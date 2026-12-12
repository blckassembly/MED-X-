import { useEffect, useState } from 'react';
import { X, ArrowRight } from 'lucide-react';
import type { HardwareModel } from '../data/medxData';

interface HardwareDetailDrawerProps {
  model: HardwareModel | null;
  onClose: () => void;
  onRequestDossier: (modelName: string) => void;
}

export default function HardwareDetailDrawer({
  model,
  onClose,
  onRequestDossier,
}: HardwareDetailDrawerProps) {
  const [imgErr, setImgErr] = useState(false);

  useEffect(() => {
    setImgErr(false);
  }, [model?.id]);

  useEffect(() => {
    if (!model) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [model, onClose]);

  if (!model) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0C0C0C]/55"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-model-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative h-full w-full max-w-2xl bg-[#FFFFFF] border-l border-[#DEDCD8] overflow-y-auto flex flex-col justify-between">
        <div>
          {/* Top Bar */}
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-[#FFFFFF] border-b border-[#DEDCD8] px-6 sm:px-8 h-16">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5C6066] tabular-figure">
              {model.code} / HARDWARE SPECIFICATION
            </span>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 w-10 items-center justify-center text-[#0C0C0C] hover:text-[#FF5500] cursor-pointer transition-colors duration-150"
              aria-label="Close hardware specification sheet"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Studio Hardware Photograph */}
          <div className="bg-[#DCDFE4] px-8 py-10 sm:py-12 flex items-center justify-center border-b border-[#DEDCD8]">
            {!imgErr ? (
              <img
                src={model.image}
                alt={`${model.name} studio photograph`}
                referrerPolicy="no-referrer"
                onError={() => setImgErr(true)}
                className="max-h-[300px] w-auto object-contain mix-blend-multiply select-none"
              />
            ) : (
              <div className="h-[240px] w-full flex items-center justify-center">
                <span className="technical-caption text-[#4E5157]">{model.name}</span>
              </div>
            )}
          </div>

          {/* Model Overview & Specs */}
          <div className="px-6 sm:px-8 py-8 sm:py-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#FF5500]">
              {model.category}
            </p>
            <h2
              id="drawer-model-title"
              className="mt-2 text-[40px] sm:text-[48px] font-extrabold tracking-[-0.035em] leading-[1] text-[#0C0C0C]"
            >
              {model.name}
            </h2>
            <p className="mt-4 text-[17px] leading-[1.55] text-[#2B2D30]">
              {model.summary}
            </p>
            <p className="mt-3 text-[15px] leading-[1.6] text-[#5C6066]">
              {model.architectureNote}
            </p>

            {/* Technical Spec Table */}
            <div className="mt-8 border-t border-[#DEDCD8]">
              <p className="py-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[#6E7278]">
                System Specifications
              </p>
              <dl className="divide-y divide-[#DEDCD8] border-t border-b border-[#DEDCD8]">
                {model.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 sm:grid-cols-[170px_1fr] gap-1 sm:gap-4 py-3.5"
                  >
                    <dt className="font-mono text-[11px] uppercase tracking-[0.09em] text-[#5C6066]">
                      {spec.label}
                    </dt>
                    <dd className="text-[15px] font-medium text-[#0C0C0C] tabular-figure">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Deployment Environments */}
            <div className="mt-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6E7278]">
                Target Environments
              </p>
              <p className="mt-2 text-[15px] text-[#0C0C0C]">
                {model.environments.join(' · ')}
              </p>
            </div>
          </div>
        </div>

        {/* Sticky Action Bar */}
        <div className="sticky bottom-0 bg-[#F6F4F1] border-t border-[#DEDCD8] px-6 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.09em] text-[#5C6066]">
            Hardware under development
          </span>
          <button
            type="button"
            onClick={() => onRequestDossier(model.name)}
            className="inline-flex min-h-[46px] items-center gap-2.5 bg-[#FF5500] px-6 py-3 font-mono text-[12px] font-medium uppercase tracking-[0.09em] text-[#FFFFFF] whitespace-nowrap cursor-pointer transition-colors duration-150 hover:bg-[#E04A00]"
          >
            <span>Request {model.name} Brief</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
