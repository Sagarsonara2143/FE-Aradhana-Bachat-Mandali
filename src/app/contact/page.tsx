import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { ContactForm } from "@/components/forms/ContactForm";
import { T } from "@/components/common/T";
import { SITE } from "@/constants/site";
import type { MessageKey } from "@/constants/i18n";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the Aaradhana Bachat team. Find our address and phone number, or send us an enquiry.",
};

type Detail = { icon: typeof MapPin; labelKey: MessageKey; value: string; href?: string };

const DETAILS: Detail[] = [
  { icon: MapPin, labelKey: "contact.address", value: SITE.address },
  { icon: Phone, labelKey: "contact.phone", value: SITE.phone, href: `tel:${SITE.phoneTel}` },
  ...(SITE.email
    ? [
        {
          icon: Mail,
          labelKey: "contact.email" as MessageKey,
          value: SITE.email,
          href: `mailto:${SITE.email}`,
        },
      ]
    : []),
  ...(SITE.officeHours
    ? [{ icon: Clock, labelKey: "contact.hours" as MessageKey, value: SITE.officeHours }]
    : []),
];

export default function ContactPage() {
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`;

  return (
    <main>
      <PageHeader
        eyebrow={<T k="ph.contact.eyebrow" />}
        title={<T k="ph.contact.title" />}
        description={<T k="ph.contact.desc" />}
      />

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          {/* Contact details */}
          <div>
            <h2 className="text-3xl">
              <T k="contact.getInTouch" />
            </h2>
            <ul className="mt-6 space-y-4">
              {DETAILS.map((detail) => (
                <li key={detail.labelKey} className="flex items-start gap-3">
                  <span className="bg-primary-50 text-primary-800 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
                    <detail.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-primary-900 text-sm font-medium">
                      <T k={detail.labelKey} />
                    </p>
                    {detail.href ? (
                      <a
                        href={detail.href}
                        className="hover:text-primary-800 text-sm text-slate-600"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <p className="text-sm text-slate-600">{detail.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-primary-100 mt-8 overflow-hidden rounded-2xl border">
              <iframe
                src={mapSrc}
                title="Our location on Google Maps"
                width="100%"
                height="300"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block"
              />
            </div>
          </div>

          {/* Enquiry form */}
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
