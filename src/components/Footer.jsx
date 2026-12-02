import { Link } from 'react-router-dom';
import { MapPin, Phone } from 'lucide-react';
import InstagramIcon from './InstagramIcon';
import { BRAND_ASSETS, NAV_LINKS, STUDIO_CONTACT } from '../data/galleryData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-[#C6A15B]/35 bg-[#101010] text-[#F7F3EB]">
      <div className="container-studio py-14">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link to="/" className="group inline-flex items-center gap-3.5">
              <img
                src={BRAND_ASSETS.logo}
                alt={BRAND_ASSETS.logoAlt}
                width={BRAND_ASSETS.logoWidth}
                height={BRAND_ASSETS.logoHeight}
                loading="lazy"
                className="h-12 w-auto shrink-0 object-contain sm:h-14"
              />
              <span>
                <span className="block font-[family-name:var(--font-heading)] text-2xl font-semibold tracking-[0.2em] text-[#F7F3EB] transition-colors group-hover:text-[#C6A15B]">
                  UK PHOTOGRAPHY
                </span>
                <span className="mt-1 block text-[11px] font-medium tracking-[0.26em] text-[#C6A15B] uppercase">
                  South Indian Traditions
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#b9b1a6]">
              Premium South Indian Traditional Photography &amp; Videography Studio preserving
              weddings, sacred Vedic ceremonies, and timeless family milestones.
            </p>
            <div className="section-rule mt-5" aria-hidden="true" />
          </div>

          {/* Navigation Links Column */}
          <div className="md:col-span-3">
            <h2 className="font-[family-name:var(--font-body)] text-xs font-semibold tracking-[0.22em] text-[#C6A15B] uppercase">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-[#b9b1a6] transition-colors duration-200 hover:text-[#C6A15B]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Contact Column */}
          <div className="md:col-span-4">
            <h2 className="font-[family-name:var(--font-body)] text-xs font-semibold tracking-[0.22em] text-[#C6A15B] uppercase">
              Studio Contact
            </h2>
            <ul className="mt-4 space-y-3.5 text-sm text-[#b9b1a6]">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-[#C6A15B]" aria-hidden="true" />
                <span className="break-words">{STUDIO_CONTACT.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="mt-0.5 shrink-0 text-[#C6A15B]" aria-hidden="true" />
                <a
                  href={STUDIO_CONTACT.phoneHref}
                  className="text-[#F7F3EB] transition-colors duration-200 hover:text-[#C6A15B]"
                >
                  {STUDIO_CONTACT.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <InstagramIcon size={16} className="mt-0.5 shrink-0 text-[#C6A15B]" aria-hidden="true" />
                <a
                  href={STUDIO_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F7F3EB] transition-colors duration-200 hover:text-[#C6A15B]"
                >
                  {STUDIO_CONTACT.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--color-border-dark)] pt-6 text-xs text-[#b9b1a6] sm:flex-row sm:items-center">
          <p>&copy; {CURRENT_YEAR} UK Photography. All rights reserved.</p>
          <p className="tracking-[0.16em] uppercase">South Indian Traditional Studio</p>
        </div>
      </div>
    </footer>
  );
}
