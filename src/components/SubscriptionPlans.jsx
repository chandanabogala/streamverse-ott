import React, { useState } from 'react';
import { Check, X, ShieldCheck, ArrowRight, CreditCard, Lock, Sparkles } from 'lucide-react';
import { mockSubscriptionPlans } from '../data/mockData';

function SubscriptionPlans({ isSubscribed, setIsSubscribed, themeMode }) {
  const [billingPeriod, setBillingPeriod] = useState('monthly'); // monthly, annual
  const [selectedPlan, setSelectedPlan] = useState(null); // Plan object for payment popup
  const [paymentStep, setPaymentStep] = useState('plans'); // plans, checkout, success

  // Checkout inputs
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardName, setCardName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const getPlanPrice = (plan) => {
    return billingPeriod === 'monthly' ? `$${plan.priceMonthly}/mo` : `$${plan.priceAnnual}/yr`;
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate secure network transaction
    setTimeout(() => {
      setIsProcessing(false);
      setIsSubscribed(true);
      setPaymentStep('success');
    }, 2000);
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const handleCardNumberChange = (e) => {
    setCardNumber(formatCardNumber(e.target.value));
  };

  return (
    <div className="pt-24 px-4 md:px-12 min-h-screen pb-24 max-w-6xl mx-auto">
      
      {/* SUCCESS SCREEN */}
      {paymentStep === 'success' ? (
        <div className="max-w-md mx-auto text-center glass-panel-heavy p-8 rounded-2xl border border-green-500/30 shadow-2xl animate-scale-in my-12">
          <div className="w-16 h-16 bg-green-500/20 text-green-400 border border-green-500/30 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
            ✓
          </div>
          <h1 className="text-3xl font-black text-white mb-2">Payment Secured!</h1>
          <p className="text-sm text-green-400 font-bold mb-4">You are now a Premium VIP Member</p>
          <p className="text-xs text-gray-500 leading-relaxed mb-8">
            Thank you for subscribing to Aether Stream. All cinematic releases, 4K streaming streams, and interactive watch parties are now unlocked.
          </p>
          <button 
            onClick={() => {
              setPaymentStep('plans');
              setSelectedPlan(null);
            }}
            className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-extrabold text-sm rounded-full transition flex items-center justify-center gap-1.5 shadow-lg shadow-green-600/20"
          >
            Start Streaming Now <ArrowRight size={16} />
          </button>
        </div>
      ) : paymentStep === 'checkout' ? (
        /* SECURE CHECKOUT PAGE MOCKUP */
        <div className="max-w-lg mx-auto glass-panel-heavy p-6 md:p-8 rounded-2xl border border-gray-800 shadow-2xl animate-scale-in my-8">
          <div className="flex items-center justify-between border-b border-gray-800 pb-4 mb-6">
            <div>
              <h2 className="text-xl font-bold text-white">Payment Checkout</h2>
              <p className="text-xs text-gray-500 mt-0.5">Selected Plan: {selectedPlan?.name}</p>
            </div>
            <button 
              onClick={() => setPaymentStep('plans')}
              className="text-xs text-netflix font-bold hover:underline"
            >
              Change Plan
            </button>
          </div>

          {/* Secure details card banner */}
          <div className="bg-gradient-to-r from-purple-800 to-indigo-900 rounded-xl p-5 text-white mb-6 shadow-xl relative overflow-hidden">
            <div className="absolute right-[-20px] bottom-[-20px] text-white/5 text-[100px] font-bold select-none font-mono">
              VIP
            </div>
            <span className="text-[9px] font-extrabold bg-white/20 border border-white/10 px-2 py-0.5 rounded tracking-widest uppercase">
              Secure Gateway
            </span>
            <h3 className="text-2xl font-black mt-3">{selectedPlan?.name} Member</h3>
            <p className="text-xs text-white/70 mt-1">Due today: {getPlanPrice(selectedPlan)}</p>
          </div>

          <form onSubmit={handleCheckoutSubmit} className="flex flex-col gap-4">
            <div>
              <label className="text-[10px] text-gray-500 font-extrabold uppercase block mb-1">CARDHOLDER NAME</label>
              <input
                type="text"
                placeholder="Jane Doe"
                required
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                className="w-full bg-white/5 border border-gray-800 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-netflix"
              />
            </div>

            <div>
              <label className="text-[10px] text-gray-500 font-extrabold uppercase block mb-1">CARD NUMBER</label>
              <div className="relative">
                <input
                  type="text"
                  maxLength={19}
                  placeholder="4000 1234 5678 9010"
                  required
                  value={cardNumber}
                  onChange={handleCardNumberChange}
                  className="w-full bg-white/5 border border-gray-800 rounded-lg pl-10 pr-3 py-2.5 text-xs text-white focus:outline-none focus:border-netflix font-mono"
                />
                <CreditCard size={16} className="text-gray-500 absolute left-3 top-3.5" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] text-gray-500 font-extrabold uppercase block mb-1">EXPIRY DATE</label>
                <input
                  type="text"
                  maxLength={5}
                  placeholder="MM/YY"
                  required
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                  className="w-full bg-white/5 border border-gray-800 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-netflix font-mono"
                />
              </div>
              <div>
                <label className="text-[10px] text-gray-500 font-extrabold uppercase block mb-1">CVV SECURE CODE</label>
                <input
                  type="password"
                  maxLength={3}
                  placeholder="123"
                  required
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value)}
                  className="w-full bg-white/5 border border-gray-800 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-netflix font-mono"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 border border-green-500/10 bg-green-500/5 p-3 rounded-lg text-[10px] text-green-400 mt-2">
              <Lock size={14} />
              <span>SSL Secured 256-bit AES encryption. Payments are safe and processed instantly.</span>
            </div>

            <button 
              type="submit"
              disabled={isProcessing}
              className="w-full py-3 bg-netflix hover:bg-red-700 text-white font-extrabold text-xs rounded-full tracking-wider uppercase transition shadow-lg mt-4 flex items-center justify-center gap-2"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Processing Transaction...
                </>
              ) : (
                `Complete Secure Payment - ${getPlanPrice(selectedPlan)}`
              )}
            </button>
          </form>
        </div>
      ) : (
        /* STANDARD PLAN SPEC SELECTOR LIST */
        <>
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 bg-netflix/20 border border-netflix/30 text-netflix rounded-full text-[10px] font-bold uppercase tracking-widest mb-3 animate-pulse">
              👑 Stream Premium
            </span>
            <h1 className="text-3xl md:text-5xl font-black text-white leading-tight tracking-tight">
              Unlock the Future of Entertainment
            </h1>
            <p className="text-sm text-gray-400 mt-3 max-w-lg mx-auto">
              Choose the tier that fits your screen count and cinematic quality wishes. Cancel easily anytime.
            </p>

            {/* Monthly vs Annual billing period switcher button */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button 
                onClick={() => setBillingPeriod('monthly')}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition ${
                  billingPeriod === 'monthly' 
                    ? 'bg-netflix text-white' 
                    : 'bg-white/5 text-gray-400'
                }`}
              >
                Monthly
              </button>
              <button 
                onClick={() => setBillingPeriod('annual')}
                className={`relative px-4 py-1.5 rounded-full text-xs font-bold transition flex items-center gap-1 ${
                  billingPeriod === 'annual' 
                    ? 'bg-netflix text-white' 
                    : 'bg-white/5 text-gray-400'
                }`}
              >
                Annual Billing
                <span className="absolute top-[-10px] right-[-15px] bg-green-500 text-black font-extrabold px-1.5 py-0.5 rounded text-[8px] tracking-wide transform rotate-12">
                  SAVE 20%
                </span>
              </button>
            </div>
          </div>

          {/* Pricing tier cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-stretch">
            {mockSubscriptionPlans.map(plan => {
              const isPopular = plan.popular;
              return (
                <div 
                  key={plan.id}
                  className={`glass-panel rounded-2xl p-6 flex flex-col justify-between transition duration-300 relative ${
                    isPopular 
                      ? 'border-netflix shadow-2xl scale-105 md:-translate-y-2 bg-gradient-to-b from-netflix/10 to-transparent' 
                      : 'hover:border-gray-800'
                  }`}
                >
                  {isPopular && (
                    <span className="absolute top-[-12px] left-1/2 transform -translate-x-1/2 bg-netflix border border-netflix text-white font-extrabold px-3 py-1 rounded-full text-[9px] tracking-widest uppercase flex items-center gap-1">
                      <Sparkles size={10} fill="currentColor" /> MOST POPULAR
                    </span>
                  )}
                  
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">{plan.name}</h3>
                    <div className="flex items-baseline mb-6">
                      <span className="text-3xl font-black text-white">{getPlanPrice(plan).split('/')[0]}</span>
                      <span className="text-xs text-gray-500 ml-1">/{getPlanPrice(plan).split('/')[1]}</span>
                    </div>

                    <div className="flex flex-col gap-3.5 border-t border-gray-900 pt-6">
                      {plan.features.map(f => (
                        <div key={f.name} className="flex items-start gap-2.5 text-xs text-gray-300">
                          {f.available ? (
                            <Check size={14} className="text-netflix mt-0.5" />
                          ) : (
                            <X size={14} className="text-gray-600 mt-0.5" />
                          )}
                          <span className={f.available ? 'text-gray-200' : 'text-gray-600 line-through'}>{f.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button 
                    onClick={() => {
                      setSelectedPlan(plan);
                      setPaymentStep('checkout');
                    }}
                    className={`w-full py-2.5 rounded-full text-xs font-bold tracking-wide uppercase transition mt-8 ${
                      isPopular 
                        ? 'bg-netflix text-white hover:bg-red-700 shadow-lg' 
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    Subscribe Tier
                  </button>
                </div>
              );
            })}
          </div>

          {/* Secure checkout assurances footer */}
          <div className="mt-16 text-center text-xs text-gray-500 border-t border-gray-900 pt-8 flex items-center justify-center gap-2">
            <ShieldCheck size={16} className="text-green-500" />
            <span>Encrypted billing connections. Choose cards, digital wallets, or local payment channels. Cancel in settings anytime.</span>
          </div>
        </>
      )}

    </div>
  );
}

export default SubscriptionPlans;
