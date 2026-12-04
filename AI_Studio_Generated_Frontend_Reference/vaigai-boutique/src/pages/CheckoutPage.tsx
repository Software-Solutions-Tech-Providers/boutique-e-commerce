import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ChevronDown, Lock, ShieldCheck, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useUI } from '../context/UIContext';
import { VaigaiBrandMark } from '../components/layout/VaigaiBrandMark';

export const CheckoutPage: React.FC = () => {
  const {
    items,
    subtotal,
    activeDiscount,
    activeDiscountLabel,
    shippingFee,
    total,
    gstIncluded,
    couponCode,
    removeCoupon,
    clearCart,
  } = useCart();
  const { showToast } = useUI();

  const [step, setStep] = useState<'address' | 'payment' | 'done'>('address');
  const [paymentMethod, setPaymentMethod] = useState<'online' | 'cod'>('online');
  const [orderId] = useState(() => `VGB-${Math.floor(100000 + Math.random() * 900000)}`);
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    mobile: '',
    email: '',
    address: '',
    city: '',
    pincode: '',
    state: 'Tamil Nadu',
  });
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const markTouched = (field: string) =>
    setTouched((prev) => ({ ...prev, [field]: true }));

  const errors = {
    firstName: !form.firstName.trim() ? 'Enter your first name' : '',
    lastName: !form.lastName.trim() ? 'Enter your last name' : '',
    mobile: !/^[6-9]\d{9}$/.test(form.mobile)
      ? 'Enter a valid 10-digit Indian mobile number'
      : '',
    email: !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())
      ? 'Enter a valid email address'
      : '',
    address: form.address.trim().length < 6 ? 'Enter your full street address' : '',
    city: !form.city.trim() ? 'Enter your city' : '',
    pincode: !/^[1-9]\d{5}$/.test(form.pincode)
      ? 'Enter a valid 6-digit Indian pincode'
      : '',
  };

  const isAddressValid = Object.values(errors).every((err) => !err);

  const onlineSavings = paymentMethod === 'online' ? 22 : 0;
  const codFee = paymentMethod === 'cod' ? 40 : 0;
  const finalPayable = Math.max(0, total - onlineSavings + codFee);

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({
      firstName: true,
      lastName: true,
      mobile: true,
      email: true,
      address: true,
      city: true,
      pincode: true,
    });
    if (!isAddressValid) return;
    setStep('payment');
  };

  const handlePlaceOrder = () => {
    clearCart();
    setStep('done');
    showToast(`Order ${orderId} confirmed!`, 'success');
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] flex flex-col">
      {/* Simplified Secure Checkout Header */}
      <header className="bg-white/90 border-b border-[var(--line)] h-[72px] px-4 sm:px-8">
        <div className="max-w-[1140px] mx-auto h-full flex items-center justify-between gap-4">
          <Link
            to="/shop"
            onClick={(e) => {
              if (step === 'payment') {
                e.preventDefault();
                setStep('address');
              }
            }}
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[var(--ink)] hover:text-[var(--brand)]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{step === 'payment' ? 'Back to address' : 'Back to shop'}</span>
          </Link>

          <Link to="/" aria-label="Vaigai Boutique home">
            <VaigaiBrandMark compact />
          </Link>

          <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--ok)]">
            <Lock className="w-4 h-4" />
            <span className="hidden sm:inline">Secure checkout</span>
          </span>
        </div>
      </header>

      <main className="flex-1 max-w-[1140px] w-full mx-auto px-4 sm:px-8 py-8">
        {/* Stepper */}
        <div className="flex items-center gap-3 text-[13.5px] font-medium mb-8">
          <span className="text-[var(--ok)]">✓ Bag</span>
          <span className="w-8 h-px bg-[var(--line)]" />
          <span className={step === 'address' ? 'text-[var(--ink)] font-semibold' : 'text-[var(--ok)]'}>
            {step === 'address' ? 'Address' : '✓ Address'}
          </span>
          <span className="w-8 h-px bg-[var(--line)]" />
          <span className={step === 'payment' ? 'text-[var(--ink)] font-semibold' : 'text-[var(--muted)]'}>
            Delivery &amp; payment
          </span>
        </div>

        {step === 'done' ? (
          <div className="soft-card p-8 sm:p-12 text-center max-w-lg mx-auto space-y-4 bg-white">
            <CheckCircle2 className="w-12 h-12 text-[var(--ok)] mx-auto" />
            <h1 className="font-serif-ed text-[34px] font-medium text-[var(--ink)]">
              Nandri, {form.firstName || 'Patron'}!
            </h1>
            <p className="text-[15px] text-[var(--muted)]">
              Your Vaigai Boutique order <strong className="text-[var(--ink)]">{orderId}</strong> is
              placed. Dispatch takes 1–2 working days from Madurai &amp; Chennai.
            </p>
            <div className="pt-3 flex flex-wrap justify-center gap-3">
              <Link
                to="/track"
                className="inline-flex items-center h-11 px-6 rounded-full border border-[var(--line)] text-[14px] font-semibold text-[var(--ink)]"
              >
                Track order
              </Link>
              <Link
                to="/shop"
                className="inline-flex items-center h-11 px-6 rounded-full bg-[var(--brand)] text-[var(--on-dark)] text-[14px] font-semibold"
              >
                Continue shopping
              </Link>
            </div>
          </div>
        ) : items.length === 0 ? (
          <div className="soft-card p-10 text-center max-w-md mx-auto space-y-4 bg-white">
            <h1 className="font-serif-ed text-[28px] text-[var(--ink)]">Your bag is empty</h1>
            <Link
              to="/shop"
              className="inline-flex items-center h-11 px-6 rounded-full bg-[var(--brand)] text-[var(--on-dark)] text-[14px] font-semibold"
            >
              Explore sarees
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Form */}
            <div className="lg:col-span-7 soft-card p-6 sm:p-8 bg-white">
              {step === 'address' ? (
                <form onSubmit={handleAddressSubmit} noValidate className="space-y-4">
                  <h1 className="font-serif-ed text-[26px] font-medium text-[var(--ink)] mb-2">
                    1. Contact and delivery address
                  </h1>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="co-first" className="block text-[13px] font-medium mb-1">
                        First name
                      </label>
                      <input
                        id="co-first"
                        required
                        maxLength={40}
                        value={form.firstName}
                        onBlur={() => markTouched('firstName')}
                        onChange={(e) => setForm({ ...form, firstName: e.target.value.slice(0, 40) })}
                        aria-invalid={Boolean(touched.firstName && errors.firstName)}
                        className={`w-full h-11 px-4 rounded-full border text-[14px] focus:outline-none transition-colors ${
                          touched.firstName && errors.firstName
                            ? 'border-[var(--danger)] focus:border-[var(--danger)]'
                            : 'border-[var(--line)] focus:border-[var(--brand)]'
                        }`}
                      />
                      {touched.firstName && errors.firstName && (
                        <p role="alert" className="mt-1 text-[12px] text-[var(--danger)]">
                          {errors.firstName}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="co-last" className="block text-[13px] font-medium mb-1">
                        Last name
                      </label>
                      <input
                        id="co-last"
                        required
                        maxLength={40}
                        value={form.lastName}
                        onBlur={() => markTouched('lastName')}
                        onChange={(e) => setForm({ ...form, lastName: e.target.value.slice(0, 40) })}
                        aria-invalid={Boolean(touched.lastName && errors.lastName)}
                        className={`w-full h-11 px-4 rounded-full border text-[14px] focus:outline-none transition-colors ${
                          touched.lastName && errors.lastName
                            ? 'border-[var(--danger)] focus:border-[var(--danger)]'
                            : 'border-[var(--line)] focus:border-[var(--brand)]'
                        }`}
                      />
                      {touched.lastName && errors.lastName && (
                        <p role="alert" className="mt-1 text-[12px] text-[var(--danger)]">
                          {errors.lastName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="co-mobile" className="block text-[13px] font-medium mb-1">
                        Mobile number
                      </label>
                      <input
                        id="co-mobile"
                        required
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        placeholder="10-digit mobile"
                        value={form.mobile}
                        onBlur={() => markTouched('mobile')}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            mobile: e.target.value.replace(/\D/g, '').slice(0, 10),
                          })
                        }
                        aria-invalid={Boolean(touched.mobile && errors.mobile)}
                        className={`w-full h-11 px-4 rounded-full border text-[14px] tabular-nums focus:outline-none transition-colors ${
                          touched.mobile && errors.mobile
                            ? 'border-[var(--danger)] focus:border-[var(--danger)]'
                            : 'border-[var(--line)] focus:border-[var(--brand)]'
                        }`}
                      />
                      {touched.mobile && errors.mobile && (
                        <p role="alert" className="mt-1 text-[12px] text-[var(--danger)]">
                          {errors.mobile}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="co-email" className="block text-[13px] font-medium mb-1">
                        Email (for your invoice)
                      </label>
                      <input
                        id="co-email"
                        required
                        type="email"
                        maxLength={100}
                        value={form.email}
                        onBlur={() => markTouched('email')}
                        onChange={(e) => setForm({ ...form, email: e.target.value.slice(0, 100) })}
                        aria-invalid={Boolean(touched.email && errors.email)}
                        className={`w-full h-11 px-4 rounded-full border text-[14px] focus:outline-none transition-colors ${
                          touched.email && errors.email
                            ? 'border-[var(--danger)] focus:border-[var(--danger)]'
                            : 'border-[var(--line)] focus:border-[var(--brand)]'
                        }`}
                      />
                      {touched.email && errors.email && (
                        <p role="alert" className="mt-1 text-[12px] text-[var(--danger)]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="co-address" className="block text-[13px] font-medium mb-1">
                      House, street and area
                    </label>
                    <input
                      id="co-address"
                      required
                      maxLength={160}
                      value={form.address}
                      onBlur={() => markTouched('address')}
                      onChange={(e) => setForm({ ...form, address: e.target.value.slice(0, 160) })}
                      aria-invalid={Boolean(touched.address && errors.address)}
                      className={`w-full h-11 px-4 rounded-full border text-[14px] focus:outline-none transition-colors ${
                        touched.address && errors.address
                          ? 'border-[var(--danger)] focus:border-[var(--danger)]'
                          : 'border-[var(--line)] focus:border-[var(--brand)]'
                      }`}
                    />
                    {touched.address && errors.address && (
                      <p role="alert" className="mt-1 text-[12px] text-[var(--danger)]">
                        {errors.address}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="co-city" className="block text-[13px] font-medium mb-1">
                        City
                      </label>
                      <input
                        id="co-city"
                        required
                        maxLength={50}
                        value={form.city}
                        onBlur={() => markTouched('city')}
                        onChange={(e) => setForm({ ...form, city: e.target.value.slice(0, 50) })}
                        aria-invalid={Boolean(touched.city && errors.city)}
                        className={`w-full h-11 px-4 rounded-full border text-[14px] focus:outline-none transition-colors ${
                          touched.city && errors.city
                            ? 'border-[var(--danger)] focus:border-[var(--danger)]'
                            : 'border-[var(--line)] focus:border-[var(--brand)]'
                        }`}
                      />
                      {touched.city && errors.city && (
                        <p role="alert" className="mt-1 text-[12px] text-[var(--danger)]">
                          {errors.city}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="co-pin" className="block text-[13px] font-medium mb-1">
                        Pincode
                      </label>
                      <input
                        id="co-pin"
                        required
                        inputMode="numeric"
                        maxLength={6}
                        placeholder="6-digit pincode"
                        value={form.pincode}
                        onBlur={() => markTouched('pincode')}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            pincode: e.target.value.replace(/\D/g, '').slice(0, 6),
                          })
                        }
                        aria-invalid={Boolean(touched.pincode && errors.pincode)}
                        className={`w-full h-11 px-4 rounded-full border text-[14px] tabular-nums focus:outline-none transition-colors ${
                          touched.pincode && errors.pincode
                            ? 'border-[var(--danger)] focus:border-[var(--danger)]'
                            : 'border-[var(--line)] focus:border-[var(--brand)]'
                        }`}
                      />
                      {touched.pincode && errors.pincode && (
                        <p role="alert" className="mt-1 text-[12px] text-[var(--danger)]">
                          {errors.pincode}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="co-state" className="block text-[13px] font-medium mb-1">
                      State
                    </label>
                    <div className="relative">
                      <select
                        id="co-state"
                        value={form.state}
                        onChange={(e) => setForm({ ...form, state: e.target.value })}
                        className="appearance-none w-full h-11 pl-4 pr-9 rounded-full border border-[var(--line)] bg-white text-[14px] focus:outline-none focus:border-[var(--brand)] cursor-pointer transition-colors"
                      >
                        <option>Tamil Nadu</option>
                        <option>Karnataka</option>
                        <option>Kerala</option>
                        <option>Maharashtra</option>
                        <option>Telangana</option>
                        <option>Delhi</option>
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted)]"
                        strokeWidth={1.8}
                      />
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="h-12 px-8 rounded-full bg-[var(--brand)] text-[var(--on-dark)] text-[15px] font-semibold hover:bg-[var(--brand-hover)] transition-colors"
                    >
                      Continue to delivery
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-5">
                  <h1 className="font-serif-ed text-[26px] font-medium text-[var(--ink)]">
                    2. Choose payment method
                  </h1>

                  <label className="flex items-start gap-3 p-4 rounded-[16px] border border-[var(--line)] cursor-pointer hover:border-[var(--brand)]">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'online'}
                      onChange={() => setPaymentMethod('online')}
                      className="mt-1 accent-[var(--brand)]"
                    />
                    <div>
                      <p className="font-semibold text-[15px] text-[var(--ink)]">
                        Pay Online (UPI / Cards / Netbanking){' '}
                        <span className="ml-2 text-[12px] font-bold text-[var(--ok)]">
                          Save ₹22
                        </span>
                      </p>
                      <p className="text-[13px] text-[var(--muted)] mt-0.5">
                        Instant confirmation via GPay, PhonePe, Visa, Mastercard or RuPay.
                      </p>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 p-4 rounded-[16px] border border-[var(--line)] cursor-pointer hover:border-[var(--brand)]">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="mt-1 accent-[var(--brand)]"
                    />
                    <div>
                      <p className="font-semibold text-[15px] text-[var(--ink)]">
                        Cash on Delivery (+ ₹40 handling fee)
                      </p>
                      <p className="text-[13px] text-[var(--muted)] mt-0.5">
                        Pay in cash or UPI when your saree arrives at {form.city || 'your door'}.
                      </p>
                    </div>
                  </label>

                  <button
                    type="button"
                    onClick={handlePlaceOrder}
                    className="w-full h-[52px] rounded-full bg-[var(--brand)] text-[var(--on-dark)] text-[15px] font-semibold hover:bg-[var(--brand-hover)] transition-colors"
                  >
                    Place order · ₹{finalPayable.toLocaleString('en-IN')}
                  </button>
                </div>
              )}
            </div>

            {/* Right Order Summary */}
            <aside className="lg:col-span-5 soft-card p-6 sm:p-7 bg-white space-y-5">
              <h2 className="font-serif-ed text-[24px] font-medium text-[var(--ink)]">
                Order summary
              </h2>

              <ul className="space-y-3">
                {items.map(({ product, quantity }) => (
                  <li key={product.id} className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={product.images[0]}
                        alt=""
                        className="w-12 h-14 rounded-[10px] object-cover object-top shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-serif-ed text-[15px] font-medium text-[var(--ink)] truncate">
                          {product.name}
                        </p>
                        <p className="text-[12px] text-[var(--muted)]">Qty {quantity}</p>
                      </div>
                    </div>
                    <span className="text-[14px] font-semibold tabular-nums">
                      ₹{(product.price * quantity).toLocaleString('en-IN')}
                    </span>
                  </li>
                ))}
              </ul>

              {couponCode && (
                <div className="flex items-center justify-between px-3.5 py-2 rounded-[12px] bg-[var(--tint)] border border-[var(--tint-line)] text-[13px]">
                  <span className="inline-flex items-center gap-2 font-medium text-[var(--brand)]">
                    <Tag className="w-3.5 h-3.5" />
                    <span>{couponCode} applied</span>
                  </span>
                  <button
                    type="button"
                    onClick={removeCoupon}
                    className="font-semibold text-[var(--ink)] hover:underline"
                  >
                    Remove
                  </button>
                </div>
              )}

              <div className="space-y-2 text-[14px] tabular-nums pt-3 border-t border-[var(--line)]">
                <div className="flex justify-between text-[var(--muted)]">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                {activeDiscount > 0 && (
                  <div className="flex justify-between text-[var(--ok)]">
                    <span>{activeDiscountLabel}</span>
                    <span>− ₹{activeDiscount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between text-[var(--muted)]">
                  <span>Shipping</span>
                  <span>{shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}</span>
                </div>
                {onlineSavings > 0 && step === 'payment' && (
                  <div className="flex justify-between text-[var(--ok)]">
                    <span>Online payment savings</span>
                    <span>− ₹{onlineSavings}</span>
                  </div>
                )}
                {codFee > 0 && step === 'payment' && (
                  <div className="flex justify-between text-[var(--muted)]">
                    <span>COD fee</span>
                    <span>+ ₹{codFee}</span>
                  </div>
                )}
                <div className="flex justify-between text-[18px] font-semibold text-[var(--ink)] pt-2 border-t border-[var(--line)]">
                  <span>To pay</span>
                  <span>₹{finalPayable.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <p className="text-[12.5px] text-[var(--muted)] tabular-nums">
                Prices include GST (₹{gstIncluded.toLocaleString('en-IN')}). GST invoice sent with your order.
              </p>

              <p className="flex items-center gap-2 text-[12px] text-[var(--muted)]">
                <ShieldCheck className="w-4 h-4 text-[var(--ok)] shrink-0" />
                <span>Your details are only used to deliver this order.</span>
              </p>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
};
