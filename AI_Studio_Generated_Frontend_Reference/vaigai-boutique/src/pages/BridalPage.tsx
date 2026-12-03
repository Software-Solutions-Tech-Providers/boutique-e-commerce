import React, { useMemo, useState } from 'react';
import { CheckCircle2, Sparkles, Video } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useUI } from '../context/UIContext';
import { ProductCard } from '../components/catalog/ProductCard';

const STEPS = [
  { num: '01', title: 'Consult', body: 'Share your wedding dates, ceremony palette and budget with our Madurai bridal stylist.' },
  { num: '02', title: 'Curate', body: 'Preview handpicked Kanchipuram silks and tissue drapes live over a 30-minute video call.' },
  { num: '03', title: 'Tailor', body: 'Measurements recorded for custom blouse stitching, tassel finishing and fall-pico.' },
  { num: '04', title: 'Deliver', body: 'Insured muslin-wrapped dispatch to your doorstep across India or worldwide.' },
];

const CHECKLIST_ITEMS = [
  'Muhurtham Kanchipuram Silk Saree',
  'Sangeet / Reception Tissue Drape',
  'Haldi Marigold Temple Silk',
  'Bridesmaid & Mother-of-Bride Sarees',
  'Custom Blouse Stitching & Fall-Pico',
];

export const BridalPage: React.FC = () => {
  const { showToast } = useUI();
  const [checkedItems, setCheckedItems] = useState<string[]>([CHECKLIST_ITEMS[0]]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const bridalProducts = useMemo(
    () => PRODUCTS.filter((p) => p.isBridal || p.occasions.includes('Wedding')).slice(0, 4),
    [],
  );

  const toggleChecklist = (item: string) => {
    setCheckedItems((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item],
    );
  };

  const handleBookSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      showToast('Enter your name and WhatsApp number to book', 'error');
      return;
    }
    setSubmitted(true);
    showToast('Styling session requested — our bridal concierge will message you shortly', 'success');
  };

  return (
    <div>
      {/* Dark Velvet Maroon Hero */}
      <section className="bg-[var(--wine)] text-[var(--on-dark)] py-16 sm:py-24 relative overflow-hidden">
        <div className="container-vb text-center max-w-3xl relative z-10">
          <h1 className="font-serif-ed text-[44px] sm:text-[62px] font-medium leading-[1.04]">
            For the day you’ll remember.
          </h1>
          <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.65] text-[var(--on-dark)]/85 max-w-xl mx-auto">
            Kanchipurams, bridal tissue silks and heirloom trousseau sets, chosen with a personal
            stylist over video call. Blouse stitching and fall-pico included.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <a
              href="#bridal-consultation"
              className="inline-flex items-center justify-center h-[50px] px-7 rounded-full bg-[var(--gold)] text-[#250A14] text-[15px] font-semibold hover:bg-[var(--gold-bright)] transition-colors"
            >
              Book a styling session
            </a>
            <a
              href="#bridal-favourites"
              className="inline-flex items-center justify-center h-[50px] px-7 rounded-full border border-white/30 text-[var(--on-dark)] text-[15px] font-semibold hover:bg-white/10 transition-colors"
            >
              See the collection
            </a>
          </div>
        </div>
      </section>

      {/* 4-Step Consultation Timeline */}
      <section className="container-vb mt-16">
        <h2 className="font-serif-ed text-[34px] sm:text-[42px] font-medium text-[var(--ink)] text-center mb-10">
          How your bridal trousseau comes together
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEPS.map((step) => (
            <div key={step.num} className="soft-card p-6 space-y-3 bg-white">
              <span className="inline-block font-display text-[13px] font-semibold tracking-[0.2em] text-[var(--gold)]">
                {step.num}
              </span>
              <h3 className="font-serif-ed text-[24px] font-medium text-[var(--ink)]">
                {step.title}
              </h3>
              <p className="text-[14px] leading-[1.6] text-[var(--muted)]">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Trousseau Checklist + Consultation Form */}
      <section id="bridal-consultation" className="container-vb mt-16">
        <div className="soft-card rounded-[28px] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-4">
            <p className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">
              <Sparkles className="w-4 h-4 text-[var(--gold)]" />
              <span>Your trousseau checklist</span>
            </p>
            <h2 className="font-serif-ed text-[32px] font-medium text-[var(--ink)] leading-tight">
              Select the ceremonies we’re dressing you for
            </h2>
            <ul className="space-y-3 pt-2">
              {CHECKLIST_ITEMS.map((item) => {
                const active = checkedItems.includes(item);
                return (
                  <li key={item}>
                    <label className="flex items-center gap-3 p-3.5 rounded-[14px] border border-[var(--line)] bg-white cursor-pointer hover:border-[var(--brand)] transition-colors">
                      <input
                        type="checkbox"
                        checked={active}
                        onChange={() => toggleChecklist(item)}
                        className="w-4 h-4 accent-[var(--brand)]"
                      />
                      <span className="text-[14.5px] font-medium text-[var(--ink)]">{item}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-6 bg-white rounded-[22px] border border-[var(--line)] p-6 sm:p-8">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-8 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[var(--ok)]" />
                <h3 className="font-serif-ed text-[28px] text-[var(--ink)]">
                  Session request received
                </h3>
                <p className="text-[14.5px] text-[var(--muted)] max-w-sm">
                  Thank you, {name}. Our Madurai bridal stylist will reach out on{' '}
                  <strong>{phone}</strong> to confirm your video preview slot.
                </p>
              </div>
            ) : (
              <form onSubmit={handleBookSession} className="space-y-4">
                <div className="flex items-center gap-2 text-[var(--brand)] font-semibold text-[14px]">
                  <Video className="w-4 h-4" />
                  <span>Book a complimentary 30-min video styling call</span>
                </div>
                <div>
                  <label htmlFor="bridal-name" className="block text-[13px] font-medium text-[var(--ink)] mb-1">
                    Bride / Patron Name
                  </label>
                  <input
                    id="bridal-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full h-11 px-4 rounded-full border border-[var(--line)] text-[14px] focus:outline-none focus:border-[var(--brand)]"
                  />
                </div>
                <div>
                  <label htmlFor="bridal-phone" className="block text-[13px] font-medium text-[var(--ink)] mb-1">
                    WhatsApp Number
                  </label>
                  <input
                    id="bridal-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98400 12345"
                    className="w-full h-11 px-4 rounded-full border border-[var(--line)] text-[14px] focus:outline-none focus:border-[var(--brand)]"
                  />
                </div>
                <div>
                  <label htmlFor="bridal-date" className="block text-[13px] font-medium text-[var(--ink)] mb-1">
                    Preferred Call Date
                  </label>
                  <input
                    id="bridal-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full h-11 px-4 rounded-full border border-[var(--line)] text-[14px] focus:outline-none focus:border-[var(--brand)]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full h-[50px] rounded-full bg-[var(--brand)] text-[var(--on-dark)] text-[15px] font-semibold hover:bg-[var(--brand-hover)] transition-colors"
                >
                  Request video consultation
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Bridal Favourites Grid */}
      <section id="bridal-favourites" className="container-vb mt-16">
        <h2 className="font-serif-ed text-[36px] font-medium text-[var(--ink)] mb-7">
          Bridal favourites
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {bridalProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};
