import React from 'react';

const LOOM_PILLARS = [
  {
    title: 'Sourced from the loom',
    body: 'Sarees arrive straight from master weavers along the Vaigai basin in Madurai, Kanchipuram and Varanasi — paid fairly the day the piece leaves the loom.',
  },
  {
    title: 'Checked by hand',
    body: 'Every fold is inspected for zari purity, colour fastness, tassel knotting and exact 5.5m drape length before it is photographed.',
  },
  {
    title: 'Sent ready to wear',
    body: 'Muslin-wrapped gift packing, free shipping above ₹1,499, cash on delivery across India and a 7-day size exchange.',
  },
];

export const LoomProvenanceCard: React.FC = () => {
  return (
    <section className="container-vb mt-16">
      <div className="soft-card rounded-[28px] p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div>
            <h2 className="font-serif-ed text-[34px] sm:text-[42px] font-medium leading-[1.1] text-[var(--brand)]">
              From the loom to your wardrobe
            </h2>
            <div className="gold-dots" aria-hidden="true">
              {Array.from({ length: 12 }).map((_, i) => (
                <span key={i} />
              ))}
            </div>
          </div>

          <div className="space-y-5">
            {LOOM_PILLARS.map((pillar) => (
              <div key={pillar.title}>
                <h3 className="text-[15px] font-semibold text-[var(--ink)]">{pillar.title}</h3>
                <p className="mt-1 text-[14.5px] leading-[1.65] text-[var(--muted)]">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[4/4.3] rounded-[22px] overflow-hidden bg-[var(--cream)] border border-[var(--soft-line)]">
            <img
              src="/images/saree-kumkum.jpg"
              alt="Handwoven Madurai kumkum tissue silk saree"
              loading="lazy"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
