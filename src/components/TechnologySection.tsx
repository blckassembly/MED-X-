import { useState } from 'react';
import { BATTLECARD_ROWS, SENSING_MODALITIES } from '../data/medxData';

export default function TechnologySection() {
  const [activeModalityId, setActiveModalityId] = useState(SENSING_MODALITIES[0].id);
  const [siliconView, setSiliconView] = useState<'pcb' | 'core'>('pcb');
  const [probeImgErr, setProbeImgErr] = useState(false);
  const [siliconImgErr, setSiliconImgErr] = useState(false);

  const activeModality =
    SENSING_MODALITIES.find((m) => m.id === activeModalityId) ?? SENSING_MODALITIES[0];

  return (
    <div id="technology">
      {/* SPREAD A: MULTIMODAL PROBE ARCHITECTURE (WARM EDITORIAL WHITE) */}
      <section
        aria-labelledby="modality-heading"
        className="w-full bg-[#F6F4F1] py-20 sm:py-24 lg:py-32 xl:py-[136px] border-b border-[#DEDCD8]"
      >
        <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-12 xl:px-[72px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-12 lg:mb-16">
            <div className="lg:col-span-7">
              <p className="technical-caption text-[#5C6066] mb-5">
                03 / SENSING ARCHITECTURE
              </p>
              <h2
                id="modality-heading"
                className="editorial-headline font-extrabold text-[#0C0C0C] text-[clamp(2.5rem,5.2vw,5rem)] leading-[0.95] tracking-[-0.04em]"
              >
                Four modalities.
                <br />
                One tissue target.
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="text-[18px] leading-[1.55] text-[#3B3E42] max-w-[44ch]">
                Acoustics, vascular flow, nanosecond photoacoustics, and probe-scale Raman spectroscopy converge inside a single interchangeable magnetic transducer handle.
              </p>
            </div>
          </div>

          {/* Interactive Modality Selector Strip */}
          <div
            role="tablist"
            aria-label="MED-X sensing modalities"
            className="grid grid-cols-2 lg:grid-cols-4 border border-[#DEDCD8] bg-[#FFFFFF]"
          >
            {SENSING_MODALITIES.map((mod, idx) => {
              const isActive = mod.id === activeModality.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveModalityId(mod.id)}
                  className={`text-left px-5 py-5 sm:px-6 sm:py-6 cursor-pointer transition-colors duration-150 ${
                    idx > 0 ? 'border-t sm:border-t-0 border-l border-[#DEDCD8]' : ''
                  } ${idx === 2 ? 'border-l-0 lg:border-l border-t lg:border-t-0' : ''} ${
                    idx === 3 ? 'border-t lg:border-t-0' : ''
                  } ${
                    isActive
                      ? 'bg-[#0C0C0C] text-[#FFFFFF]'
                      : 'bg-[#FFFFFF] text-[#0C0C0C] hover:bg-[#F6F4F1]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[11px] uppercase tracking-[0.1em] tabular-figure ${
                        isActive ? 'text-[#FF5500]' : 'text-[#6E7278]'
                      }`}
                    >
                      {mod.index} / {mod.band}
                    </span>
                  </div>
                  <p className="mt-2.5 text-[20px] sm:text-[22px] font-bold tracking-[-0.025em]">
                    {mod.name}
                  </p>
                  <p
                    className={`mt-1 text-[13px] ${
                      isActive ? 'text-[#C2C6CC]' : 'text-[#5C6066]'
                    }`}
                  >
                    {mod.role}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Modality Detail Bar + Cutaway Studio Plate */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 border border-[#DEDCD8] bg-[#FFFFFF]">
            <div className="lg:col-span-8 bg-[#FFFFFF] flex items-center justify-center p-4 sm:p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-[#DEDCD8]">
              {!probeImgErr ? (
                <img
                  src="/assets/medx/medx-probe-cutaway.jpg"
                  alt="MED-X multimodal probe technical cutaway showing 5-12 MHz ultrasound array, bilateral 10 ns laser fibers, Blaise Nano-Spectrometer core, and quick-swap magnetic heads"
                  referrerPolicy="no-referrer"
                  onError={() => setProbeImgErr(true)}
                  className="w-full h-auto max-h-[540px] object-contain select-none"
                />
              ) : (
                <div className="h-[360px] w-full bg-[#EAECEF] flex items-center justify-center">
                  <span className="technical-caption text-[#4E5157]">
                    MED-X Multimodal Probe Cutaway
                  </span>
                </div>
              )}
            </div>

            <div className="lg:col-span-4 flex flex-col justify-between p-6 sm:p-8 lg:p-10 bg-[#FFFFFF]">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#FF5500] tabular-figure">
                  Active Channel · {activeModality.index} / 04
                </p>
                <h3 className="mt-4 text-[32px] sm:text-[38px] font-bold tracking-[-0.03em] leading-[1.04] text-[#0C0C0C]">
                  {activeModality.name}
                </h3>
                <p className="mt-2 font-mono text-[12px] uppercase tracking-[0.09em] text-[#5C6066]">
                  {activeModality.role}
                </p>
                <p className="mt-6 text-[17px] leading-[1.6] text-[#3B3E42]">
                  {activeModality.description}
                </p>
              </div>

              <div className="mt-10 pt-6 border-t border-[#DEDCD8] space-y-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6E7278]">
                    Primary Subsystem
                  </p>
                  <p className="mt-1 text-[15px] font-semibold text-[#0C0C0C]">
                    {activeModality.hardwareComponent}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6E7278]">
                    Interchangeable Magnetic Heads
                  </p>
                  <p className="mt-1 font-mono text-[13px] text-[#0C0C0C] tabular-figure">
                    MOD-V · MOD-A · MOD-S · MOD-MSK
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SPREAD B: EMBEDDED EDGE SILICON (CARBON BLACK ARCHITECTURAL BLOCK) */}
      <section
        aria-labelledby="silicon-heading"
        className="w-full bg-[#0C0C0C] text-[#FFFFFF] py-20 sm:py-24 lg:py-32 xl:py-[136px] border-b border-[#262626]"
      >
        <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-12 xl:px-[72px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Copy & Architecture Column */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="technical-caption text-[#FF5500] mb-5">
                  04 / EMBEDDED SILICON
                </p>
                <h2
                  id="silicon-heading"
                  className="editorial-headline font-extrabold text-[#FFFFFF] text-[clamp(2.5rem,4.8vw,4.5rem)] leading-[0.95] tracking-[-0.035em]"
                >
                  Pocket optics meet embedded silicon.
                </h2>
                <p className="mt-6 text-[18px] leading-[1.55] text-[#C2C6CC] max-w-[42ch]">
                  Zero-copy inference and deterministic optical safety execute natively inside the probe and hub—eliminating cloud latency and external workstations.
                </p>
              </div>

              <div className="mt-12 divide-y divide-[#262626] border-t border-b border-[#262626]">
                <div className="py-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-[19px] font-semibold tracking-[-0.01em] text-[#FFFFFF]">
                      Hub AI NPU + FPGA
                    </h3>
                    <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-[#FF5500] tabular-figure whitespace-nowrap">
                      60 TOPS
                    </span>
                  </div>
                  <p className="mt-2 text-[15px] leading-[1.55] text-[#A4A8B0]">
                    Real-time multi-parametric reconstruction and spectral tissue mapping over a deterministic HW-MCP bus.
                  </p>
                </div>

                <div className="py-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-[19px] font-semibold tracking-[-0.01em] text-[#FFFFFF]">
                      Probe Neural ASIC
                    </h3>
                    <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-[#FF5500] tabular-figure whitespace-nowrap">
                      8 TOPS
                    </span>
                  </div>
                  <p className="mt-2 text-[15px] leading-[1.55] text-[#A4A8B0]">
                    Sub-watt edge silicon embedded directly inside the handle for live acoustic and optical waveform denoising.
                  </p>
                </div>

                <div className="py-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-[19px] font-semibold tracking-[-0.01em] text-[#FFFFFF]">
                      Lockstep Laser Safety Gate
                    </h3>
                    <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-[#C2C6CC] tabular-figure whitespace-nowrap">
                      HARDWARE INTERLOCK
                    </span>
                  </div>
                  <p className="mt-2 text-[15px] leading-[1.55] text-[#A4A8B0]">
                    Dedicated hardware interlock enforces optical pulse energy compliance independent of host operating software.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Visual Plate with Interactive Board / Integrated View Switch */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#262626]">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#A4A8B0]">
                  {siliconView === 'pcb'
                    ? 'FIG 04.A — DUAL-BOARD EMBEDDED AI PCB'
                    : 'FIG 04.B — MED-X 12 INTEGRATED MULTIMODAL DISPLAY'}
                </span>

                <div
                  role="group"
                  aria-label="Embedded silicon visual view"
                  className="inline-flex border border-[#33363A] p-0.5"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setSiliconImgErr(false);
                      setSiliconView('pcb');
                    }}
                    className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.09em] whitespace-nowrap cursor-pointer transition-colors duration-150 ${
                      siliconView === 'pcb'
                        ? 'bg-[#FFFFFF] text-[#0C0C0C]'
                        : 'text-[#A4A8B0] hover:text-[#FFFFFF]'
                    }`}
                  >
                    Silicon Boards
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSiliconImgErr(false);
                      setSiliconView('core');
                    }}
                    className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.09em] whitespace-nowrap cursor-pointer transition-colors duration-150 ${
                      siliconView === 'core'
                        ? 'bg-[#FFFFFF] text-[#0C0C0C]'
                        : 'text-[#A4A8B0] hover:text-[#FFFFFF]'
                    }`}
                  >
                    Integrated Core
                  </button>
                </div>
              </div>

              <div
                className={`mt-5 w-full aspect-[16/11] overflow-hidden flex items-center justify-center transition-colors duration-200 ${
                  siliconView === 'pcb'
                    ? 'bg-[#ECEEF1] p-6 sm:p-10'
                    : 'bg-[#0F0F10] border border-[#222427] p-4 sm:p-8'
                }`}
              >
                {!siliconImgErr ? (
                  <img
                    src={
                      siliconView === 'pcb'
                        ? '/assets/medx/medx-pcb.jpg'
                        : '/assets/medx/medx-12-dark.jpg'
                    }
                    alt={
                      siliconView === 'pcb'
                        ? 'MED-X Hub AI NPU + FPGA (60 TOPS) and Probe Neural ASIC (8 TOPS) embedded circuit boards'
                        : 'MED-X 12 front studio view showing live four-quadrant ultrasound, Doppler, elastography, and Raman spectral output'
                    }
                    referrerPolicy="no-referrer"
                    onError={() => setSiliconImgErr(true)}
                    className={`h-full w-full object-contain select-none ${
                      siliconView === 'pcb' ? 'mix-blend-multiply' : ''
                    }`}
                  />
                ) : (
                  <span className="technical-caption text-[#A4A8B0]">
                    MED-X Embedded Silicon Architecture
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SPREAD C: ARCHITECTURAL COMPARISON MATRIX (SCIENTIFIC WHITE) */}
      <section
        aria-labelledby="comparison-heading"
        className="w-full bg-[#FFFFFF] py-20 sm:py-24 lg:py-32 border-b border-[#DEDCD8]"
      >
        <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-12 xl:px-[72px]">
          <div className="max-w-4xl mb-12 lg:mb-16">
            <p className="technical-caption text-[#5C6066] mb-5">
              05 / MODALITY BENCHMARK
            </p>
            <h2
              id="comparison-heading"
              className="editorial-headline font-extrabold text-[#0C0C0C] text-[clamp(2.25rem,4.6vw,4.25rem)] leading-[0.98] tracking-[-0.04em]"
            >
              Breaking clinical modality fragmentation.
            </h2>
          </div>

          <div className="overflow-x-auto border border-[#DEDCD8]">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#DEDCD8]">
                  <th
                    scope="col"
                    className="w-[18%] bg-[#F6F4F1] px-6 py-5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#5C6066]"
                  >
                    Dimension
                  </th>
                  <th
                    scope="col"
                    className="w-[24%] bg-[#F6F4F1] px-6 py-5 border-l border-[#DEDCD8] font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0C0C0C]"
                  >
                    Full-Body MRI
                  </th>
                  <th
                    scope="col"
                    className="w-[24%] bg-[#F6F4F1] px-6 py-5 border-l border-[#DEDCD8] font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0C0C0C]"
                  >
                    Handheld Ultrasound
                  </th>
                  <th
                    scope="col"
                    className="w-[34%] bg-[#0C0C0C] px-6 py-5 border-l border-[#0C0C0C] font-mono text-[12px] font-semibold uppercase tracking-[0.1em] text-[#FFFFFF]"
                  >
                    MED-X™ Platform
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DEDCD8]">
                {BATTLECARD_ROWS.map((row) => (
                  <tr key={row.dimension} className="bg-[#FFFFFF]">
                    <th
                      scope="row"
                      className="px-6 py-6 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#5C6066] align-top"
                    >
                      {row.dimension}
                    </th>
                    <td className="px-6 py-6 border-l border-[#DEDCD8] text-[16px] text-[#4A4D52] tabular-figure align-top">
                      {row.mri}
                    </td>
                    <td className="px-6 py-6 border-l border-[#DEDCD8] text-[16px] text-[#4A4D52] tabular-figure align-top">
                      {row.handheld}
                    </td>
                    <td className="px-6 py-6 border-l border-[#DEDCD8] bg-[#FAF9F7] text-[16px] font-semibold text-[#0C0C0C] tabular-figure align-top">
                      {row.medx}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
