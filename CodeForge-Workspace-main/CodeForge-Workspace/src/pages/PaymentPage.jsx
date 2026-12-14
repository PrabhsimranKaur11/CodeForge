import React, { useState, useMemo } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import {
  CreditCard,
  Smartphone,
  Building2,
  ShieldCheck,
  Lock,
  CheckCircle2,
  Sparkles,
  Tag,
  ArrowLeft,
  Loader2,
  Receipt,
} from 'lucide-react';
import { BorderBeam } from '../components/ui/border-beam';
import { CodeForgeLogo } from '../components/CodeForgeNavbar';
import { useTheme } from '../context/ThemeContext';
import apiClient from '../services/apiClient';

const PLANS = {
  pro: {
    id: 'pro',
    name: 'Forge Pro',
    badge: 'RECOMMENDED',
    monthlyPrice: 499,
    annualPrice: 399,
    desc: 'For ambitious engineers preparing for elite technical interviews.',
    features: [
      'Full 500+ Problem Catalog',
      'Advanced 3D Memory Visualizer',
      'High-Speed Cloud Sandboxes',
      'Company-Specific AI Mock Interviews',
      'Live Weekly Contests & Ratings',
      'Detailed Editorial Solutions',
    ],
  },
  team: {
    id: 'team',
    name: 'Forge Team',
    badge: 'TEAMS',
    monthlyPrice: 1999,
    annualPrice: 1599,
    desc: 'Built for coding bootcamps, university clubs, and engineering teams.',
    features: [
      'Everything in Forge Pro (up to 5 seats)',
      'Private Contests & Leaderboards',
      'Team Performance Analytics',
      'Custom Assessment Benchmarks',
      'Priority Support',
    ],
  },
};

const PROMO_CODES = {
  FORGE20: 0.2,
  STUDENT50: 0.5,
  CHITKARA25: 0.25,
};

export default function PaymentPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { currentUser } = useTheme();

  const initialPlan = searchParams.get('plan') === 'team' ? 'team' : 'pro';
  const [selectedPlan, setSelectedPlan] = useState(initialPlan);
  const [billingCycle, setBillingCycle] = useState('annual');
  const [paymentMethod, setPaymentMethod] = useState('card');

  // Card fields
  const [cardName, setCardName] = useState(currentUser?.fullName || '');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');

  // UPI & Bank fields
  const [upiId, setUpiId] = useState('');
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');

  // Billing email & promo
  const [billingEmail, setBillingEmail] = useState(currentUser?.email || '');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState('');

  // Submission state
  const [isProcessing, setIsProcessing] = useState(false);
  const [formError, setFormError] = useState('');
  const [receipt, setReceipt] = useState(() => {
    try {
      const saved = localStorage.getItem('codeforge_subscription');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const plan = PLANS[selectedPlan];
  const unitPrice = billingCycle === 'annual' ? plan.annualPrice : plan.monthlyPrice;
  const baseTotal = billingCycle === 'annual' ? unitPrice * 12 : unitPrice;

  const pricing = useMemo(() => {
    const discountRate = appliedPromo ? PROMO_CODES[appliedPromo] : 0;
    const discountAmount = +(baseTotal * discountRate).toFixed(2);
    const subtotal = +(baseTotal - discountAmount).toFixed(2);
    const tax = +(subtotal * 0.18).toFixed(2);
    const total = +(subtotal + tax).toFixed(2);
    return { discountAmount, subtotal, tax, total };
  }, [baseTotal, appliedPromo]);

  const formatCardNumber = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatExpiry = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      setPromoError('');
    } else {
      setAppliedPromo(null);
      setPromoError('Invalid code. Try FORGE20 or STUDENT50.');
    }
  };

  const loadRazorpayScript = () =>
    new Promise((resolve) => {
      if (window.Razorpay) return resolve(true);
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!billingEmail.trim() || !billingEmail.includes('@')) {
      setFormError('Please enter a valid billing email address.');
      return;
    }

    setIsProcessing(true);
    try {
      const sdkLoaded = await loadRazorpayScript();
      if (!sdkLoaded) {
        throw new Error('Failed to load Razorpay Checkout SDK. Check your internet connection.');
      }

      const order = await apiClient.createRazorpayOrder({
        planId: selectedPlan,
        billingCycle,
        promoCode: appliedPromo || '',
        email: billingEmail.trim(),
      });

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: 'CodeForge',
        description: `${order.planName} (${billingCycle})`,
        order_id: order.order_id || order.orderId,
        prefill: {
          name: cardName.trim() || currentUser?.fullName || '',
          email: billingEmail.trim(),
        },
        theme: { color: '#76ABAE' },
        modal: {
          ondismiss: () => setIsProcessing(false),
        },
        handler: async (response) => {
          try {
            const verified = await apiClient.verifyRazorpayPayment({
              ...response,
              planId: selectedPlan,
              billingCycle,
              promoCode: appliedPromo || '',
              email: billingEmail.trim(),
              userName: cardName.trim() || currentUser?.fullName || billingEmail.split('@')[0],
            });
            const invoiceData = {
              ...verified.receipt,
              emailSent: Boolean(verified.emailSent),
            };
            try {
              localStorage.setItem('codeforge_subscription', JSON.stringify(invoiceData));
            } catch {
              // ignore
            }
            setReceipt(invoiceData);
          } catch (verifyErr) {
            setFormError(verifyErr.message || 'Payment verification failed.');
          } finally {
            setIsProcessing(false);
          }
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', (resp) => {
        setFormError(resp.error?.description || 'Payment was declined or failed.');
        setIsProcessing(false);
      });
      rzp.open();
    } catch (err) {
      setFormError(err.message || 'Could not start Razorpay checkout.');
      setIsProcessing(false);
    }
  };

  if (receipt) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#222831] text-slate-900 dark:text-[#EEEEEE] flex items-center justify-center p-4">
        <div className="relative max-w-lg w-full rounded-3xl bg-white dark:bg-[#31363F] border border-[#76ABAE]/30 p-8 shadow-2xl overflow-hidden text-center space-y-5">
          <BorderBeam size={180} duration={8} borderWidth={2} colorFrom="#76ABAE" colorTo="#9ECDD0" />
          <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#76ABAE]">
              Payment Successful
            </span>
            <h1 className="text-2xl font-extrabold mt-1">Welcome to {receipt.planName}!</h1>
            <p className="text-xs text-slate-500 dark:text-[#EEEEEE]/70 mt-1">
              {receipt.emailSent ? (
                <>
                  A confirmation receipt has been sent to <strong>{receipt.email}</strong>.
                </>
              ) : (
                <>
                  Subscription activated for <strong>{receipt.email}</strong>.
                </>
              )}
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 dark:bg-[#222831]/80 border border-slate-200 dark:border-white/10 p-4 text-left space-y-2.5 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">Transaction ID</span>
              <span className="font-mono font-bold">{receipt.txnId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">Plan &amp; Cycle</span>
              <span className="font-bold capitalize">
                {receipt.planName} ({receipt.billingCycle})
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">Date</span>
              <span className="font-semibold">{receipt.date}</span>
            </div>
            <div className="pt-2 border-t border-slate-200 dark:border-white/10 flex justify-between text-sm font-extrabold">
              <span>Total Paid</span>
              <span className="text-[#76ABAE]">₹{receipt.amountPaid.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={() => navigate('/problems')}
              className="flex-1 py-2.5 px-4 rounded-xl bg-[#76ABAE] hover:bg-[#68989b] text-[#222831] font-bold text-xs transition-all"
            >
              Browse Unlocked Pro Problems
            </button>
            <button
              onClick={() => navigate('/transactions')}
              className="flex-1 py-2.5 px-4 rounded-xl border border-slate-300 dark:border-white/15 hover:bg-slate-100 dark:hover:bg-white/5 font-bold text-xs transition-all"
            >
              View Transactions
            </button>
          </div>
          <button
            type="button"
            onClick={async () => {
              try {
                await apiClient.cancelSubscription(receipt.email);
              } catch {
                // clear local state even if offline
              }
              localStorage.removeItem('codeforge_subscription');
              setReceipt(null);
            }}
            className="text-[11px] text-slate-400 hover:text-rose-500 underline pt-1"
          >
            Cancel Subscription
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#222831] text-slate-900 dark:text-[#EEEEEE] py-8 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Top Bar */}
        <div className="flex items-center justify-between">
          <Link to="/" className="hover:opacity-90 transition-opacity">
            <CodeForgeLogo size={38} />
          </Link>
          <button
            onClick={() => navigate(-1)}
            className="text-xs font-semibold text-slate-500 dark:text-slate-300 hover:text-[#76ABAE] flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
        </div>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#76ABAE] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Upgrade Your Workspace
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">
              Complete Your CodeForge Checkout
            </h1>
          </div>

          {/* Billing Cycle Toggle */}
          <div className="inline-flex items-center p-1 rounded-xl bg-white dark:bg-[#31363F] border border-slate-200 dark:border-white/10 shadow-sm self-start">
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-[#76ABAE] text-[#222831]'
                  : 'text-slate-500 dark:text-slate-300'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('annual')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                billingCycle === 'annual'
                  ? 'bg-[#76ABAE] text-[#222831]'
                  : 'text-slate-500 dark:text-slate-300'
              }`}
            >
              <span>Annual</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 whitespace-nowrap">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Plan Selection + Payment Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-5">
            {/* Plan Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {Object.values(PLANS).map((p) => {
                const active = selectedPlan === p.id;
                const price = billingCycle === 'annual' ? p.annualPrice : p.monthlyPrice;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPlan(p.id)}
                    className={`text-left p-4 rounded-2xl border transition-all relative overflow-hidden ${
                      active
                        ? 'bg-white dark:bg-[#31363F] border-[#76ABAE] ring-2 ring-[#76ABAE]/30 shadow-md'
                        : 'bg-white/70 dark:bg-[#31363F]/50 border-slate-200 dark:border-white/10 hover:border-[#76ABAE]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-bold">{p.name}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#76ABAE]/15 text-[#76ABAE]">
                        {p.badge}
                      </span>
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-black">₹{price}</span>
                      <span className="text-xs text-slate-400">/ month</span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-300 mt-1.5 leading-relaxed">
                      {p.desc}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Payment Details Box */}
            <div className="rounded-2xl bg-white dark:bg-[#31363F]/80 border border-slate-200 dark:border-white/10 p-5 shadow-sm space-y-4">
              <h2 className="text-sm font-bold flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#76ABAE]" />
                <span>Billing &amp; Payment Method</span>
              </h2>

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Billing Email
                </label>
                <input
                  type="email"
                  value={billingEmail}
                  onChange={(e) => setBillingEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-white/10 px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#76ABAE]"
                />
              </div>

              {/* Payment Method Tabs */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'card', label: 'Card', icon: CreditCard },
                  { id: 'upi', label: 'UPI / QR', icon: Smartphone },
                  { id: 'netbanking', label: 'NetBanking', icon: Building2 },
                ].map((m) => {
                  const Icon = m.icon;
                  const active = paymentMethod === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPaymentMethod(m.id)}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                        active
                          ? 'bg-[#76ABAE]/15 border-[#76ABAE] text-[#76ABAE]'
                          : 'bg-slate-50 dark:bg-[#222831] border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-300'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{m.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Card Fields */}
              {paymentMethod === 'card' && (
                <div className="space-y-3 pt-1">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                      Cardholder Name
                    </label>
                    <input
                      type="text"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      placeholder="Prabhsimran Kaur"
                      className="w-full rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-white/10 px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#76ABAE]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                      Card Number
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                      placeholder="4242 4242 4242 4242"
                      className="w-full rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-white/10 px-3.5 py-2.5 text-xs font-mono focus:outline-none focus:border-[#76ABAE]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                        Expiry (MM/YY)
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={expiry}
                        onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                        placeholder="08/29"
                        className="w-full rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-white/10 px-3.5 py-2.5 text-xs font-mono focus:outline-none focus:border-[#76ABAE]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                        CVC
                      </label>
                      <input
                        type="password"
                        inputMode="numeric"
                        maxLength={4}
                        value={cvc}
                        onChange={(e) => setCvc(e.target.value.replace(/\D/g, ''))}
                        placeholder="•••"
                        className="w-full rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-white/10 px-3.5 py-2.5 text-xs font-mono focus:outline-none focus:border-[#76ABAE]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* UPI Fields */}
              {paymentMethod === 'upi' && (
                <div className="space-y-3 pt-1">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                      UPI ID
                    </label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="username@okaxis"
                      className="w-full rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-white/10 px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#76ABAE]"
                    />
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Supports Google Pay, PhonePe, Paytm, and BHIM UPI apps.
                  </p>
                </div>
              )}

              {/* NetBanking Fields */}
              {paymentMethod === 'netbanking' && (
                <div className="space-y-3 pt-1">
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Select Bank
                  </label>
                  <select
                    value={selectedBank}
                    onChange={(e) => setSelectedBank(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-white/10 px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#76ABAE]"
                  >
                    <option>HDFC Bank</option>
                    <option>ICICI Bank</option>
                    <option>State Bank of India (SBI)</option>
                    <option>Axis Bank</option>
                    <option>Kotak Mahindra Bank</option>
                  </select>
                </div>
              )}

              {formError && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs font-medium">
                  {formError}
                </div>
              )}

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-3 rounded-xl bg-[#76ABAE] hover:bg-[#68989b] disabled:opacity-60 text-[#222831] font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#76ABAE]/20 transition-all"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Processing Payment...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>Pay ₹{pricing.total.toFixed(2)} &amp; Activate {plan.name}</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#31363F]/80 border border-slate-200 dark:border-[#76ABAE]/25 p-5 shadow-sm space-y-4 relative overflow-hidden">
            <BorderBeam size={150} duration={10} borderWidth={1.5} colorFrom="#76ABAE" colorTo="#9ECDD0" />
            <div className="relative z-10 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold flex items-center gap-2">
                  <Receipt className="w-4 h-4 text-[#76ABAE]" />
                  <span>Order Summary</span>
                </h2>
                <span className="text-xs font-bold text-[#76ABAE]">{plan.name}</span>
              </div>

              {/* Included Features */}
              <ul className="space-y-2 pb-3 border-b border-slate-200 dark:border-white/10">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#76ABAE] shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              {/* Promo Code */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1">
                  <Tag className="w-3.5 h-3.5 text-[#76ABAE]" />
                  <span>Promo Code (try FORGE20 or STUDENT50)</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Enter code"
                    className="flex-1 rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-white/10 px-3 py-2 text-xs uppercase focus:outline-none focus:border-[#76ABAE]"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-[#222831] text-white text-xs font-bold hover:opacity-90"
                  >
                    Apply
                  </button>
                </div>
                {appliedPromo && (
                  <p className="text-[11px] text-emerald-500 font-semibold">
                    Code {appliedPromo} applied ({PROMO_CODES[appliedPromo] * 100}% off)!
                  </p>
                )}
                {promoError && <p className="text-[11px] text-rose-500">{promoError}</p>}
              </div>

              {/* Breakdown */}
              <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-white/10 text-xs">
                <div className="flex justify-between text-slate-500 dark:text-slate-300">
                  <span>
                    {plan.name} ({billingCycle === 'annual' ? '12 months' : '1 month'})
                  </span>
                  <span>₹{baseTotal.toFixed(2)}</span>
                </div>
                {pricing.discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-500 font-semibold">
                    <span>Promo Discount ({appliedPromo})</span>
                    <span>-₹{pricing.discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-500 dark:text-slate-300">
                  <span>Estimated Tax (18% GST)</span>
                  <span>₹{pricing.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-base font-extrabold pt-2 border-t border-slate-200 dark:border-white/10">
                  <span>Total Due Today</span>
                  <span className="text-[#76ABAE]">₹{pricing.total.toFixed(2)}</span>
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 dark:bg-[#222831]/70 p-3 flex items-center gap-2.5 text-[11px] text-slate-500 dark:text-slate-400">
                <ShieldCheck className="w-4 h-4 text-[#76ABAE] shrink-0" />
                <span>256-bit SSL encrypted checkout. Cancel anytime with 1 click from Settings.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
