import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import Button from '../components/Button';
import InstagramIcon from '../components/InstagramIcon';
import PhotoFrame from '../components/PhotoFrame';
import Reveal from '../components/Reveal';
import { STUDIO_CONTACT } from '../data/galleryData';

const STUDIO_PHONE_DISPLAY = STUDIO_CONTACT.phoneDisplay;
const STUDIO_PHONE_HREF = STUDIO_CONTACT.phoneHref;
const STUDIO_WHATSAPP_BASE = STUDIO_CONTACT.whatsappUrl;
const STUDIO_ADDRESS = STUDIO_CONTACT.address;
const GOOGLE_MAPS_SEARCH_URL = STUDIO_CONTACT.mapsSearchUrl;

const EVENT_TYPE_OPTIONS = [
  'Traditional South Indian Wedding',
  'Engagement',
  'Marriage',
  'Brahmopadesha',
  'Baby Shower / Seemantham',
  'Birthday',
  'Reception',
  'Housewarming',
  'Outdoor Photoshoot',
  'Other',
];

const SERVICE_OPTIONS = [
  'Traditional Photography',
  'Candid Photography',
  'Traditional Videography',
  'Cinematic Highlights',
  'Pre-wedding Shoot',
  'Post-wedding Shoot',
  'Gimbal Shoots',
  'Drone Shoots',
  'Complete Event Coverage',
];

const INITIAL_FORM_STATE = {
  fullName: '',
  phone: '',
  email: '',
  eventType: '',
  eventDate: '',
  eventLocation: '',
  services: [],
  message: '',
};

function validateEnquiry(values) {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  const trimmedPhone = values.phone.trim();
  const phoneDigits = trimmedPhone.replace(/\D/g, '');
  if (!trimmedPhone) {
    errors.phone = 'Please enter your phone number.';
  } else if (!/^[+\d\s()-]+$/.test(trimmedPhone) || phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid phone number (10 to 15 digits).';
  }

  const trimmedEmail = values.email.trim();
  if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address or leave this field blank.';
  }

  if (!values.eventType.trim()) {
    errors.eventType = 'Please select an event type.';
  }

  return errors;
}

function buildWhatsAppEnquiryUrl(values) {
  const lines = [
    'Hello UK Photography,',
    '',
    'I would like to enquire about photography services.',
    '',
    `Name: ${values.fullName.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Email: ${values.email.trim() || 'Not provided'}`,
    `Event Type: ${values.eventType}`,
    `Event Date: ${values.eventDate || 'Not decided'}`,
    `Event Location: ${values.eventLocation.trim() || 'Not provided'}`,
    `Services Interested In: ${
      values.services.length > 0 ? values.services.join(', ') : 'To be discussed'
    }`,
    `Additional Message: ${values.message.trim() || 'None'}`,
    '',
    'Thank you.',
  ];

  return `${STUDIO_WHATSAPP_BASE}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export default function Contact() {
  const [formValues, setFormValues] = useState(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState({});
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState('');

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (submittedWhatsAppUrl) {
      setSubmittedWhatsAppUrl('');
    }
  };

  const handleServiceToggle = (service) => {
    setFormValues((prev) => {
      const exists = prev.services.includes(service);
      const nextServices = exists
        ? prev.services.filter((item) => item !== service)
        : [...prev.services, service];
      return { ...prev, services: nextServices };
    });
    if (submittedWhatsAppUrl) {
      setSubmittedWhatsAppUrl('');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateEnquiry(formValues);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedWhatsAppUrl('');
      return;
    }

    const whatsappUrl = buildWhatsAppEnquiryUrl(formValues);
    setErrors({});
    setSubmittedWhatsAppUrl(whatsappUrl);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const inputBaseClass =
    'mt-2 block w-full min-w-0 rounded-sm border bg-[#fbf8f2] px-4 py-3 text-sm text-[#101010] placeholder:text-[#77716A]/75 transition-colors focus:border-[#C6A15B] focus:outline-none';

  return (
    <>
      {/* Section 1 – Contact Hero */}
      <section className="section-band-ivory section-shell border-b border-[var(--color-border-light)]">
        <div className="container-studio grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal immediate className="lg:col-span-7">
            <span className="eyebrow">
              <span className="inline-block h-[1px] w-6 bg-[#651D32]" aria-hidden="true" />
              Let&apos;s Connect
            </span>
            <h1 className="display-title mt-4 text-[#101010]">
              Let&apos;s Talk About Your Special Day.
            </h1>
            <p className="body-lead mt-5 text-[#77716A]">
              Planning a wedding, ceremony, or family celebration? Tell us about your occasion and
              let us discuss how UK Photography can capture your special moments.
            </p>
            <div className="section-rule mt-6" aria-hidden="true" />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Button href="#enquiry-form" variant="primary" size="lg" fullWidth>
                Send an Enquiry
              </Button>
              <Button
                href={STUDIO_WHATSAPP_BASE}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                surface="light"
                size="lg"
                fullWidth
              >
                WhatsApp Studio
              </Button>
            </div>
          </Reveal>

          <Reveal immediate delay={0.1} className="lg:col-span-5">
            <PhotoFrame
              variant="editorial"
              priority
              width={1400}
              height={934}
              src="/images/engagement/DSC_0150.JPG"
              imgClassName="object-[50%_20%]"
              alt="Warm natural-light South Indian couple engagement portrait photographed by UK Photography"
            />
          </Reveal>
        </div>
      </section>

      {/* Section 2 & 3 – Contact Information + Enquiry Form */}
      <section className="section-band-surface section-shell border-b border-[var(--color-border-light)]">
        <div className="container-studio grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Section 2 – Contact Information */}
          <Reveal className="lg:col-span-5">
            <div className="rounded-sm border border-[var(--color-border-gold)] bg-[#fbf8f2] p-6 sm:p-8">
              <span className="eyebrow">Studio Details</span>
              <h2 className="subsection-heading mt-3 text-[#101010]">
                We Would Love to Hear From You.
              </h2>
              <div className="section-rule mt-4" aria-hidden="true" />

              <dl className="mt-7 space-y-6 text-sm">
                <div>
                  <dt className="text-[11px] font-semibold tracking-[0.2em] text-[#651D32] uppercase">
                    Studio Name
                  </dt>
                  <dd className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-semibold text-[#101010]">
                    UK Photography
                  </dd>
                </div>

                <div className="flex items-start gap-3.5 border-t border-[var(--color-border-light)] pt-5">
                  <MapPin
                    size={18}
                    className="mt-0.5 shrink-0 text-[#651D32]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#101010]">Studio Address</dt>
                    <dd className="mt-1 leading-relaxed text-[#77716A]">{STUDIO_ADDRESS}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-[var(--color-border-light)] pt-5">
                  <Phone
                    size={18}
                    className="mt-0.5 shrink-0 text-[#651D32]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#101010]">Phone</dt>
                    <dd className="mt-1">
                      <a
                        href={STUDIO_PHONE_HREF}
                        className="font-medium text-[#101010] underline decoration-[#C6A15B] underline-offset-4 transition-colors hover:text-[#651D32]"
                      >
                        {STUDIO_PHONE_DISPLAY}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-[var(--color-border-light)] pt-5">
                  <MessageCircle
                    size={18}
                    className="mt-0.5 shrink-0 text-[#651D32]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#101010]">WhatsApp Enquiry</dt>
                    <dd className="mt-1">
                      <a
                        href={STUDIO_WHATSAPP_BASE}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-[#651D32] underline decoration-[#C6A15B] underline-offset-4 transition-colors hover:text-[#101010]"
                      >
                        <span>Message on WhatsApp</span>
                        <ExternalLink size={13} aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-[var(--color-border-light)] pt-5">
                  <InstagramIcon
                    size={18}
                    className="mt-0.5 shrink-0 text-[#651D32]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#101010]">Instagram</dt>
                    <dd className="mt-1">
                      <a
                        href={STUDIO_CONTACT.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-[#651D32] underline decoration-[#C6A15B] underline-offset-4 transition-colors hover:text-[#101010]"
                      >
                        <span>{STUDIO_CONTACT.instagramHandle}</span>
                        <ExternalLink size={13} aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              <p className="mt-6 border-t border-[var(--color-border-light)] pt-4 text-xs leading-relaxed text-[#5c5750]">
                Note: Submitting the enquiry form opens WhatsApp with your event summary so you can
                review and send it directly—it does not create an automated booking or payment.
              </p>
            </div>
          </Reveal>

          {/* Section 3 & 4 – Enquiry Form & WhatsApp Integration */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div
              id="enquiry-form"
              className="scroll-mt-24 rounded-sm border border-[var(--color-border-light)] bg-[#fbf8f2] p-6 sm:p-8 lg:p-10"
            >
              <span className="eyebrow">Event Enquiry</span>
              <h2 className="subsection-heading mt-3 text-[#101010]">
                Tell Us About Your Celebration.
              </h2>
              <div className="section-rule mt-4" aria-hidden="true" />

              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-8">
                {/* Personal Information */}
                <fieldset className="space-y-5">
                  <legend className="text-xs font-semibold tracking-[0.2em] text-[#651D32] uppercase">
                    Personal Information
                  </legend>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-semibold text-[#101010]">
                        Full Name <span className="text-[#651D32]">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        value={formValues.fullName}
                        onChange={handleFieldChange}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                        className={`${inputBaseClass} ${
                          errors.fullName ? 'border-[#651D32]' : 'border-[var(--color-border-light)]'
                        }`}
                      />
                      {errors.fullName && (
                        <p id="fullName-error" role="alert" className="mt-1.5 text-xs text-[#651D32]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold text-[#101010]">
                        Phone Number <span className="text-[#651D32]">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={formValues.phone}
                        onChange={handleFieldChange}
                        placeholder="e.g. 9876543210"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                        className={`${inputBaseClass} ${
                          errors.phone ? 'border-[#651D32]' : 'border-[var(--color-border-light)]'
                        }`}
                      />
                      {errors.phone && (
                        <p id="phone-error" role="alert" className="mt-1.5 text-xs text-[#651D32]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-[#101010]">
                      Email Address <span className="font-normal text-[#77716A]">(Optional)</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={formValues.email}
                      onChange={handleFieldChange}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      className={`${inputBaseClass} ${
                        errors.email ? 'border-[#651D32]' : 'border-[var(--color-border-light)]'
                      }`}
                    />
                    {errors.email && (
                      <p id="email-error" role="alert" className="mt-1.5 text-xs text-[#651D32]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </fieldset>

                {/* Event Information */}
                <fieldset className="space-y-5 border-t border-[var(--color-border-light)] pt-6">
                  <legend className="text-xs font-semibold tracking-[0.2em] text-[#651D32] uppercase">
                    Event Information
                  </legend>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="eventType" className="block text-xs font-semibold text-[#101010]">
                        Event Type <span className="text-[#651D32]">*</span>
                      </label>
                      <select
                        id="eventType"
                        name="eventType"
                        required
                        value={formValues.eventType}
                        onChange={handleFieldChange}
                        aria-invalid={Boolean(errors.eventType)}
                        aria-describedby={errors.eventType ? 'eventType-error' : undefined}
                        className={`${inputBaseClass} ${
                          errors.eventType ? 'border-[#651D32]' : 'border-[var(--color-border-light)]'
                        }`}
                      >
                        <option value="">Select an occasion</option>
                        {EVENT_TYPE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.eventType && (
                        <p id="eventType-error" role="alert" className="mt-1.5 text-xs text-[#651D32]">
                          {errors.eventType}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="eventDate" className="block text-xs font-semibold text-[#101010]">
                        Event Date <span className="font-normal text-[#77716A]">(Optional)</span>
                      </label>
                      <input
                        id="eventDate"
                        name="eventDate"
                        type="date"
                        value={formValues.eventDate}
                        onChange={handleFieldChange}
                        className={`${inputBaseClass} border-[var(--color-border-light)]`}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="eventLocation"
                      className="block text-xs font-semibold text-[#101010]"
                    >
                      Event Location <span className="font-normal text-[#77716A]">(Optional)</span>
                    </label>
                    <input
                      id="eventLocation"
                      name="eventLocation"
                      type="text"
                      value={formValues.eventLocation}
                      onChange={handleFieldChange}
                      placeholder="City, venue, or hall name"
                      className={`${inputBaseClass} border-[var(--color-border-light)]`}
                    />
                  </div>
                </fieldset>

                {/* Service Requirements */}
                <fieldset className="space-y-4 border-t border-[var(--color-border-light)] pt-6">
                  <legend className="text-xs font-semibold tracking-[0.2em] text-[#651D32] uppercase">
                    Service Requirements
                  </legend>

                  <div>
                    <p className="text-xs font-semibold text-[#101010]">
                      Services Interested In{' '}
                      <span className="font-normal text-[#77716A]">(Select all that apply)</span>
                    </p>
                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                      {SERVICE_OPTIONS.map((service) => {
                        const checked = formValues.services.includes(service);
                        return (
                          <button
                            key={service}
                            type="button"
                            onClick={() => handleServiceToggle(service)}
                            aria-pressed={checked}
                            className={[
                              'flex cursor-pointer items-center gap-2.5 rounded-sm border px-3 py-2.5 text-left text-xs transition-colors duration-150',
                              checked
                                ? 'border-[#C6A15B] bg-[#101010] text-[#F7F3EB]'
                                : 'border-[var(--color-border-light)] bg-[#efe8da]/45 text-[#101010] hover:border-[#C6A15B]',
                            ].join(' ')}
                          >
                            <span
                              className={[
                                'inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] border',
                                checked
                                  ? 'border-[#C6A15B] bg-[#C6A15B] text-[#101010]'
                                  : 'border-[#77716A]/50 bg-white',
                              ].join(' ')}
                            >
                              {checked && <Check size={11} strokeWidth={3} aria-hidden="true" />}
                            </span>
                            <span>{service}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-2">
                    <label htmlFor="message" className="block text-xs font-semibold text-[#101010]">
                      Additional Message{' '}
                      <span className="font-normal text-[#77716A]">(Optional)</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formValues.message}
                      onChange={handleFieldChange}
                      placeholder="Share ceremony schedule, number of days, or any special requests"
                      className={`${inputBaseClass} border-[var(--color-border-light)]`}
                    />
                  </div>
                </fieldset>

                <div className="border-t border-[var(--color-border-light)] pt-6">
                  <Button type="submit" variant="primary" size="lg" fullWidth>
                    <Send size={15} aria-hidden="true" />
                    <span>Continue to WhatsApp Enquiry</span>
                  </Button>
                </div>

                {submittedWhatsAppUrl && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="rounded-sm border border-[#C6A15B] bg-[#efe8da] p-5 text-sm text-[#101010]"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        size={19}
                        className="mt-0.5 shrink-0 text-[#651D32]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-medium">
                          WhatsApp has opened with your enquiry. Please review the details and press
                          Send to contact UK Photography.
                        </p>
                        <a
                          href={submittedWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#651D32] uppercase underline underline-offset-4 hover:text-[#101010]"
                        >
                          <span>Open WhatsApp Again</span>
                          <ExternalLink size={12} aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 5 – Google Maps Location */}
      <section className="section-band-ivory section-shell border-b border-[var(--color-border-light)]">
        <div className="container-studio">
          <Reveal>
            <div className="grid items-center gap-8 rounded-sm border border-[var(--color-border-gold)] bg-[#fbf8f2] p-6 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="eyebrow">Studio Location</span>
                <h2 className="section-heading mt-3">Find Our Studio.</h2>
                <div className="section-rule mt-4" aria-hidden="true" />
                <p className="mt-5 text-base font-medium text-[#101010]">{STUDIO_ADDRESS}</p>
                <p className="body-muted mt-3 max-w-xl text-sm">
                  Open the address in Google Maps to view directions and nearby landmarks along M.G.
                  Road, Mangalore.
                </p>
                <div className="mt-7">
                  <Button
                    href={GOOGLE_MAPS_SEARCH_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    surface="light"
                  >
                    <MapPin size={15} aria-hidden="true" />
                    <span>Open in Google Maps</span>
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="flex flex-col items-center justify-center rounded-sm border border-dashed border-[var(--color-border-gold)] bg-[#efe8da]/60 p-8 text-center">
                  <MapPin size={28} className="text-[#651D32]" aria-hidden="true" />
                  <p className="mt-3 font-[family-name:var(--font-heading)] text-xl font-semibold text-[#101010]">
                    UK Photography
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#77716A]">
                    Besant Complex, M.G. Road
                    <br />
                    Mangalore – 575003, Karnataka
                  </p>
                  <a
                    href={GOOGLE_MAPS_SEARCH_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-[#651D32] uppercase underline underline-offset-4 hover:text-[#101010]"
                  >
                    <span>Get Directions</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 6 – WhatsApp CTA */}
      <section className="section-band-surface section-shell-compact border-b border-[var(--color-border-light)]">
        <div className="container-narrow text-center">
          <Reveal>
            <span className="eyebrow">Direct Message</span>
            <h2 className="subsection-heading mt-3 text-[#101010]">
              Prefer a Quick Conversation?
            </h2>
            <p className="body-muted mx-auto mt-3 max-w-xl">
              Connect with UK Photography on WhatsApp to discuss your upcoming celebration.
            </p>
            <div className="mt-7">
              <Button
                href={STUDIO_WHATSAPP_BASE}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="lg"
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 7 – Final CTA */}
      <section className="section-band-dark section-shell border-t border-[#651D32]">
        <div className="container-narrow text-center">
          <Reveal>
            <span className="eyebrow-gold">UK Photography</span>
            <h2 className="display-title mt-4 text-[#F7F3EB]">
              Your Celebration. Our Camera. A Lifetime of Memories.
            </h2>
            <p className="body-lead mx-auto mt-5 text-[#b9b1a6]">
              Let&apos;s discuss how we can capture the moments that matter most.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Button to="/portfolio" variant="primary" size="lg" fullWidth>
                Explore Portfolio
              </Button>
              <Button to="/services" variant="secondary" surface="dark" size="lg" fullWidth>
                View Services
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
