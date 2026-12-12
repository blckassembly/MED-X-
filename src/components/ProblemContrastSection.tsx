import { PROBLEM_PILLARS } from '../data/medxData';

export default function ProblemContrastSection() {
  return (
    <section
      aria-labelledby="clinical-problem-heading"
      className="w-full bg-[#FFFFFF] py-20 sm:py-24 lg:py-32 xl:py-[136px] border-b border-[#DEDCD8]"
    >
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-12 xl:px-[72px]">
        <div className="max-w-4xl">
          <p className="technical-caption text-[#5C6066] mb-5">
            02 / THE CLINICAL GAP
          </p>
          <h2
            id="clinical-problem-heading"
            className="editorial-headline font-extrabold text-[#0C0C0C] text-[clamp(2.5rem,5.2vw,5rem)] leading-[0.95] tracking-[-0.04em]"
          >
            Four separate carts.
            <br />
            Zero bedside chemistry.
          </h2>
        </div>

        <div className="mt-14 lg:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#DEDCD8]">
          {PROBLEM_PILLARS.map((item, index) => (
            <div
              key={item.index}
              className={`pt-8 pb-6 sm:py-10 ${
                index > 0 ? 'border-t sm:border-t-0 border-[#DEDCD8]' : ''
              } ${
                index % 2 === 1 ? 'sm:border-l sm:pl-8 lg:pl-8' : 'sm:pr-8'
              } ${
                index >= 2 ? 'sm:border-t lg:border-t-0' : ''
              } ${
                index > 0 ? 'lg:border-l lg:border-[#DEDCD8] lg:px-8' : 'lg:pr-8'
              } ${index === 3 ? 'lg:pr-0' : ''}`}
            >
              <p className="font-mono text-[12px] font-medium uppercase tracking-[0.1em] text-[#0C0C0C] tabular-figure">
                {item.index}. {item.title}
              </p>
              <p className="mt-4 text-[17px] leading-[1.55] text-[#4A4D52]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
