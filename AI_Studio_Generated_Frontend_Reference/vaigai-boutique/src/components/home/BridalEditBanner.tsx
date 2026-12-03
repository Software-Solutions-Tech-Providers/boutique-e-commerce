import React from 'react';
import { Link } from 'react-router-dom';

export const BridalEditBanner: React.FC = () => {
  return (
    <section className="mt-16 w-full bg-[var(--wine)] text-[var(--on-dark)] overflow-hidden">
      <div className="container-vb grid grid-cols-1 lg:grid-cols-12 items-center min-h-[420px]">
        <div className="lg:col-span-6 py-12 lg:py-16 pr-0 lg:pr-8 relative z-10">
          <h2 className="font-serif-ed text-[38px] sm:text-[48px] font-medium leading-[1.08] text-[var(--on-dark)]">
            The bridal edit
          </h2>
          <p className="mt-4 text-[16px] leading-[1.65] text-[var(--on-dark)]/85 max-w-md">
            Heirloom Madurai silks and bridal trousseaus for the wedding, with a personal stylist
            who stays with you until the day.
          </p>
          <div className="mt-7">
            <Link
              to="/bridal"
              className="inline-flex items-center justify-center h-[50px] px-7 rounded-full bg-[var(--gold)] text-[#250A14] text-[15px] font-semibold hover:bg-[var(--gold-bright)] transition-colors shadow-md"
            >
              Book a styling session
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 relative h-[320px] sm:h-[400px] lg:h-[440px] -mx-4 sm:mx-0">
          <img
            src="/images/bridal-hero.jpg"
            alt="Vaigai Boutique bridal silk saree"
            loading="lazy"
            className="w-full h-full object-cover object-right lg:rounded-l-[24px]"
          />
          <div className="hidden lg:block absolute inset-y-0 left-0 w-36 bg-gradient-to-r from-[var(--wine)] to-transparent" />
        </div>
      </div>
    </section>
  );
};
