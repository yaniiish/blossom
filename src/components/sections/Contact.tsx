"use client";

import { useState } from "react";
import { site } from "@/data/site";
import { HoverTitle } from "@/components/ui/HoverTitle";

interface FormValues {
  name: string;
  email: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMPTY: FormValues = { name: "", email: "", message: "" };

export function Contact() {
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [errors, setErrors] = useState<FormErrors>({});
  const [sent, setSent] = useState(false);

  const update =
    (field: keyof FormValues) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((v) => ({ ...v, [field]: e.target.value }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  const validate = (): FormErrors => {
    const e: FormErrors = {};
    if (!values.name.trim()) e.name = "Merci d'indiquer votre nom.";
    if (!values.email.trim()) e.email = "Merci d'indiquer votre email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "Cet email ne semble pas valide.";
    if (!values.message.trim()) e.message = "Merci d'écrire un message.";
    return e;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length === 0) {
      setSent(true);
      setValues(EMPTY);
    }
  };

  return (
    <section id="contact" className="bg-teal py-16 text-cream sm:py-24">
      <div className="container-blossom">
        <div className="text-center">
          <HoverTitle as="h2" className="text-cream">
            Contact
          </HoverTitle>
          <p className="mx-auto mt-4 max-w-2xl font-body text-cream/85">
            Venez nous voir, appelez-nous ou écrivez-nous. Nous serons ravis de vous accueillir.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Infos + carte */}
          <div>
            <ul className="space-y-4 font-body text-cream/90">
              <li className="flex items-start gap-3">
                <span aria-hidden="true">📍</span>
                <span>{site.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <span aria-hidden="true">🕒</span>
                <span>
                  {site.hours.map((h) => (
                    <span key={h.days} className="block">
                      {h.days} : {h.time}
                    </span>
                  ))}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span aria-hidden="true">☎</span>
                <a
                  href={site.phoneHref}
                  className="transition-colors duration-200 hover:text-mustard"
                >
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span aria-hidden="true">📷</span>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-200 hover:text-mustard"
                >
                  {site.instagramHandle}
                </a>
              </li>
            </ul>

            <div className="mt-6 overflow-hidden rounded-card shadow-card-hover">
              <iframe
                title="Carte Google Maps vers Blossom, 9 rue Gémare à Caen"
                src={site.google.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-64 w-full border-0 sm:h-72"
              />
            </div>
          </div>

          {/* Formulaire */}
          <div className="rounded-card bg-off-white p-6 text-ink shadow-card-hover sm:p-8">
            {sent ? (
              <div role="status" aria-live="polite" className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-pill bg-pine/10 text-2xl text-pine">
                  ✓
                </div>
                <h3 className="text-pine">Message envoyé</h3>
                <p className="mt-3 font-body text-ink-soft">
                  Merci, nous revenons vers vous au plus vite.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="nav-underline mt-6 font-body font-medium text-pine hover:text-terracotta"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-5">
                <Field
                  id="contact-name"
                  label="Nom"
                  value={values.name}
                  onChange={update("name")}
                  error={errors.name}
                  autoComplete="name"
                />
                <Field
                  id="contact-email"
                  label="Email"
                  type="email"
                  value={values.email}
                  onChange={update("email")}
                  error={errors.email}
                  autoComplete="email"
                />
                <Field
                  id="contact-message"
                  label="Message"
                  as="textarea"
                  value={values.message}
                  onChange={update("message")}
                  error={errors.message}
                />
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-pill bg-terracotta px-7 py-3.5 font-body text-base font-bold text-off-white shadow-card transition-all duration-200 ease-smooth hover:-translate-y-0.5 hover:bg-terracotta-deep hover:shadow-cta-hover active:translate-y-0 focus-visible:outline-2 focus-visible:outline-pine focus-visible:outline-offset-2 sm:w-auto"
                >
                  Envoyer
                </button>
                <p className="font-body text-xs text-ink-soft">
                  Formulaire de démonstration.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  as = "input",
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  error?: string;
  type?: string;
  as?: "input" | "textarea";
  autoComplete?: string;
}) {
  const errorId = `${id}-error`;
  const fieldClasses = `w-full rounded-field border bg-off-white px-3.5 py-3 font-body text-ink transition-shadow duration-200 placeholder:text-ink-soft/60 focus:outline-none focus:ring-[3px] focus:ring-pine/15 ${
    error ? "border-terracotta-deep" : "border-sand focus:border-pine"
  }`;

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-body text-sm text-ink-soft">
        {label}
      </label>
      {as === "textarea" ? (
        <textarea
          id={id}
          value={value}
          onChange={onChange}
          rows={4}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className={`${fieldClasses} resize-y`}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className={fieldClasses}
        />
      )}
      {error && (
        <p id={errorId} className="mt-1.5 font-body text-sm text-terracotta-deep">
          {error}
        </p>
      )}
    </div>
  );
}
