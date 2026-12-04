import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { UserCheck } from 'lucide-react';
import { useUI } from '../context/UIContext';

export const AccountPage: React.FC = () => {
  const { showToast } = useUI();
  const [mode, setMode] = useState<'signin' | 'register'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSignedInEmail(email.trim());
    showToast(
      mode === 'signin' ? 'Signed in to Vaigai Boutique' : 'Account created and signed in',
      'success',
    );
  };

  if (signedInEmail) {
    return (
      <div className="container-vb py-14 max-w-lg">
        <div className="soft-card p-8 bg-white text-center space-y-4">
          <UserCheck className="w-10 h-10 text-[var(--ok)] mx-auto" />
          <h1 className="font-serif-ed text-[32px] font-medium text-[var(--ink)]">
            Welcome back
          </h1>
          <p className="text-[14.5px] text-[var(--muted)] [overflow-wrap:anywhere]">
            Signed in as <strong className="text-[var(--ink)]">{signedInEmail}</strong>
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <Link
              to="/wishlist"
              className="h-11 px-6 rounded-full border border-[var(--line)] inline-flex items-center text-[14px] font-semibold"
            >
              View wishlist
            </Link>
            <button
              type="button"
              onClick={() => setSignedInEmail(null)}
              className="h-11 px-6 rounded-full bg-[var(--brand)] text-[var(--on-dark)] text-[14px] font-semibold"
            >
              Sign out
            </button>
          </div>

          <div className="pt-5 mt-5 border-t border-[var(--soft-line)] text-left space-y-2.5">
            <p className="text-[13px] font-semibold text-[var(--brand)]">
              Care & Refer a Friend
            </p>
            <p className="text-[13.5px] text-[var(--muted)] leading-relaxed">
              Store your handwoven sarees in breathable muslin away from direct sunlight. Share{' '}
              <strong className="text-[var(--ink)]">VAIGAI250</strong> with a friend for ₹250 off
              their first weave.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-vb py-14 max-w-md">
      <div className="soft-card p-7 sm:p-9 bg-white space-y-5">
        <div>
          <h1 className="font-serif-ed text-[34px] font-medium text-[var(--ink)]">
            {mode === 'signin' ? 'Sign in to your account' : 'Create your account'}
          </h1>
          <p className="mt-1 text-[14px] text-[var(--muted)]">
            Track orders, save your measurements and access your trousseau wishlist.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="acc-email" className="block text-[13px] font-medium mb-1">
              Email
            </label>
            <input
              id="acc-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full h-11 px-4 rounded-full border border-[var(--line)] text-[14px] focus:outline-none focus:border-[var(--brand)]"
            />
          </div>
          <div>
            <label htmlFor="acc-pass" className="block text-[13px] font-medium mb-1">
              Password
            </label>
            <input
              id="acc-pass"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full h-11 px-4 rounded-full border border-[var(--line)] text-[14px] focus:outline-none focus:border-[var(--brand)]"
            />
          </div>
          <button
            type="submit"
            className="w-full h-12 rounded-full bg-[var(--brand)] text-[var(--on-dark)] text-[15px] font-semibold hover:bg-[var(--brand-hover)] transition-colors"
          >
            {mode === 'signin' ? 'Sign in' : 'Create an account'}
          </button>
        </form>

        <div className="pt-2 border-t border-[var(--line)] text-center space-y-2">
          <button
            type="button"
            onClick={() => setMode(mode === 'signin' ? 'register' : 'signin')}
            className="text-[14px] font-semibold text-[var(--brand)] hover:underline"
          >
            {mode === 'signin' ? 'New patron? Create an account' : 'Already have an account? Sign in'}
          </button>
          <p className="text-[12px] text-[var(--muted)]">
            Mobile-number OTP sign-in will arrive shortly alongside WhatsApp order updates.
          </p>
        </div>
      </div>
    </div>
  );
};
