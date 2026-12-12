import { useState, type FormEvent } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { HARDWARE_MODELS } from '../data/medxData';

interface FormState {
  fullName: string;
  email: string;
  organization: string;
  hardwareInterest: string;
  notes: string;
}

const INITIAL_STATE: FormState = {
  fullName: '',
  email: '',
  organization: '',
  hardwareInterest: 'Full MED-X Platform',
  notes: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RequestInfoSection() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Enter your full name.';
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid institutional or work email address.';
    }
    if (!form.organization.trim()) {
      nextErrors.organization = 'Enter your hospital, clinic, or organization.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const code = `MX-${String(Math.floor(100000 + Math.random() * 900000))}`;
    setSubmittedRef(code);
  };

  return (
    <section
      id="contact"
      aria-labelledby="request-info-heading"
      className="w-full bg-[#0C0C0C] text-[#FFFFFF] py-20 sm:py-24 lg:py-32 xl:py-[136px]"
    >
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-12 xl:px-[72px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Statement */}
          <div className="lg:col-span-5">
            <p className="technical-caption text-[#FF5500] mb-5">
              08 / REQUEST INFORMATION
            </p>
            <h2
              id="request-info-heading"
              className="editorial-headline font-extrabold text-[#FFFFFF] text-[clamp(2.5rem,4.8vw,4.5rem)] leading-[0.95] tracking-[-0.04em]"
            >
              Evaluate MED-X for your rooms.
            </h2>
            <p className="mt-6 text-[18px] leading-[1.55] text-[#C2C6CC] max-w-[40ch]">
              Request hardware specification dossiers, clinical research collaboration details, or institutional engineering briefings.
            </p>

            <div className="mt-10 pt-6 border-t border-[#262626] space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#A4A8B0]">
                Development Notice
              </p>
              <p className="text-[14px] leading-[1.6] text-[#8E939C] max-w-[42ch]">
                MED-X™ is a modular multimodal medical hardware platform currently under development and not yet cleared for commercial diagnostic sale.
              </p>
            </div>
          </div>

          {/* Right Form Container */}
          <div className="lg:col-span-7 bg-[#141414] border border-[#262626] p-6 sm:p-10 lg:p-12">
            {submittedRef ? (
              <div className="py-6">
                <div className="inline-flex h-10 w-10 items-center justify-center bg-[#FF5500] text-[#FFFFFF] mb-6">
                  <Check className="h-5 w-5" />
                </div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#FF5500] tabular-figure">
                  Inquiry Recorded · Ref {submittedRef}
                </p>
                <h3 className="mt-3 text-[32px] font-bold tracking-[-0.03em] text-[#FFFFFF]">
                  Briefing request received.
                </h3>
                <p className="mt-4 text-[17px] leading-[1.55] text-[#C2C6CC] max-w-[46ch]">
                  Thank you, {form.fullName}. Our hardware engineering team has logged your inquiry for{' '}
                  <span className="text-[#FFFFFF] font-medium">{form.hardwareInterest}</span> at{' '}
                  <span className="text-[#FFFFFF] font-medium">{form.organization}</span> and will respond to{' '}
                  <span className="text-[#FFFFFF] font-medium">{form.email}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setForm(INITIAL_STATE);
                    setSubmittedRef(null);
                  }}
                  className="mt-8 inline-flex min-h-[44px] items-center border border-[#3A3D42] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#FFFFFF] cursor-pointer transition-colors duration-150 hover:border-[#FFFFFF]"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="inline-full-name"
                      className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#C2C6CC] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="inline-full-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Dr. Elena Vance"
                      className="w-full bg-[#0C0C0C] border border-[#303236] px-4 py-3 text-[16px] text-[#FFFFFF] placeholder:text-[#666A70] focus:border-[#FF5500] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 font-mono text-[11px] text-[#FF7A33]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inline-email"
                      className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#C2C6CC] mb-2"
                    >
                      Institutional Email *
                    </label>
                    <input
                      id="inline-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@hospital.org"
                      className="w-full bg-[#0C0C0C] border border-[#303236] px-4 py-3 text-[16px] text-[#FFFFFF] placeholder:text-[#666A70] focus:border-[#FF5500] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 font-mono text-[11px] text-[#FF7A33]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="inline-organization"
                      className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#C2C6CC] mb-2"
                    >
                      Organization / Facility *
                    </label>
                    <input
                      id="inline-organization"
                      type="text"
                      value={form.organization}
                      onChange={(e) => setForm({ ...form, organization: e.target.value })}
                      placeholder="Metropolitan Trauma Center"
                      className="w-full bg-[#0C0C0C] border border-[#303236] px-4 py-3 text-[16px] text-[#FFFFFF] placeholder:text-[#666A70] focus:border-[#FF5500] focus:outline-none"
                    />
                    {errors.organization && (
                      <p className="mt-1.5 font-mono text-[11px] text-[#FF7A33]">
                        {errors.organization}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inline-hardware"
                      className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#C2C6CC] mb-2"
                    >
                      Hardware System
                    </label>
                    <select
                      id="inline-hardware"
                      value={form.hardwareInterest}
                      onChange={(e) => setForm({ ...form, hardwareInterest: e.target.value })}
                      className="w-full bg-[#0C0C0C] border border-[#303236] px-4 py-3 text-[16px] text-[#FFFFFF] focus:border-[#FF5500] focus:outline-none"
                    >
                      <option value="Full MED-X Platform">Full MED-X Platform</option>
                      {HARDWARE_MODELS.map((m) => (
                        <option key={m.id} value={`${m.name} (${m.category})`}>
                          {m.name} — {m.category}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inline-notes"
                    className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#C2C6CC] mb-2"
                  >
                    Clinical or Operational Context (Optional)
                  </label>
                  <textarea
                    id="inline-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Room dimensions, specialty workflow, or mobile deployment requirements..."
                    className="w-full bg-[#0C0C0C] border border-[#303236] px-4 py-3 text-[16px] text-[#FFFFFF] placeholder:text-[#666A70] focus:border-[#FF5500] focus:outline-none resize-y"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.09em] text-[#8E939C]">
                    Direct engineering briefing response
                  </span>
                  <button
                    type="submit"
                    className="inline-flex min-h-[50px] items-center gap-3 bg-[#FF5500] px-8 py-3.5 font-mono text-[12px] font-medium uppercase tracking-[0.1em] text-[#FFFFFF] whitespace-nowrap cursor-pointer transition-colors duration-150 hover:bg-[#E04A00]"
                  >
                    <span>Request Information</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
