import React from 'react';
import { Link, useParams } from 'react-router-dom';

const POLICY_CONTENT: Record<string, { title: string; sections: { heading: string; body: string }[] }> = {
  'refund-policy': {
    title: 'Refund, Return & Exchange Policy',
    sections: [
      {
        heading: '7-Day Size & Drape Exchange',
        body: 'If your saree, blouse piece or accessory is unused, unwashed and retains all original Vaigai Boutique tags, request an exchange within 7 days of delivery.',
      },
      {
        heading: 'Damaged or Incorrect Weave',
        body: 'Share a short unboxing video within 48 hours of delivery on WhatsApp (+91 81245 36947) or care@vaigaiboutique.com for an instant free replacement or full refund.',
      },
      {
        heading: 'Refund Timeline',
        body: 'Approved refunds are credited to your original UPI/card payment method within 5–7 business days after inspection at our Chennai hub.',
      },
    ],
  },
  'shipping-policy': {
    title: 'Shipping Policy',
    sections: [
      {
        heading: 'Dispatch SLA',
        body: 'In-stock weaves ship within 1–2 working days from our Madurai & Chennai studios. Orders requiring custom blouse stitching dispatch in 5–7 working days.',
      },
      {
        heading: 'Shipping Rates',
        body: 'Free standard shipping on all prepaid or COD orders above ₹1,499 across India. Orders below ₹1,499 carry a flat ₹79 shipping fee.',
      },
    ],
  },
  'privacy-policy': {
    title: 'Privacy Policy',
    sections: [
      {
        heading: 'Data Stewardship',
        body: 'Vaigai Boutique collects only the contact, address and measurement details needed to fulfil orders and provide bridal styling assistance.',
      },
    ],
  },
  'terms-of-use': {
    title: 'Terms of Use',
    sections: [
      {
        heading: 'Handloom Craftsmanship Notice',
        body: 'Minor slubs, thread variations and subtle zari tone differences are hallmarks of authentic handwoven textiles and are not considered defects.',
      },
    ],
  },
  'grievance-officer': {
    title: 'Grievance Officer',
    sections: [
      {
        heading: 'Statutory Redressal',
        body: 'Grievance Officer — Vaigai Boutique, No. 42, West Masi Street, Madurai — 625001, Tamil Nadu. Email: care@vaigaiboutique.com (Mon–Sat, 10 AM–7 PM IST).',
      },
    ],
  },
};

export const PolicyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const policy = slug ? POLICY_CONTENT[slug] : POLICY_CONTENT['refund-policy'];

  if (!policy) {
    return (
      <div className="container-vb py-16 max-w-lg text-center">
        <div className="soft-card p-8 bg-white space-y-4">
          <h1 className="font-serif-ed text-[30px] font-medium text-[var(--ink)]">
            Policy not found
          </h1>
          <Link
            to="/policy/refund-policy"
            className="inline-flex items-center h-11 px-6 rounded-full bg-[var(--brand)] text-[var(--on-dark)] text-[14px] font-semibold"
          >
            View refund policy
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-vb py-12 max-w-3xl">
      <nav aria-label="Breadcrumb" className="text-[13px] text-[var(--muted)] flex items-center gap-2 mb-6">
        <Link to="/" className="hover:text-[var(--brand)]">
          Home
        </Link>
        <span>/</span>
        <span className="text-[var(--ink)]">{policy.title}</span>
      </nav>

      <article className="soft-card p-6 sm:p-10 bg-white space-y-6">
        <h1 className="font-serif-ed text-[36px] sm:text-[44px] font-medium text-[var(--ink)] leading-tight">
          {policy.title}
        </h1>
        <div className="space-y-5">
          {policy.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="text-[16px] font-semibold text-[var(--brand)]">{sec.heading}</h2>
              <p className="mt-1.5 text-[15px] leading-[1.7] text-[var(--muted)]">{sec.body}</p>
            </section>
          ))}
        </div>
      </article>
    </div>
  );
};
