import React, { useState } from 'react';
import { User } from '../types';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PricingViewProps {
  user: User;
  onUpdatePlan: () => void;
}

export const PricingView: React.FC<PricingViewProps> = ({
  user,
  onUpdatePlan,
}) => {
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [checkoutItem, setCheckoutItem] = useState<{ name: string; price: string; action: () => void } | null>(null);
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);

  const handleTriggerCheckout = (name: string, price: string, action: () => void) => {
    setCheckoutItem({ name, price, action });
    setShowCheckoutModal(true);
    setPurchaseSuccess(false);
  };

  const handleConfirmPurchase = () => {
    if (!checkoutItem) return;
    // Trigger action
    checkoutItem.action();
    setPurchaseSuccess(true);
    setTimeout(() => {
      setShowCheckoutModal(false);
      setCheckoutItem(null);
      setPurchaseSuccess(false);
    }, 1800);
  };

  return (
    <div className="space-y-12 animate-fadeIn max-w-5xl mx-auto pb-12 transition-colors duration-300">
      {/* Top Header */}
      <div className="text-center space-y-3">
        <h2 className="text-4xl font-display font-bold text-[#1b1c1c] dark:text-zinc-100 tracking-tight transition-colors">
          Choose your path
        </h2>
        <p className="text-sm text-gray-500 dark:text-zinc-400 font-sans max-w-lg mx-auto transition-colors">
          Simple, organic pricing for minds that need room to grow.
        </p>
      </div>

      {/* Pricing Cards (2 columns) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* Free Card */}
        <div className="bg-[#fcfaf9] dark:bg-zinc-900/50 border border-[#eae8e7] dark:border-zinc-800/80 rounded-[24px] p-8 flex flex-col justify-between shadow-sm relative overflow-hidden h-[460px] transition-colors duration-300">
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-2xl font-display font-bold text-[#4A5D4E] dark:text-[#BFE982]">Free</h3>
              </div>
              <p className="text-xs text-gray-400 dark:text-zinc-500 mt-1">Perfect for planting your first ideas.</p>
            </div>

            <div className="pt-2 flex items-baseline gap-1">
              <span className="text-4xl font-display font-bold text-[#4A5D4E] dark:text-zinc-100 italic">$0</span>
              <span className="text-xs text-gray-400 dark:text-zinc-500">/ forever</span>
            </div>

            {/* List of features */}
            <ul className="space-y-4">
              <li className="flex items-start gap-2.5 text-xs text-gray-600 dark:text-zinc-300">
                <span className="text-[#D27D56] shrink-0 mt-0.5">🍃</span>
                <span>Up to 10 notes capacity</span>
              </li>
              <li className="flex items-start gap-2.5 text-xs text-gray-600 dark:text-zinc-300">
                <span className="text-[#D27D56] shrink-0 mt-0.5">🍃</span>
                <span>Basic categorization & filtering</span>
              </li>
              <li className="flex items-start gap-2.5 text-xs text-gray-600 dark:text-zinc-300">
                <span className="text-[#D27D56] shrink-0 mt-0.5">🍃</span>
                <span>Text formatting & local persistence</span>
              </li>
            </ul>
          </div>

          <button
            disabled={user.plan === 'Free'}
            className={`w-full py-3 px-4 rounded-xl text-xs font-semibold tracking-wider text-center transition-all ${
              user.plan === 'Free'
                ? 'bg-gray-100 dark:bg-zinc-800 text-gray-400 dark:text-zinc-500 border border-gray-200 dark:border-zinc-700/80 cursor-not-allowed font-bold'
                : 'bg-white dark:bg-zinc-850 border border-[#eae8e7] dark:border-zinc-700 text-gray-600 dark:text-zinc-300 hover:bg-[#f6f3f2] dark:hover:bg-zinc-800 cursor-pointer'
            }`}
          >
            {user.plan === 'Free' ? 'Current Plan' : 'Downgrade to Free'}
          </button>
        </div>

        {/* Pro Card (Paid) */}
        <div className="bg-[#D27D56] border border-[#b7613a] dark:border-[#b7613a]/80 rounded-[24px] p-8 flex flex-col justify-between shadow-[0_12px_36px_rgba(210,125,86,0.15)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.3)] relative overflow-hidden text-white h-[460px] transition-colors duration-300">
          {/* Subtle Silhouette Background Watermark (Pine Tree) */}
          <div className="absolute right-4 bottom-12 w-48 h-48 opacity-10 pointer-events-none">
            <svg viewBox="0 0 100 120" className="w-full h-full fill-white">
              <path d="M50,10 L80,50 L65,50 L85,85 L58,85 L58,110 L42,110 L42,85 L15,85 L35,50 L20,50 Z" />
            </svg>
          </div>

          <div className="space-y-6 relative z-10">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-display font-bold">Pro</h3>
                <p className="text-xs text-orange-100 mt-1">Let your thoughts branch out wildly.</p>
              </div>
              <span className="bg-white/15 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-white/10 shadow-inner">
                Most Popular
              </span>
            </div>

            <div className="pt-2 flex items-baseline gap-1">
              <span className="text-4xl font-display font-bold italic">$8</span>
              <span className="text-xs text-orange-100">/ month</span>
            </div>

            {/* List of features */}
            <ul className="space-y-4">
              <li className="flex items-start gap-2.5 text-xs text-orange-50">
                <span className="text-orange-200 shrink-0 mt-0.5">🌟</span>
                <span>Expanded capacity up to 100 notes</span>
              </li>
              <li className="flex items-start gap-2.5 text-xs text-orange-50">
                <span className="text-orange-200 shrink-0 mt-0.5">🌟</span>
                <span>Advanced organic tags & categories</span>
              </li>
              <li className="flex items-start gap-2.5 text-xs text-orange-50">
                <span className="text-orange-200 shrink-0 mt-0.5">🌟</span>
                <span>Priority orchard master support</span>
              </li>
            </ul>
          </div>

          <button
            onClick={() => {
              if (user.plan === 'Pro') return;
              handleTriggerCheckout('Pro Monthly Subscription', '$8.00', onUpdatePlan);
            }}
            className={`w-full py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider text-center transition-all relative z-10 ${
              user.plan === 'Pro'
                ? 'bg-white/25 text-white border border-white/20 cursor-not-allowed'
                : 'bg-white text-[#924a28] hover:bg-orange-50 shadow-md hover:-translate-y-0.5 active:translate-y-0 cursor-pointer'
            }`}
          >
            {user.plan === 'Pro' ? 'Current Plan' : 'Subscribe to Pro'}
          </button>
        </div>
      </div>

      {/* Checkout Simulator Modal */}
      <AnimatePresence>
        {showCheckoutModal && checkoutItem && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-zinc-900 border border-[#eae8e7] dark:border-zinc-800 rounded-[24px] p-8 max-w-sm w-full text-center space-y-6 shadow-xl dark:shadow-[0_8px_32px_rgba(0,0,0,0.4)] relative transition-colors duration-300"
            >
              <button
                onClick={() => setShowCheckoutModal(false)}
                className="absolute top-4 right-4 text-gray-400 dark:text-zinc-500 hover:text-gray-600 dark:hover:text-zinc-350 cursor-pointer"
              >
                <span className="text-xl">×</span>
              </button>

              {purchaseSuccess ? (
                <div className="space-y-4 py-4 animate-scaleUp">
                  <div className="w-16 h-16 bg-[#4A5D4E]/10 dark:bg-[#4A5D4E]/20 rounded-full flex items-center justify-center mx-auto text-[#4A5D4E] dark:text-[#BFE982]">
                    <CheckCircle2 size={32} />
                  </div>
                  <div>
                    <h4 className="text-xl font-display font-bold text-gray-800 dark:text-zinc-100">Payment Successful!</h4>
                    <p className="text-xs text-gray-400 dark:text-zinc-500 font-sans mt-1">Thank you for supporting NotesApp!</p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#D27D56] dark:text-[#FE9358] bg-orange-50 dark:bg-orange-950/20 px-3 py-1 rounded-full border border-orange-100 dark:border-orange-900/30">
                      SECURE CHECKOUT DEMO
                    </span>
                    <h4 className="text-2xl font-display font-bold text-gray-800 dark:text-zinc-100 pt-2">{checkoutItem.name}</h4>
                    <p className="text-xs text-gray-400 dark:text-zinc-500 font-sans">Simulating checkout payment flow safely in preview.</p>
                  </div>

                  <div className="bg-[#f6f3f2] dark:bg-zinc-950 border border-transparent dark:border-zinc-800/80 rounded-xl p-4 flex justify-between items-center text-left transition-colors duration-300">
                    <div>
                      <p className="text-[10px] text-gray-400 dark:text-zinc-500 font-bold uppercase">Item Total</p>
                      <p className="text-xs font-semibold text-gray-700 dark:text-zinc-300">{checkoutItem.name}</p>
                    </div>
                    <span className="text-xl font-display font-bold text-[#4A5D4E] dark:text-[#BFE982] italic">{checkoutItem.price}</span>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => setShowCheckoutModal(false)}
                      className="flex-1 py-3 border border-[#eae8e7] dark:border-zinc-700 hover:bg-[#f6f3f2] dark:hover:bg-zinc-850 text-xs font-semibold text-gray-700 dark:text-zinc-300 rounded-xl transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleConfirmPurchase}
                      className="flex-1 py-3 bg-[#4A5D4E] hover:bg-[#3d4d40] text-white text-xs font-bold rounded-xl transition-all cursor-pointer shadow-md"
                    >
                      Complete Purchase
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
