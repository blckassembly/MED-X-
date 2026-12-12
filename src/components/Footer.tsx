export default function Footer() {
  return (
    <footer className="w-full bg-[#FFFFFF] border-t border-[#DEDCD8] py-12 lg:py-16">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-12 xl:px-[72px]">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 pb-10 border-b border-[#DEDCD8]">
          <div>
            <a
              href="#top"
              className="text-[20px] font-extrabold tracking-[-0.04em] text-[#0C0C0C]"
            >
              MED-X<span className="text-[12px] align-super font-semibold ml-0.5">™</span>
            </a>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#6E7278]">
              Modular Multimodal Medical Hardware
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <a
              href="#hardware"
              className="text-[14px] font-medium text-[#0C0C0C] hover:text-[#FF5500] transition-colors duration-150"
            >
              Hardware
            </a>
            <a
              href="#technology"
              className="text-[14px] font-medium text-[#0C0C0C] hover:text-[#FF5500] transition-colors duration-150"
            >
              Technology
            </a>
            <a
              href="#design"
              className="text-[14px] font-medium text-[#0C0C0C] hover:text-[#FF5500] transition-colors duration-150"
            >
              Design
            </a>
            <a
              href="#applications"
              className="text-[14px] font-medium text-[#0C0C0C] hover:text-[#FF5500] transition-colors duration-150"
            >
              Applications
            </a>
            <a
              href="#contact"
              className="text-[14px] font-medium text-[#0C0C0C] hover:text-[#FF5500] transition-colors duration-150"
            >
              Inquiries
            </a>
          </nav>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[13px] text-[#6E7278]">
          <p>
            © {new Date().getFullYear()} MED-X™. All hardware architectures shown are under development.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.09em]">
            Not yet cleared for commercial clinical sale
          </p>
        </div>
      </div>
    </footer>
  );
}
