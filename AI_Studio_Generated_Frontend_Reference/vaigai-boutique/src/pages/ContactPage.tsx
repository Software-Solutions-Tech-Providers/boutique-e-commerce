import React from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';

export const ContactPage: React.FC = () => {
  return (
    <div className="container-vb py-12 max-w-4xl space-y-8">
      <div>
        <h1 className="font-serif-ed text-[40px] sm:text-[48px] font-medium text-[var(--ink)]">
          Contact Vaigai Boutique
        </h1>
        <p className="mt-2 text-[15.5px] text-[var(--muted)] max-w-2xl">
          Speak directly with our Madurai &amp; Chennai loom studio for weave guidance, bridal
          previews, blouse tailoring or order support.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="soft-card p-6 bg-white space-y-4">
          <h2 className="font-serif-ed text-[24px] font-medium text-[var(--ink)]">
            Customer care &amp; styling desk
          </h2>
          <div className="space-y-3 text-[14.5px] text-[var(--ink)]">
            <p className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[var(--brand)] shrink-0" />
              <a href="tel:+919840012345" className="hover:text-[var(--brand)]">
                +91 98400 12345
              </a>
            </p>
            <p className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[var(--brand)] shrink-0" />
              <a href="mailto:care@vaigaiboutique.com" className="hover:text-[var(--brand)]">
                care@vaigaiboutique.com
              </a>
            </p>
            <p className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-[var(--brand)] shrink-0" />
              <span>Monday to Saturday, 10 AM to 7 PM IST</span>
            </p>
          </div>
          <a
            href="https://wa.me/919840012345"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[var(--brand)] text-[var(--on-dark)] text-[14px] font-semibold hover:bg-[var(--brand-hover)] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Message on WhatsApp</span>
          </a>
        </div>

        <div className="soft-card p-6 bg-white space-y-4">
          <h2 className="font-serif-ed text-[24px] font-medium text-[var(--ink)]">
            Studio &amp; dispatch addresses
          </h2>
          <div className="space-y-4 text-[14px] text-[var(--muted)]">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[var(--brand)] shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-[var(--ink)]">Flagship Loom Studio (Madurai)</p>
                <p>No. 42, West Masi Street, Madurai — 625001, Tamil Nadu</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[var(--brand)] shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-[var(--ink)]">Dispatch &amp; Returns Hub (Chennai)</p>
                <p>No. 18, Valluvar Salai, Ramapuram, Chennai — 600089, Tamil Nadu</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
