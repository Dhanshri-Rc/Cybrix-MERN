import React from "react";

import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowUpRight,
  MessageSquare,
} from "lucide-react";

import ContactForm from "@/components/forms/contact-form";
import Image from "@/compat/image";
import hero from "../../public/contact-hero.png";

export const metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the Cybrix team. Contact us via our form, email, or phone for support, questions, or partnership inquiries.",
  keywords: [
    "contact",
    "support",
    "inquiry",
    "email",
    "phone number",
    "address",
  ],
};

// Contact Information

const contactEmail = import.meta.env.VITE_CONTACT_EMAIL;

const contactPhone = "+91-7020095748";

const officeAddress =
  "202-Cybrix, Planet Apartment, Jaywant Nagar, Omkar Nagar, Nagpur, Maharashtra 440027";

const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  officeAddress
)}`;

export default function ContactUsPage() {
  return (
    <div className="overflow-hidden bg-white text-[#10343A]">

      {/* =====================================
                   HERO SECTION
      ===================================== */}

      <section className="relative flex min-h-[320px] w-full items-center justify-center overflow-hidden bg-[#10343A] px-5 py-16 text-center md:min-h-[380px] md:py-20">

        {/* Background Image */}

        <Image
          src={hero}
          alt="Professional team collaboration"
          fill
          priority
          className="object-cover object-center"
        />

        {/* Background Overlay */}

        <div className="absolute inset-0 bg-[#092F35]/60" />

        {/* Hero Content */}

        <div className="relative z-10 mx-auto w-full max-w-4xl">

          <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">

            Get in{" "}

            <span className="text-[#86E8CC]">
              Touch
            </span>

          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/95 md:text-lg">

            We'd love to hear from you. Whether you have a
            question, feedback, or need support, our team
            is ready to help.

          </p>

        </div>

      </section>

      {/* =====================================
                 CONTACT SECTION
      ===================================== */}

      <section className="relative w-full bg-[#F5F9F8] py-12 md:py-16 lg:py-20">

        <div className="mx-auto max-w-6xl px-5 sm:px-8">

          {/* Main Contact Container */}

          <div className="grid items-stretch overflow-hidden rounded-2xl border border-[#E0EBE8] bg-white shadow-[0_10px_45px_rgba(16,52,58,0.08)] lg:grid-cols-[40%_60%]">

            {/* =====================================
                 LEFT CONTACT INFORMATION
            ===================================== */}

            <div className="relative isolate flex min-w-0 flex-col overflow-hidden bg-[#10343A] p-6 sm:p-9 lg:p-10">

              {/* Decorative Background */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-32 -right-32 -z-10 h-80 w-80 rounded-full border-[45px] border-[#2BC4A4]/10"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -right-16 -z-10 h-48 w-48 rounded-full bg-[#2BC4A4]/10"
              />

              {/* Heading */}

              <div>

                <div className="mb-4 flex items-center gap-3">

                  <span className="h-[2px] w-8 bg-[#86E8CC]" />

                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#86E8CC]">

                    Contact Details

                  </span>

                </div>

                <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">

                  Let's Connect

                </h2>

                <p className="mt-4 text-sm leading-7 text-[#C6DEDA] md:text-base">

                  Reach out to our team for conference enquiries,
                  publication assistance, research support or
                  institutional partnerships.

                </p>

              </div>

              {/* Contact Information */}

              <div className="mt-9 space-y-7">

                {/* Email */}

                <div className="group flex items-start gap-4">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-[#86E8CC] transition-all duration-300 group-hover:bg-[#86E8CC] group-hover:text-[#10343A]">

                    <Mail
                      size={21}
                      strokeWidth={1.8}
                    />

                  </div>

                  <div className="min-w-0">

                    <h3 className="mb-1.5 text-base font-semibold text-white">

                      Email Us

                    </h3>

                    <p className="mb-1 text-sm text-[#B9D1CE]">

                      General &amp; Support Enquiries

                    </p>

                    <a
                      href={
                        contactEmail
                          ? `mailto:${contactEmail}`
                          : "#contact-form"
                      }
                      className="text-sm leading-6 text-[#86E8CC] transition-colors [overflow-wrap:anywhere] hover:text-white hover:underline"
                    >

                      {contactEmail || "Use our contact form"}

                    </a>

                  </div>

                </div>

                {/* Divider */}

                <div className="h-px w-full bg-white/10" />

                {/* Phone */}

                <div className="group flex items-start gap-4">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-[#86E8CC] transition-all duration-300 group-hover:bg-[#86E8CC] group-hover:text-[#10343A]">

                    <Phone
                      size={21}
                      strokeWidth={1.8}
                    />

                  </div>

                  <div className="min-w-0">

                    <h3 className="mb-1.5 text-base font-semibold text-white">

                      Call Us

                    </h3>

                    <a
                      href={`tel:${contactPhone.replace(/-/g, "")}`}
                      className="text-base font-medium text-[#86E8CC] transition-colors hover:text-white hover:underline"
                    >

                      {contactPhone}

                    </a>

                    <div className="mt-2 flex items-center gap-2 text-sm text-[#B9D1CE]">

                      <Clock size={14} />

                      <span>
                        Mon–Fri, 9 AM–5 PM EST
                      </span>

                    </div>

                  </div>

                </div>

                {/* Divider */}

                <div className="h-px w-full bg-white/10" />

                {/* Office Address */}

                <div className="group flex items-start gap-4">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-[#86E8CC] transition-all duration-300 group-hover:bg-[#86E8CC] group-hover:text-[#10343A]">

                    <MapPin
                      size={22}
                      strokeWidth={1.8}
                    />

                  </div>

                  <div className="min-w-0">

                    <h3 className="mb-1.5 text-base font-semibold text-white">

                      Visit Our Office

                    </h3>

                    <address className="text-sm not-italic leading-7 text-[#C6DEDA]">

                      {officeAddress}

                    </address>

                    <a
                      href={mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/map mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#86E8CC] transition-colors hover:text-white"
                    >

                      Get Directions

                      <ArrowUpRight
                        size={16}
                        className="transition-transform duration-300 group-hover/map:-translate-y-0.5 group-hover/map:translate-x-0.5"
                      />

                    </a>

                  </div>

                </div>

              </div>

            </div>

            {/* =====================================
                    RIGHT CONTACT FORM
            ===================================== */}

            <div
              id="contact-form"
              className="min-w-0 scroll-mt-28 bg-white p-6 sm:p-9 lg:p-10 xl:p-12"
            >

              {/* Form Heading */}

              <div className="mb-8">

                <div className="mb-4 flex items-center gap-2">

                  <MessageSquare
                    size={18}
                    className="text-[#087568]"
                  />

                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#087568]">

                    Enquiry Form

                  </span>

                </div>

                <h2 className="text-2xl font-bold tracking-tight text-[#10343A] sm:text-3xl">

                  Send Us a{" "}

                  <span className="text-[#087568]">
                    Message
                  </span>

                </h2>

                <p className="mt-3 text-sm leading-6 text-gray-500 md:text-base">

                  Fill out the form below and we'll get back
                  to you shortly.

                </p>

              </div>

              {/* Existing Contact Form */}

              <div
                className="
                  min-w-0

                  [&_form]:w-full

                  [&_label]:text-sm
                  [&_label]:font-semibold
                  [&_label]:text-[#10343A]

                  [&_input:not([type=checkbox])]:min-h-12
                  [&_input]:rounded-lg
                  [&_input]:border-[#D8E5E2]
                  [&_input]:bg-white
                  [&_input]:shadow-none
                  [&_input]:transition-all
                  [&_input]:duration-300

                  [&_input:focus]:border-[#087568]
                  [&_input:focus]:ring-2
                  [&_input:focus]:ring-[#087568]/10

                  [&_input::placeholder]:text-gray-400

                  [&_textarea]:min-h-[135px]
                  [&_textarea]:rounded-lg
                  [&_textarea]:border-[#D8E5E2]
                  [&_textarea]:bg-white
                  [&_textarea]:shadow-none
                  [&_textarea]:transition-all
                  [&_textarea]:duration-300

                  [&_textarea:focus]:border-[#087568]
                  [&_textarea:focus]:ring-2
                  [&_textarea:focus]:ring-[#087568]/10

                  [&_textarea::placeholder]:text-gray-400

                  [&_button[role=combobox]]:min-h-12
                  [&_button[role=combobox]]:rounded-lg
                  [&_button[role=combobox]]:border-[#D8E5E2]
                  [&_button[role=combobox]]:shadow-none

                  [&_button[type=submit]]:h-auto
                  [&_button[type=submit]]:w-fit
                  [&_button[type=submit]]:rounded-lg
                  [&_button[type=submit]]:bg-[#087568]
                  [&_button[type=submit]]:px-7
                  [&_button[type=submit]]:py-3
                  [&_button[type=submit]]:text-sm
                  [&_button[type=submit]]:font-semibold
                  [&_button[type=submit]]:text-white
                  [&_button[type=submit]]:shadow-none
                  [&_button[type=submit]]:transition-all
                  [&_button[type=submit]]:duration-300

                  [&_button[type=submit]:hover]:bg-[#10343A]
                  [&_button[type=submit]:hover]:shadow-lg

                  [&_button[type=submit]:disabled]:opacity-60
                "
              >

                <ContactForm />

              </div>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}