import { useState, FormEvent } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, PhoneCall } from 'lucide-react';
import { BRAND_INFO, SERVICES } from '../data/studioData';
import {
  QuoteFormData,
  QuoteValidationErrors,
  buildWhatsAppUrl,
  formatWhatsAppMessage,
  validateQuoteForm,
} from '../utils/whatsapp';

interface QuoteGeneratorSectionProps {
  formData: QuoteFormData;
  onChange: (updated: QuoteFormData) => void;
}

const QUANTITY_PRESETS = ['50 pcs', '100 pcs', '500 pcs', '1 Custom 3D Sign'];

export function QuoteGeneratorSection({ formData, onChange }: QuoteGeneratorSectionProps) {
  const [errors, setErrors] = useState<QuoteValidationErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const previewMessage = formatWhatsAppMessage(formData);
  const previewUrl = buildWhatsAppUrl(BRAND_INFO.whatsappDigits, previewMessage);

  const updateField = <K extends keyof QuoteFormData>(key: K, value: QuoteFormData[K]) => {
    onChange({ ...formData, [key]: value });
    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (submittedUrl) {
      setSubmittedUrl(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateQuoteForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setSubmittedUrl(null);
      return;
    }

    setErrors({});
    const targetUrl = buildWhatsAppUrl(BRAND_INFO.whatsappDigits, formatWhatsAppMessage(formData));
    setSubmittedUrl(targetUrl);

    // Open WhatsApp link safely in a new tab via anchor element without window.open
    const anchor = document.createElement('a');
    anchor.href = targetUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(previewMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be blocked in restricted environments
    }
  };

  return (
    <section id="quote" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Instant WhatsApp Quote
          </p>
          <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#111111] text-balance">
            Send Your Print or Signage Specs Directly to Our Studio
          </h2>
          <p className="mt-3 text-base text-neutral-600 leading-relaxed">
            Fill out your project details below. Your message is formatted automatically for fast
            pricing and artwork review on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Column */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 rounded-2xl border border-neutral-200 bg-[#FAFAFA] p-6 sm:p-8 space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Service Category */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="service-category"
                  className="block text-sm font-semibold text-[#111111] mb-2"
                >
                  Service Category <span className="text-[#DC2626]">*</span>
                </label>
                <select
                  id="service-category"
                  value={formData.serviceCategory}
                  onChange={(e) => updateField('serviceCategory', e.target.value)}
                  aria-invalid={Boolean(errors.serviceCategory)}
                  className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#111111] focus:border-[#111111]"
                >
                  {SERVICES.map((service) => (
                    <option key={service.id} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                </select>
                {errors.serviceCategory && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                    {errors.serviceCategory}
                  </p>
                )}
              </div>

              {/* Estimated Quantity */}
              <div>
                <label
                  htmlFor="estimated-quantity"
                  className="block text-sm font-semibold text-[#111111] mb-2"
                >
                  Estimated Quantity / Size <span className="text-[#DC2626]">*</span>
                </label>
                <input
                  id="estimated-quantity"
                  type="text"
                  value={formData.quantity}
                  onChange={(e) => updateField('quantity', e.target.value)}
                  placeholder="e.g., 200 bags or 6ft x 2ft sign"
                  aria-invalid={Boolean(errors.quantity)}
                  className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm text-[#111111] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#111111] focus:border-[#111111]"
                />
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {QUANTITY_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => updateField('quantity', preset)}
                      className="px-2.5 py-1 rounded-md border border-neutral-200 bg-white hover:border-[#111111] text-xs font-medium text-neutral-700 hover:text-[#111111] transition-colors cursor-pointer"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
                {errors.quantity && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                    {errors.quantity}
                  </p>
                )}
              </div>

              {/* Delivery / Installation Location */}
              <div>
                <label
                  htmlFor="delivery-location"
                  className="block text-sm font-semibold text-[#111111] mb-2"
                >
                  Delivery / Installation Location <span className="text-[#DC2626]">*</span>
                </label>
                <input
                  id="delivery-location"
                  type="text"
                  value={formData.location}
                  onChange={(e) => updateField('location', e.target.value)}
                  placeholder="e.g., Wuse II, Abuja / Lagos"
                  aria-invalid={Boolean(errors.location)}
                  className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm text-[#111111] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#111111] focus:border-[#111111]"
                />
                {errors.location && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                    {errors.location}
                  </p>
                )}
              </div>

              {/* Customer / Brand Name */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="customer-name"
                  className="block text-sm font-semibold text-[#111111] mb-2"
                >
                  Your Name or Business Name <span className="text-neutral-400 font-normal">(Optional)</span>
                </label>
                <input
                  id="customer-name"
                  type="text"
                  value={formData.customerName}
                  onChange={(e) => updateField('customerName', e.target.value)}
                  placeholder="e.g., Teemah Luxury Hair's"
                  className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm text-[#111111] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#111111] focus:border-[#111111]"
                />
              </div>

              {/* Size / Customization Notes */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="customization-notes"
                  className="block text-sm font-semibold text-[#111111] mb-2"
                >
                  Size &amp; Customization Notes
                </label>
                <textarea
                  id="customization-notes"
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => updateField('notes', e.target.value)}
                  placeholder="Specify colors, matte/gloss finish, LED backlighting, text to print, or event date..."
                  className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm text-[#111111] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#111111] focus:border-[#111111]"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#FACC15] hover:bg-[#EAB308] text-[#111111] text-base font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#111111]"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>Send Order to J Graphics on WhatsApp</span>
              </button>
            </div>

            {submittedUrl && (
              <div
                role="status"
                className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <p className="text-sm font-bold text-emerald-950">
                    WhatsApp order message ready
                  </p>
                  <p className="text-xs text-emerald-800 mt-0.5">
                    If WhatsApp did not open automatically, click the direct link.
                  </p>
                </div>
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#111111] text-white text-xs font-semibold whitespace-nowrap shrink-0 hover:bg-neutral-800 transition-colors"
                >
                  <span>Open WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            )}
          </form>

          {/* Live Message Preview & Studio Direct Line */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl border border-neutral-200 bg-[#111111] text-white p-6">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/15">
                <div>
                  <p className="text-xs font-medium text-[#FACC15]">Live WhatsApp Preview</p>
                  <p className="text-sm font-display font-bold mt-0.5">
                    Formatted Quote Summary
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#FACC15]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Text</span>
                    </>
                  )}
                </button>
              </div>

              <pre
                data-testid="whatsapp-preview"
                className="mt-4 whitespace-pre-wrap font-sans text-xs sm:text-sm text-neutral-200 leading-relaxed"
              >
                {previewMessage}
              </pre>

              <div className="mt-5 pt-4 border-t border-white/15 flex items-center justify-between gap-3 text-xs text-neutral-400">
                <span>Recipient: {BRAND_INFO.phoneDisplay}</span>
                <a
                  href={previewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FACC15] hover:underline font-semibold inline-flex items-center gap-1"
                >
                  <span>Direct link</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-neutral-200 bg-[#F7F8FA] p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-lg bg-[#111111] text-[#FACC15] flex items-center justify-center shrink-0">
                <PhoneCall className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-display font-bold text-[#111111]">
                  Prefer a Direct Studio Call?
                </p>
                <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                  Speak with our production desk for urgent event prints or site measurements.
                </p>
                <a
                  href={`tel:+${BRAND_INFO.whatsappDigits}`}
                  className="inline-block mt-2 text-base font-bold text-[#111111] hover:text-[#DC2626] tabular-nums"
                >
                  {BRAND_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
