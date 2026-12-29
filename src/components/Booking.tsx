import React, { useEffect, useState } from 'react';
import { Check, Copy, Edit3, Phone, AlertCircle, FileText } from 'lucide-react';
import { BUSINESS, SERVICES } from '../data/business';

interface BookingProps {
  preselectedService: string;
}

interface BookingFormState {
  fullName: string;
  phone: string;
  vehicleMake: string;
  vehicleModel: string;
  service: string;
  preferredDate: string;
  message: string;
}

type FormErrors = Partial<Record<keyof BookingFormState, string>>;

function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export const Booking: React.FC<BookingProps> = ({ preselectedService }) => {
  const [form, setForm] = useState<BookingFormState>({
    fullName: '',
    phone: '',
    vehicleMake: '',
    vehicleModel: '',
    service: preselectedService || SERVICES[0].name,
    preferredDate: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [summaryText, setSummaryText] = useState<string | null>(null);
  const [submittedSnapshot, setSubmittedSnapshot] = useState<BookingFormState | null>(
    null
  );
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  // Sync service dropdown whenever user clicks "BOOK NOW" on a service card
  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const validate = (data: BookingFormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const rawPhone = data.phone.trim();
    const digitsOnly = rawPhone.replace(/\D/g, '');
    if (!rawPhone) {
      nextErrors.phone = 'Please enter your phone number.';
    } else if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid phone number (at least 10 digits).';
    }

    if (!data.vehicleMake.trim()) {
      nextErrors.vehicleMake = 'Please enter your vehicle make (e.g., Ford, Toyota).';
    }

    if (!data.vehicleModel.trim()) {
      nextErrors.vehicleModel = 'Please enter your vehicle model (e.g., F-150, Camry).';
    }

    if (!data.service.trim()) {
      nextErrors.service = 'Please select a detailing service.';
    }

    if (!data.preferredDate.trim()) {
      nextErrors.preferredDate = 'Please select a preferred date.';
    }

    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof BookingFormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const buildSummary = (data: BookingFormState): string => {
    const lines = [
      `Booking Request Summary — ${BUSINESS.name}`,
      `Name: ${data.fullName.trim()}`,
      `Phone: ${data.phone.trim()}`,
      `Vehicle: ${data.vehicleMake.trim()} ${data.vehicleModel.trim()}`,
      `Service: ${data.service}`,
      `Preferred Date: ${data.preferredDate}`,
    ];
    if (data.message.trim()) {
      lines.push(`Additional Notes: ${data.message.trim()}`);
    }
    lines.push(`Business Phone: ${BUSINESS.phoneDisplay}`);
    return lines.join('\n');
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSummaryText(null);
      setSubmittedSnapshot(null);
      return;
    }

    setErrors({});
    setCopyStatus('idle');
    setSubmittedSnapshot({ ...form });
    setSummaryText(buildSummary(form));
  };

  const handleCopySummary = async () => {
    if (!summaryText) return;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(summaryText);
        setCopyStatus('copied');
      } else {
        const helper = document.createElement('textarea');
        helper.value = summaryText;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.left = '-9999px';
        document.body.appendChild(helper);
        helper.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(helper);
        setCopyStatus(ok ? 'copied' : 'failed');
      }
    } catch {
      setCopyStatus('failed');
    }

    window.setTimeout(() => {
      setCopyStatus('idle');
    }, 3200);
  };

  const inputBaseClass = (hasError: boolean) =>
    `w-full min-h-[48px] rounded-sm border bg-[#0E1013] px-4 py-3 text-[15px] text-[#F5F5F5] placeholder:text-[#BFC3C7]/45 transition-colors focus:border-[#FF6A00] focus:outline-none ${
      hasError ? 'border-red-500/80' : 'border-[#BFC3C7]/20'
    }`;

  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="bg-[#0A0A0A] py-20 sm:py-24 lg:py-28 border-t border-[#BFC3C7]/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Context Column */}
          <div className="lg:col-span-5">
            <p className="text-[12px] font-semibold tracking-[0.2em] text-[#FF6A00] uppercase">
              Prepare Your Request
            </p>
            <h2
              id="booking-heading"
              className="font-display mt-2 text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[0.98] tracking-[0.03em] text-[#F5F5F5]"
            >
              LET&apos;S GET YOUR VEHICLE LOOKING ITS BEST.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.65] text-[#BFC3C7]">
              Fill out your vehicle and service details below to prepare a clean booking
              summary you can copy and share when you call us to schedule.
            </p>

            {/* Clear honest disclosure about zero-backend workflow */}
            <div className="mt-6 rounded-sm border border-[#BFC3C7]/16 bg-[#121519] p-5">
              <div className="flex items-start gap-3">
                <FileText
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6A00]"
                  aria-hidden="true"
                />
                <div className="text-[13px] leading-[1.6] text-[#BFC3C7]">
                  <p className="font-semibold text-[#F5F5F5]">How booking works here</p>
                  <p className="mt-1">
                    Submitting this form does not automatically send a reservation or
                    confirm an appointment online. It creates a formatted summary on your
                    device so you can call directly and share your details right away.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-[#BFC3C7]/14 pt-6">
              <p className="text-[12px] font-semibold tracking-[0.14em] text-[#BFC3C7] uppercase">
                Prefer to call directly?
              </p>
              <a
                href={BUSINESS.phoneHref}
                className="font-display mt-2 inline-flex items-center gap-3 text-3xl tracking-[0.04em] text-[#F5F5F5] transition-colors hover:text-[#FF8C32] tabular-nums"
              >
                <Phone className="h-6 w-6 text-[#FF6A00]" aria-hidden="true" />
                {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Right Form or Generated Summary */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-[#BFC3C7]/16 bg-[#121519] p-6 sm:p-8">
              {summaryText && submittedSnapshot ? (
                <div aria-live="polite" className="space-y-6">
                  <div>
                    <p className="text-[12px] font-semibold tracking-[0.18em] text-[#FF6A00] uppercase">
                      Summary Ready — Not Yet Sent
                    </p>
                    <h3 className="font-display mt-1 text-3xl tracking-[0.03em] text-[#F5F5F5]">
                      YOUR BOOKING SUMMARY
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#BFC3C7]">
                      Your details have been organized below. Copy the summary and call{' '}
                      <a
                        href={BUSINESS.phoneHref}
                        className="font-semibold text-[#F5F5F5] underline decoration-[#FF6A00] underline-offset-4"
                      >
                        {BUSINESS.phoneDisplay}
                      </a>{' '}
                      to request your appointment directly. No booking has been submitted
                      or confirmed online.
                    </p>
                  </div>

                  {/* Structured Summary Details */}
                  <dl className="divide-y divide-[#BFC3C7]/12 rounded-sm border border-[#BFC3C7]/16 bg-[#0E1013] px-5 py-2 text-[14px]">
                    <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
                      <dt className="text-[#BFC3C7]">Full Name</dt>
                      <dd className="font-medium text-[#F5F5F5]">
                        {submittedSnapshot.fullName}
                      </dd>
                    </div>
                    <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
                      <dt className="text-[#BFC3C7]">Phone Number</dt>
                      <dd className="font-medium text-[#F5F5F5] tabular-nums">
                        {submittedSnapshot.phone}
                      </dd>
                    </div>
                    <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
                      <dt className="text-[#BFC3C7]">Vehicle</dt>
                      <dd className="font-medium text-[#F5F5F5]">
                        {submittedSnapshot.vehicleMake} {submittedSnapshot.vehicleModel}
                      </dd>
                    </div>
                    <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
                      <dt className="text-[#BFC3C7]">Service</dt>
                      <dd className="font-medium text-[#FF8C32]">
                        {submittedSnapshot.service}
                      </dd>
                    </div>
                    <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
                      <dt className="text-[#BFC3C7]">Preferred Date</dt>
                      <dd className="font-medium text-[#F5F5F5] tabular-nums">
                        {submittedSnapshot.preferredDate}
                      </dd>
                    </div>
                    {submittedSnapshot.message.trim() && (
                      <div className="py-3">
                        <dt className="text-[#BFC3C7]">Additional Message</dt>
                        <dd className="mt-1 text-[#F5F5F5]">
                          {submittedSnapshot.message}
                        </dd>
                      </div>
                    )}
                  </dl>

                  {/* Action Buttons */}
                  <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="font-button inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#FF6A00] px-5 py-3 text-[12px] font-semibold tracking-[0.1em] text-[#0A0A0A] transition-colors hover:bg-[#FF8C32] cursor-pointer"
                    >
                      {copyStatus === 'copied' ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>SUMMARY COPIED</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>COPY SUMMARY</span>
                        </>
                      )}
                    </button>

                    <a
                      href={BUSINESS.phoneHref}
                      className="font-button inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-sm border border-[#BFC3C7]/35 px-5 py-3 text-[12px] font-semibold tracking-[0.1em] text-[#F5F5F5] transition-colors hover:border-[#FF6A00] hover:text-[#FF8C32]"
                    >
                      <Phone className="h-4 w-4 text-[#FF6A00]" aria-hidden="true" />
                      <span>CALL {BUSINESS.phoneDisplay}</span>
                    </a>
                  </div>

                  {copyStatus === 'failed' && (
                    <p role="alert" className="text-[13px] text-red-400">
                      Clipboard copy was blocked by your browser. You can select the text
                      above or call us directly with your details.
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setSummaryText(null);
                      setCopyStatus('idle');
                    }}
                    className="inline-flex min-h-[40px] items-center gap-2 text-[13px] font-medium text-[#BFC3C7] transition-colors hover:text-[#F5F5F5] cursor-pointer"
                  >
                    <Edit3 className="h-4 w-4" aria-hidden="true" />
                    <span>Edit request details</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="booking-full-name"
                        className="mb-1.5 block text-[12px] font-semibold tracking-[0.08em] text-[#F5F5F5] uppercase"
                      >
                        Full Name <span className="text-[#FF6A00]">*</span>
                      </label>
                      <input
                        id="booking-full-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'error-full-name' : undefined}
                        className={inputBaseClass(Boolean(errors.fullName))}
                      />
                      {errors.fullName && (
                        <p
                          id="error-full-name"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-[12px] text-red-400"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="mb-1.5 block text-[12px] font-semibold tracking-[0.08em] text-[#F5F5F5] uppercase"
                      >
                        Phone Number <span className="text-[#FF6A00]">*</span>
                      </label>
                      <input
                        id="booking-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="(832) 555-0199"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'error-phone' : undefined}
                        className={inputBaseClass(Boolean(errors.phone))}
                      />
                      {errors.phone && (
                        <p
                          id="error-phone"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-[12px] text-red-400"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Vehicle Make */}
                    <div>
                      <label
                        htmlFor="booking-vehicle-make"
                        className="mb-1.5 block text-[12px] font-semibold tracking-[0.08em] text-[#F5F5F5] uppercase"
                      >
                        Vehicle Make <span className="text-[#FF6A00]">*</span>
                      </label>
                      <input
                        id="booking-vehicle-make"
                        name="vehicleMake"
                        type="text"
                        value={form.vehicleMake}
                        onChange={handleChange}
                        placeholder="e.g. Ford, Chevrolet, Toyota"
                        aria-invalid={Boolean(errors.vehicleMake)}
                        aria-describedby={
                          errors.vehicleMake ? 'error-vehicle-make' : undefined
                        }
                        className={inputBaseClass(Boolean(errors.vehicleMake))}
                      />
                      {errors.vehicleMake && (
                        <p
                          id="error-vehicle-make"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-[12px] text-red-400"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.vehicleMake}</span>
                        </p>
                      )}
                    </div>

                    {/* Vehicle Model */}
                    <div>
                      <label
                        htmlFor="booking-vehicle-model"
                        className="mb-1.5 block text-[12px] font-semibold tracking-[0.08em] text-[#F5F5F5] uppercase"
                      >
                        Vehicle Model <span className="text-[#FF6A00]">*</span>
                      </label>
                      <input
                        id="booking-vehicle-model"
                        name="vehicleModel"
                        type="text"
                        value={form.vehicleModel}
                        onChange={handleChange}
                        placeholder="e.g. F-150, Tahoe, Camry"
                        aria-invalid={Boolean(errors.vehicleModel)}
                        aria-describedby={
                          errors.vehicleModel ? 'error-vehicle-model' : undefined
                        }
                        className={inputBaseClass(Boolean(errors.vehicleModel))}
                      />
                      {errors.vehicleModel && (
                        <p
                          id="error-vehicle-model"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-[12px] text-red-400"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.vehicleModel}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Select Service */}
                    <div>
                      <label
                        htmlFor="booking-service"
                        className="mb-1.5 block text-[12px] font-semibold tracking-[0.08em] text-[#F5F5F5] uppercase"
                      >
                        Select Service <span className="text-[#FF6A00]">*</span>
                      </label>
                      <select
                        id="booking-service"
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={errors.service ? 'error-service' : undefined}
                        className={inputBaseClass(Boolean(errors.service))}
                      >
                        {SERVICES.map((service) => (
                          <option
                            key={service.id}
                            value={service.name}
                            className="bg-[#0E1013] text-[#F5F5F5]"
                          >
                            {service.name}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p
                          id="error-service"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-[12px] text-red-400"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.service}</span>
                        </p>
                      )}
                    </div>

                    {/* Preferred Date */}
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="mb-1.5 block text-[12px] font-semibold tracking-[0.08em] text-[#F5F5F5] uppercase"
                      >
                        Preferred Date <span className="text-[#FF6A00]">*</span>
                      </label>
                      <input
                        id="booking-date"
                        name="preferredDate"
                        type="date"
                        min={getTodayIso()}
                        value={form.preferredDate}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.preferredDate)}
                        aria-describedby={errors.preferredDate ? 'error-date' : undefined}
                        className={`${inputBaseClass(Boolean(errors.preferredDate))} [color-scheme:dark]`}
                      />
                      {errors.preferredDate && (
                        <p
                          id="error-date"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-[12px] text-red-400"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.preferredDate}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Additional Message */}
                  <div>
                    <label
                      htmlFor="booking-message"
                      className="mb-1.5 block text-[12px] font-semibold tracking-[0.08em] text-[#F5F5F5] uppercase"
                    >
                      Additional Message{' '}
                      <span className="font-normal text-[#BFC3C7]">(Optional)</span>
                    </label>
                    <textarea
                      id="booking-message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Share anything helpful about your vehicle's condition or requested cleaning areas."
                      className={inputBaseClass(false)}
                    />
                  </div>

                  <button
                    type="submit"
                    className="font-button flex min-h-[52px] w-full items-center justify-center rounded-sm bg-[#FF6A00] px-6 py-3.5 text-[13px] font-semibold tracking-[0.11em] text-[#0A0A0A] transition-colors duration-200 hover:bg-[#FF8C32] cursor-pointer"
                  >
                    PREPARE BOOKING SUMMARY
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
