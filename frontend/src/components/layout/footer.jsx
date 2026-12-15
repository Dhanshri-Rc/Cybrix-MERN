import Link from "@/compat/link";
import { Logo } from "@/components/icons";

import {
  Mail,
  MapPin,
  Phone,
  Linkedin,
  Youtube,
  Facebook,
  Instagram,
} from "lucide-react";

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/contact-us", label: "Contact Us" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/conference/faq", label: "FAQ" },
  { href: "/internship", label: "Internship" },
];

const serviceLinks = [
  { href: "/publications", label: "Publications" },
  { href: "/conference", label: "Conferences" },
  { href: "/ipr-services", label: "IPR Services" },
  { href: "/research-support", label: "Research Support" },
  { href: "/submit-journal", label: "Submit Article" },
];

const socialLinks = [
  {
    href: import.meta.env.VITE_LINKEDIN || "",
    icon: Linkedin,
    label: "LinkedIn",
  },
  {
    href: import.meta.env.VITE_FACEBOOK || "",
    icon: Facebook,
    label: "Facebook",
  },
  {
    href: import.meta.env.VITE_INSTAGRAM || "",
    icon: Instagram,
    label: "Instagram",
  },
  {
    href: import.meta.env.VITE_YOUTUBE || "",
    icon: Youtube,
    label: "YouTube",
  },
];

const contactEmail = import.meta.env.VITE_CONTACT_EMAIL;

const address =
  "202-Cybrix, Planet Apartment, Omkar Nagar, Nagpur, Maharashtra 440027, India";

const Footer = () => {
  return (
    <footer
      className="w-full text-white"
      style={{ backgroundColor: "#10343A" }}
    >
      <div className="container mx-auto px-5 pt-10 md:px-8 md:pt-10">

        {/* MAIN FOOTER - FOUR COLUMNS */}

        <div className="grid grid-cols-1 items-start gap-8 pb-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-10">

          {/* COLUMN 1 - CONTACT INFORMATION */}

          <div>
            <Link
              href="/"
              className="mb-4 inline-flex items-center gap-2"
            >
              <Logo className="h-11 w-11" />

              <span className="text-2xl font-bold text-white">
                Cybrix
              </span>
            </Link>

            <div className="space-y-2.5 text-[12.5px] text-white/75">

              <div className="flex items-start gap-3">

                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#2DD4BF]" />

                <p className="max-w-sm leading-6">
                  {address}
                </p>

              </div>

              <div className="flex items-center gap-3">

                <Phone className="h-4 w-4 shrink-0 text-[#2DD4BF]" />

                <a
                  href="tel:+917020095748"
                  className="transition-colors duration-300 hover:text-[#2DD4BF]"
                >
                  +91 7020095748
                </a>

              </div>

              <div className="flex items-center gap-3">

                <Mail className="h-4 w-4 shrink-0 text-[#2DD4BF]" />

                {contactEmail ? (
                  <a
                    href={`mailto:${contactEmail}`}
                    className="break-all transition-colors duration-300 hover:text-[#2DD4BF]"
                  >
                    {contactEmail}
                  </a>
                ) : (
                  <Link
                    href="/contact-us"
                    className="hover:text-[#2DD4BF]"
                  >
                    Contact Us
                  </Link>
                )}

              </div>

            </div>
          </div>


          {/* COLUMN 2 - QUICK LINKS */}

          <div>

            <h3 className="text-lg font-semibold text-white">
              Quick Links
            </h3>

            <div className="mb-2 mt-2 h-[2px] w-9 bg-[#2DD4BF]" />

            <ul className="space-y-1">

              {quickLinks.map((link) => (
                <li key={link.label}>

                  <Link
                    href={link.href}
                    className="inline-block text-[13px] text-white/75 transition-all duration-300 hover:translate-x-1 hover:text-[#2DD4BF]"
                  >
                    {link.label}
                  </Link>

                </li>
              ))}

            </ul>

          </div>


          {/* COLUMN 3 - EXPLORE */}

          <div>

            <h3 className="text-lg font-semibold text-white">
              Explore
            </h3>

            <div className="mb-2 mt-2 h-[2px] w-9 bg-[#2DD4BF]" />

            <ul className="space-y-1">

              {serviceLinks.map((link) => (
                <li key={link.label}>

                  <Link
                    href={link.href}
                    className="inline-block text-[13px] text-white/75 transition-all duration-300 hover:translate-x-1 hover:text-[#2DD4BF]"
                  >
                    {link.label}
                  </Link>

                </li>
              ))}

            </ul>

          </div>


          {/* COLUMN 4 - FOLLOW US */}

          <div>

            <h3 className="text-lg font-semibold text-white">
              Follow Us
            </h3>

            <div className="mb-2 mt-2 h-[2px] w-9 bg-[#2DD4BF]" />

            <div className="flex flex-wrap items-center gap-3">

              {socialLinks
                .filter((link) => link.href)
                .map((link) => (

                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    title={link.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-[#2DD4BF] hover:bg-[#0D9488] hover:shadow-lg"
                  >

                    <link.icon className="h-[18px] w-[18px]" />

                  </a>

                ))}

            </div>

          </div>

        </div>


        {/* GOOGLE MAP SECTION */}

        <div className="border-t border-white/15 py-8 text-center">

          <h3 className="text-lg font-semibold text-white">
            Our Location
          </h3>

          <div className="mx-auto mb-6 mt-2 h-[2px] w-10 bg-[#2DD4BF]" />

          <div className="mx-auto h-[230px] w-full max-w-[850px] overflow-hidden rounded-lg border border-white/10 md:h-[280px]">

            <iframe
              title="Cybrix Office Location"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(address)}&z=16&output=embed`}
              className="block h-full w-full"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />

          </div>

        </div>


        {/* COPYRIGHT SECTION */}

        <div className="border-t border-white/15 py-5 text-center">

          <p className="text-xs tracking-wide text-white/70">

            &copy; {new Date().getFullYear()} Cybrix.
            All rights reserved.

          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;