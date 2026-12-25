import { useEffect, useState } from 'react';
import { Icon, WhatsAppIcon } from './Icon';
import { Reveal } from './SmartImage';
import { useSite } from './SiteContext';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d][\d\s()-]{6,20}$/;

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  service: '',
  message: ''
};

export default function Contact() {
  const { settings, lang, content, buildWhatsAppUrl, selectedService, setSelectedService } = useSite();
  const { contact, services, common } = content;
  const { form } = contact;

  const [values, setValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', message: string, whatsappUrl?: string }

  const endpoint = (settings.contact?.contactFormEndpoint || '').trim();
  const hasEndpoint = endpoint.length > 0;
  const phone = (settings.contact?.phone || '').trim();
  const phoneHref = settings.contact?.phoneHref || (phone ? `tel:${phone}` : '');
  const email = (settings.contact?.email || '').trim();
  const locationText =
    typeof settings.contact?.location === 'object'
      ? (settings.contact.location?.[lang] || '').trim()
      : String(settings.contact?.location || '').trim();
  const directWhatsappUrl = buildWhatsAppUrl();

  // Auto-select service when triggered from Services section
  useEffect(() => {
    if (selectedService) {
      setValues((prev) => ({ ...prev, service: selectedService }));
      setErrors((prev) => ({ ...prev, service: undefined }));
      setSelectedService('');
    }
  }, [selectedService, setSelectedService]);

  const validate = () => {
    const nextErrors = {};
    const nameTrim = values.name.trim();
    const emailTrim = values.email.trim();
    const phoneTrim = values.phone.trim();
    const messageTrim = values.message.trim();

    if (!nameTrim) {
      nextErrors.name = form.errors.nameRequired;
    } else if (nameTrim.length < 2) {
      nextErrors.name = form.errors.nameShort;
    }

    if (emailTrim && !EMAIL_REGEX.test(emailTrim)) {
      nextErrors.email = form.errors.emailInvalid;
    }

    if (!phoneTrim) {
      nextErrors.phone = form.errors.phoneRequired;
    } else if (!PHONE_REGEX.test(phoneTrim)) {
      nextErrors.phone = form.errors.phoneInvalid;
    }

    if (!values.service) {
      nextErrors.service = form.errors.serviceRequired;
    }

    if (!messageTrim) {
      nextErrors.message = form.errors.messageRequired;
    } else if (messageTrim.length < 10) {
      nextErrors.message = form.errors.messageShort;
    }

    return nextErrors;
  };

  const getSelectedServiceLabel = () => {
    if (values.service === 'other') return form.serviceOther;
    const match = (services.items || []).find((item) => item.id === values.service);
    return match ? match.title : values.service;
  };

  const composeWhatsAppMessage = () => {
    const lines = [
      form.whatsappMessageHeader,
      '',
      `${form.whatsappFieldName}: ${values.name.trim()}`,
      `${form.whatsappFieldPhone}: ${values.phone.trim()}`,
      ...(values.email.trim() ? [`${form.whatsappFieldEmail}: ${values.email.trim()}`] : []),
      `${form.whatsappFieldService}: ${getSelectedServiceLabel()}`,
      `${form.whatsappFieldMessage}: ${values.message.trim()}`
    ];
    return lines.join('\n');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status) setStatus(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus(null);
      return;
    }

    setErrors({});

    if (hasEndpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            phone: values.phone.trim(),
            service: getSelectedServiceLabel(),
            message: values.message.trim(),
            language: lang
          })
        });
        if (!res.ok) throw new Error('Request failed');
        setStatus({ type: 'success', message: form.successEndpoint });
        setValues(INITIAL_FORM);
      } catch {
        setStatus({
          type: 'error',
          message: form.errorEndpoint,
          whatsappUrl: buildWhatsAppUrl(composeWhatsAppMessage())
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Honest WhatsApp-based fallback when no backend endpoint is configured
    const composedUrl = buildWhatsAppUrl(composeWhatsAppMessage());
    if (composedUrl) {
      window.open(composedUrl, '_blank', 'noopener,noreferrer');
    }
    setStatus({
      type: 'success',
      message: form.successWhatsapp,
      whatsappUrl: composedUrl
    });
  };

  return (
    <section id="contact" className="section section-surface">
      <div className="container">
        <Reveal className="section-header center">
          {contact.eyebrow && (
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              {contact.eyebrow}
            </span>
          )}
          <h2 className="section-title">{contact.title}</h2>
          <p className="section-subtitle">{contact.subtitle}</p>
        </Reveal>

        <div className="contact-grid">
          <Reveal className="contact-info-card">
            <h3>{contact.infoTitle}</h3>
            <p className="contact-info-note">{contact.availabilityNote}</p>

            <div className="contact-method-list">
              {phone && (
                <a href={phoneHref} className="contact-method">
                  <span className="contact-method-icon">
                    <Icon name="phone" size={20} />
                  </span>
                  <span>
                    <span className="contact-method-label">{contact.phoneLabel}</span>
                    <span className="contact-method-value ltr-value">{phone}</span>
                  </span>
                </a>
              )}

              {directWhatsappUrl && (
                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-method"
                >
                  <span className="contact-method-icon">
                    <WhatsAppIcon size={20} />
                  </span>
                  <span>
                    <span className="contact-method-label">{contact.whatsappLabel}</span>
                    <span className="contact-method-value ltr-value">
                      +{settings.contact.whatsappNumber}
                    </span>
                  </span>
                </a>
              )}

              {email && (
                <a href={`mailto:${email}`} className="contact-method">
                  <span className="contact-method-icon">
                    <Icon name="mail" size={20} />
                  </span>
                  <span>
                    <span className="contact-method-label">{contact.emailLabel}</span>
                    <span className="contact-method-value ltr-value">{email}</span>
                  </span>
                </a>
              )}

              {locationText && (
                <div className="contact-method">
                  <span className="contact-method-icon">
                    <Icon name="map-pin" size={20} />
                  </span>
                  <span>
                    <span className="contact-method-label">{contact.locationLabel}</span>
                    <span className="contact-method-value">{locationText}</span>
                  </span>
                </div>
              )}
            </div>

            {directWhatsappUrl && (
              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-mint btn-full"
                style={{ position: 'relative', zIndex: 1 }}
              >
                <WhatsAppIcon size={18} />
                <span>{contact.whatsappCta}</span>
              </a>
            )}
          </Reveal>

          <Reveal className="contact-form-card" delay={1}>
            <h3>{form.title}</h3>
            <p className="contact-form-sub">{form.subtitle}</p>

            {!hasEndpoint && (
              <div className="form-notice" role="note">
                <Icon name="info" size={18} />
                <span>{form.noBackendNotice}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className={`form-field ${errors.name ? 'has-error' : ''}`}>
                  <label htmlFor="contact-name">{form.nameLabel}</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={values.name}
                    onChange={handleChange}
                    placeholder={form.namePlaceholder}
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                  />
                  {errors.name && (
                    <span id="error-name" className="field-error" role="alert">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className={`form-field ${errors.phone ? 'has-error' : ''}`}>
                  <label htmlFor="contact-phone">{form.phoneLabel}</label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    dir="ltr"
                    value={values.phone}
                    onChange={handleChange}
                    placeholder={form.phonePlaceholder}
                    autoComplete="tel"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'error-phone' : undefined}
                  />
                  {errors.phone && (
                    <span id="error-phone" className="field-error" role="alert">
                      {errors.phone}
                    </span>
                  )}
                </div>

                <div className={`form-field ${errors.email ? 'has-error' : ''}`}>
                  <label htmlFor="contact-email">{form.emailLabel}</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    dir="ltr"
                    value={values.email}
                    onChange={handleChange}
                    placeholder={form.emailPlaceholder}
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                  />
                  {errors.email && (
                    <span id="error-email" className="field-error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className={`form-field ${errors.service ? 'has-error' : ''}`}>
                  <label htmlFor="contact-service">{form.serviceLabel}</label>
                  <select
                    id="contact-service"
                    name="service"
                    value={values.service}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={errors.service ? 'error-service' : undefined}
                  >
                    <option value="">{form.servicePlaceholder}</option>
                    {(services.items || []).map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.title}
                      </option>
                    ))}
                    <option value="other">{form.serviceOther}</option>
                  </select>
                  {errors.service && (
                    <span id="error-service" className="field-error" role="alert">
                      {errors.service}
                    </span>
                  )}
                </div>

                <div className={`form-field full ${errors.message ? 'has-error' : ''}`}>
                  <label htmlFor="contact-message">{form.messageLabel}</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={values.message}
                    onChange={handleChange}
                    placeholder={form.messagePlaceholder}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                  />
                  {errors.message && (
                    <span id="error-message" className="field-error" role="alert">
                      {errors.message}
                    </span>
                  )}
                </div>
              </div>

              {status && (
                <div className={`form-status ${status.type}`} role="status">
                  <span>{status.message}</span>
                  {status.whatsappUrl && (
                    <a
                      href={status.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                      style={{ alignSelf: 'flex-start' }}
                    >
                      <WhatsAppIcon size={16} />
                      <span>{common.whatsappChat}</span>
                    </a>
                  )}
                </div>
              )}

              <div className="form-submit-row">
                <button
                  type="submit"
                  className="btn btn-primary btn-lg btn-full"
                  disabled={submitting}
                >
                  {hasEndpoint ? (
                    <Icon name="send" size={18} />
                  ) : (
                    <WhatsAppIcon size={18} />
                  )}
                  <span>
                    {submitting
                      ? form.sending
                      : hasEndpoint
                        ? form.submitEndpoint
                        : form.submitWhatsapp}
                  </span>
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
