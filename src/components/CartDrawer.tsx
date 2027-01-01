import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { ResilientImage } from './ResilientImage';
import { BeverageCardArt } from './BeverageCardArt';

export const CartDrawer: React.FC = () => {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    subtotal,
    discount,
    tax,
    deliveryFee,
    total,
    promoApplied,
    applyPromo,
  } = useCart();

  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isDrawerOpen) closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = applyPromo(promoInput);
    setPromoError(!ok);
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="Order bag">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeDrawer}
            className="absolute inset-0 bg-black/70 backdrop-blur-[2px]"
          />

          {/* Slide-over drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 top-0 bottom-0 w-full max-w-[440px] bg-charcoal border-l border-charcoal-border flex flex-col text-cream shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-charcoal-border">
              <div>
                <h2 className="font-display text-2xl font-bold uppercase tracking-wide">
                  Your Order
                </h2>
                <p className="text-xs text-earth-light mt-0.5 tabular-nums">
                  {items.reduce((s, e) => s + e.quantity, 0)} items · Free delivery over $45
                </p>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                className="w-10 h-10 flex items-center justify-center text-earth-light hover:text-cream transition-colors cursor-pointer"
                aria-label="Close order bag"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items list */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 border border-charcoal-border flex items-center justify-center mb-5 text-earth-light">
                    <ShoppingBag className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-2xl uppercase tracking-wide text-cream">
                    Your bag is empty
                  </h3>
                  <p className="text-sm text-earth-light mt-2 max-w-[260px] leading-relaxed">
                    Start with a Double Crave Smash or a blistered sourdough pizza fresh off our oak deck.
                  </p>
                  <Link
                    to="/menu"
                    onClick={closeDrawer}
                    className="mt-7 inline-flex items-center gap-2 bg-tomato hover:bg-tomato-hover text-cream text-xs font-semibold tracking-[0.06em] uppercase px-6 py-3 transition-colors"
                  >
                    <span>Explore Menu</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-charcoal-border">
                  {items.map(({ item, quantity }) => (
                    <div key={item.id} className="py-4 flex gap-4">
                      <div className="w-20 h-20 shrink-0 overflow-hidden bg-charcoal-surface">
                        {item.image ? (
                          <ResilientImage
                            src={item.image}
                            alt={item.name}
                            objectPosition={item.imagePosition}
                            className="w-full h-full"
                          />
                        ) : (
                          <BeverageCardArt
                            variant={item.beverageVariant || 'negroni'}
                            title={item.name}
                            className="w-full h-full !p-1.5"
                          />
                        )}
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-[11px] uppercase tracking-[0.08em] text-earth-light">
                              {item.category}
                            </p>
                            <h4 className="font-medium text-sm text-cream leading-snug truncate">
                              {item.name}
                            </h4>
                          </div>
                          <span className="text-sm font-semibold text-cream tabular-nums shrink-0">
                            ${(item.price * quantity).toFixed(2)}
                          </span>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center border border-charcoal-border">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, quantity - 1)}
                              className="w-8 h-8 flex items-center justify-center text-cream hover:bg-charcoal-elevated transition-colors cursor-pointer"
                              aria-label={`Decrease quantity of ${item.name}`}
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-8 text-center text-xs font-semibold tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, quantity + 1)}
                              className="w-8 h-8 flex items-center justify-center text-cream hover:bg-charcoal-elevated transition-colors cursor-pointer"
                              aria-label={`Increase quantity of ${item.name}`}
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="inline-flex items-center gap-1 text-xs text-earth-light hover:text-tomato transition-colors cursor-pointer"
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer totals */}
            {items.length > 0 && (
              <div className="border-t border-charcoal-border px-6 py-5 bg-charcoal-surface space-y-4">
                <form onSubmit={handlePromoSubmit} className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => {
                      setPromoInput(e.target.value);
                      setPromoError(false);
                    }}
                    placeholder="Promo code (try CRAVE15)"
                    className="flex-1 bg-charcoal border border-charcoal-border px-3 py-2 text-xs text-cream placeholder:text-earth-light focus:border-tomato focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-semibold uppercase tracking-wider border border-charcoal-border text-cream hover:border-cream transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Apply
                  </button>
                </form>
                {promoError && (
                  <p className="text-xs text-tomato">
                    Invalid code. Use CRAVE15 for 15% off your order.
                  </p>
                )}
                {promoApplied && (
                  <p className="text-xs text-cream/90">
                    CRAVE15 applied — saving <span className="tabular-nums">${discount.toFixed(2)}</span>.
                  </p>
                )}

                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-earth-light">
                    <span>Subtotal</span>
                    <span className="tabular-nums">${subtotal.toFixed(2)}</span>
                  </div>
                  {promoApplied && (
                    <div className="flex justify-between text-tomato">
                      <span>Discount (15%)</span>
                      <span className="tabular-nums">−${discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-earth-light">
                    <span>Delivery</span>
                    <span className="tabular-nums">
                      {deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-earth-light">
                    <span>Estimated tax</span>
                    <span className="tabular-nums">${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-base font-semibold text-cream pt-2 border-t border-charcoal-border">
                    <span>Total</span>
                    <span className="tabular-nums">${total.toFixed(2)}</span>
                  </div>
                </div>

                <Link
                  to="/order"
                  onClick={closeDrawer}
                  className="w-full inline-flex items-center justify-center gap-2 bg-tomato hover:bg-tomato-hover text-cream text-xs font-semibold tracking-[0.08em] uppercase py-3.5 transition-colors"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
