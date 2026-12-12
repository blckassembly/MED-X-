import { useEffect, useState, type FormEvent } from 'react';
import { X, Check, ArrowRight } from 'lucide-react';
import { HARDWARE_MODELS } from '../data/medxData';

interface RequestInfoModalProps {
  isOpen: boolean;
  preselectedModel?: string;
  onClose: () => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RequestInfoModal({
  isOpen,
  preselectedModel,
  onClose,
}: RequestInfoModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [hardwareInterest, setHardwareInterest] = useState('Full MED-X Platform');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setHardwareInterest(preselectedModel || 'Full MED-X Platform');
      setSubmittedRef(null);
      setErrors({});
    }
  }, [isOpen, preselectedModel]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim()) nextErrors.fullName = 'Enter your full name.';
    if (!EMAIL_PATTERN.test(email.trim())) nextErrors.email = 'Enter a valid work email.';
    if (!organization.trim()) nextErrors.organization = 'Enter your organization.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmittedRef(`MX-${String(Math.floor(100000 + Math.random() * 900000))}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C0C0C]/65 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-inquiry-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl bg-[#FFFFFF] border border-[#0C0C0C] max-h-[92vh] overflow-y-auto">
        <div className="flex items-center justify-between gap-4 border-b border-[#DEDCD8] px-6 sm:px-8 h-16">
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5C6066]">
            MED-X™ / INFORMATION REQUEST
          </span>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center text-[#0C0C0C] hover:text-[#FF5500] cursor-pointer transition-colors duration-150"
            aria-label="Close request information dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {submittedRef ? (
            <div className="py-4">
              <div className="inline-flex h-10 w-10 items-center justify-center bg-[#FF5500] text-[#FFFFFF] mb-5">
                <Check className="h-5 w-5" />
              </div>
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#FF5500] tabular-figure">
                Confirmed · Reference {submittedRef}
              </p>
              <h2
                id="modal-inquiry-title"
                className="mt-2 text-[32px] font-extrabold tracking-[-0.03em] text-[#0C0C0C]"
              >
                Request logged.
              </h2>
              <p className="mt-3 text-[16px] leading-[1.55] text-[#3B3E42]">
                We have registered your hardware brief request for{' '}
                <strong className="font-semibold text-[#0C0C0C]">{hardwareInterest}</strong> and will follow up at{' '}
                <strong className="font-semibold text-[#0C0C0C]">{email}</strong>.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-7 inline-flex min-h-[46px] items-center bg-[#0C0C0C] px-6 py-3 font-mono text-[12px] uppercase tracking-[0.09em] text-[#FFFFFF] cursor-pointer hover:bg-[#FF5500] transition-colors duration-150"
              >
                Return to Page
              </button>
            </div>
          ) : (
            <>
              <h2
                id="modal-inquiry-title"
                className="text-[32px] sm:text-[38px] font-extrabold tracking-[-0.035em] leading-[1.02] text-[#0C0C0C]"
              >
                Request hardware dossier.
              </h2>
              <p className="mt-2 text-[15px] leading-[1.5] text-[#4A4D52]">
                Receive architectural specifications, probe compatibility notes, and development program updates.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="modal-name"
                    className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#5C6066] mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Dr. Marcus Chen"
                    className="w-full border border-[#C2C6CC] bg-[#FFFFFF] px-3.5 py-2.5 text-[15px] text-[#0C0C0C] focus:border-[#FF5500] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 font-mono text-[11px] text-[#D93F00]">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="modal-email"
                    className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#5C6066] mb-1.5"
                  >
                    Institutional Email *
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@institution.org"
                    className="w-full border border-[#C2C6CC] bg-[#FFFFFF] px-3.5 py-2.5 text-[15px] text-[#0C0C0C] focus:border-[#FF5500] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 font-mono text-[11px] text-[#D93F00]">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="modal-org"
                    className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#5C6066] mb-1.5"
                  >
                    Organization / Facility *
                  </label>
                  <input
                    id="modal-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Regional Clinical Health"
                    className="w-full border border-[#C2C6CC] bg-[#FFFFFF] px-3.5 py-2.5 text-[15px] text-[#0C0C0C] focus:border-[#FF5500] focus:outline-none"
                  />
                  {errors.organization && (
                    <p className="mt-1 font-mono text-[11px] text-[#D93F00]">
                      {errors.organization}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="modal-system"
                    className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#5C6066] mb-1.5"
                  >
                    Hardware Configuration
                  </label>
                  <select
                    id="modal-system"
                    value={hardwareInterest}
                    onChange={(e) => setHardwareInterest(e.target.value)}
                    className="w-full border border-[#C2C6CC] bg-[#FFFFFF] px-3.5 py-2.5 text-[15px] text-[#0C0C0C] focus:border-[#FF5500] focus:outline-none"
                  >
                    <option value="Full MED-X Platform">Full MED-X Platform</option>
                    {HARDWARE_MODELS.map((m) => (
                      <option key={m.id} value={m.name}>
                        {m.name} — {m.category}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="modal-notes"
                    className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#5C6066] mb-1.5"
                  >
                    Notes (Optional)
                  </label>
                  <textarea
                    id="modal-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Clinical environment, modality interest, or timeline..."
                    className="w-full border border-[#C2C6CC] bg-[#FFFFFF] px-3.5 py-2.5 text-[15px] text-[#0C0C0C] focus:border-[#FF5500] focus:outline-none"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="min-h-[44px] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.09em] text-[#4A4D52] hover:text-[#0C0C0C] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] items-center gap-2 bg-[#FF5500] px-6 py-3 font-mono text-[12px] font-medium uppercase tracking-[0.09em] text-[#FFFFFF] whitespace-nowrap cursor-pointer transition-colors duration-150 hover:bg-[#E04A00]"
                  >
                    <span>Submit Request</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
