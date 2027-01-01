import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS, type MenuCategory } from '../data/menuData';
import { useCart } from '../context/CartContext';
import { ResilientImage } from '../components/ResilientImage';
import { BeverageCardArt } from '../components/BeverageCardArt';
import { Reveal } from '../components/Reveal';

type FulfillmentMode = 'delivery' | 'pickup';
type PaymentMethod = 'card' | 'apple' | 'cod';

export const OrderPage: React.FC = () => {
  const {
    items,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    subtotal,
    discount,
    tax,
    deliveryFee,
    total,
    promoApplied,
    applyPromo,
    openDrawer,
  } = useCart();

  const [category, setCategory] = useState<'All' | MenuCategory>('All');
  const [search, setSearch] = useState('');
  const [fulfillment, setFulfillment] = useState<FulfillmentMode>('delivery');
  const [checkoutStep, setCheckoutStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [orderNumber, setOrderNumber] = useState('');
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState(false);

  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    address: '',
    notes: '',
  });
  const [payment, setPayment] = useState<PaymentMethod>('card');

  const filtered = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const catOk = category === 'All' || item.category === category;
      const q = search.trim().toLowerCase();
      const qOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [category, search]);

  const effectiveDelivery = fulfillment === 'pickup' ? 0 : deliveryFee;
  const effectiveTotal = Math.max(0, subtotal - discount) + tax + effectiveDelivery;

  const getQtyInCart = (id: string) =>
    items.find((entry) => entry.item.id === id)?.quantity || 0;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = `CRV-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderNumber(randomCode);
    setCheckoutStep('confirmed');
    clearCart();
  };

  if (checkoutStep === 'confirmed') {
    return (
      <div className="bg-charcoal text-cream min-h-screen pt-[72px] flex items-center justify-center px-5 py-20">
        <div className="max-w-lg w-full bg-charcoal-surface border border-charcoal-border p-8 md:p-12 text-center space-y-6">
          <div className="w-14 h-14 mx-auto bg-tomato text-cream flex items-center justify-center">
            <CheckCircle2 className="w-7 h-7" strokeWidth={2} />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-tomato font-semibold">
              Simulated Order Confirmed
            </p>
            <h1 className="mt-2 font-display text-5xl font-extrabold uppercase">
              Order {orderNumber}
            </h1>
            <p className="mt-3 text-sm text-earth-light leading-relaxed">
              Thanks{customer.name ? `, ${customer.name}` : ''}! Our kitchen crew has fired up the grill. Estimated {fulfillment === 'pickup' ? 'pickup ready' : 'delivery arrival'}:{' '}
              <span className="text-cream font-medium tabular-nums">
                {fulfillment === 'pickup' ? '18–22 min' : '30–40 min'}
              </span>.
            </p>
          </div>
          <div className="border-t border-b border-charcoal-border py-4 text-left space-y-2 text-xs text-earth-light">
            <div className="flex justify-between">
              <span>Method</span>
              <span className="text-cream uppercase">{fulfillment}</span>
            </div>
            <div className="flex justify-between">
              <span>Payment</span>
              <span className="text-cream uppercase">
                {payment === 'card' ? 'Card (Demo)' : payment === 'apple' ? 'Apple Pay (Demo)' : 'Cash on Delivery'}
              </span>
            </div>
            {fulfillment === 'delivery' && customer.address && (
              <div className="flex justify-between gap-4">
                <span>Address</span>
                <span className="text-cream text-right truncate">{customer.address}</span>
              </div>
            )}
          </div>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={() => setCheckoutStep('bag')}
              className="flex-1 bg-tomato hover:bg-tomato-hover text-cream text-xs font-semibold uppercase tracking-[0.08em] py-3.5 transition-colors cursor-pointer"
            >
              Order More Food
            </button>
            <Link
              to="/"
              className="flex-1 border border-charcoal-border hover:border-cream text-cream text-xs font-semibold uppercase tracking-[0.08em] py-3.5 transition-colors"
            >
              Back Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-charcoal text-cream min-h-screen pt-[72px] pb-24 lg:pb-16">
      {/* Top Banner */}
      <section className="max-w-[1380px] mx-auto px-5 md:px-10 pt-12 pb-10 border-b border-charcoal-border">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-tomato mb-2">
                Direct Kitchen Ordering · Demo Checkout
              </p>
              <h1 className="font-display font-extrabold text-[clamp(3rem,6.5vw,5.4rem)] leading-[0.9] uppercase tracking-tight">
                Order Online
              </h1>
            </div>

            {/* Fulfillment Segmented Control */}
            <div className="inline-flex border border-charcoal-border bg-charcoal-surface p-1 self-start md:self-auto">
              {(['delivery', 'pickup'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setFulfillment(mode)}
                  className={`px-5 py-2 text-xs font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer whitespace-nowrap ${
                    fulfillment === mode
                      ? 'bg-tomato text-cream'
                      : 'text-earth-light hover:text-cream'
                  }`}
                >
                  {mode === 'delivery' ? 'Delivery · 35m' : 'Pickup · 20m'}
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Main Split Workspace */}
      <div className="max-w-[1380px] mx-auto px-5 md:px-10 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* LEFT: Menu Catalog */}
        <div className="lg:col-span-8 space-y-6">
          {/* Category Filter + Search */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-charcoal-border">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              {(['All', ...MENU_CATEGORIES] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.07em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    category === cat
                      ? 'bg-cream text-charcoal'
                      : 'text-earth-light hover:text-cream'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative sm:w-56 shrink-0">
              <Search className="w-4 h-4 text-earth-light absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Quick search..."
                className="w-full bg-charcoal-surface border border-charcoal-border pl-9 pr-3 py-2 text-xs text-cream placeholder:text-earth-light focus:border-tomato focus:outline-none"
              />
            </div>
          </div>

          {/* Product Rows */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {filtered.map((item) => {
              const qty = getQtyInCart(item.id);
              return (
                <article
                  key={item.id}
                  className="bg-charcoal-surface border border-charcoal-border flex flex-col overflow-hidden group"
                >
                  <div className="relative aspect-[16/10] bg-charcoal-elevated overflow-hidden">
                    {item.image ? (
                      <ResilientImage
                        src={item.image}
                        alt={item.name}
                        objectPosition={item.imagePosition}
                        className="w-full h-full transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <BeverageCardArt
                        variant={item.beverageVariant || 'negroni'}
                        title={item.name}
                        className="w-full h-full"
                      />
                    )}
                  </div>

                  <div className="p-4 flex flex-col flex-1 justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.09em] text-earth-light mb-1">
                        <span>{item.category}</span>
                        {item.tag && <span className="text-tomato font-semibold">{item.tag}</span>}
                      </div>
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-[1.45rem] font-bold uppercase leading-tight text-cream">
                          {item.name}
                        </h3>
                        <span className="text-sm font-semibold tabular-nums text-cream shrink-0">
                          ${item.price.toFixed(2)}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-earth-light line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-charcoal-border">
                      <span className="text-[11px] text-earth-light">
                        {item.prepTime} · {item.calories}
                      </span>

                      {qty > 0 ? (
                        <div className="inline-flex items-center border border-tomato bg-charcoal">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, qty - 1)}
                            className="w-8 h-8 flex items-center justify-center text-cream hover:bg-tomato transition-colors cursor-pointer"
                            aria-label={`Remove one ${item.name}`}
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => addItem(item)}
                            className="w-8 h-8 flex items-center justify-center text-cream hover:bg-tomato transition-colors cursor-pointer"
                            aria-label={`Add one more ${item.name}`}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => addItem(item)}
                          className="inline-flex items-center gap-1.5 bg-tomato hover:bg-tomato-hover text-cream text-xs font-semibold uppercase tracking-[0.06em] px-3.5 py-2 transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* RIGHT: Sticky Cart & Checkout Sidebar */}
        <aside className="hidden lg:block lg:col-span-4 sticky top-[96px]">
          <div className="bg-charcoal-surface border border-charcoal-border">
            <div className="px-6 py-4 border-b border-charcoal-border flex items-center justify-between">
              <div className="flex items-center gap-2">
                {checkoutStep === 'checkout' && (
                  <button
                    type="button"
                    onClick={() => setCheckoutStep('bag')}
                    className="text-earth-light hover:text-cream mr-1 cursor-pointer"
                    aria-label="Back to cart"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                )}
                <h2 className="font-display text-2xl uppercase font-bold">
                  {checkoutStep === 'checkout' ? 'Checkout Details' : 'Your Bag'}
                </h2>
              </div>
              <span className="text-xs text-earth-light tabular-nums">
                {items.reduce((s, i) => s + i.quantity, 0)} items
              </span>
            </div>

            {items.length === 0 ? (
              <div className="p-8 text-center">
                <div className="w-12 h-12 mx-auto border border-charcoal-border flex items-center justify-center mb-4 text-earth-light">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <p className="font-display text-xl uppercase font-bold text-cream">
                  Bag is empty
                </p>
                <p className="text-xs text-earth-light mt-1.5 leading-relaxed">
                  Add burgers, wood-fired pizza, or sides from the menu to start your simulated order.
                </p>
              </div>
            ) : checkoutStep === 'bag' ? (
              <div className="p-6 space-y-5">
                <div className="max-h-[300px] overflow-y-auto divide-y divide-charcoal-border pr-1">
                  {items.map(({ item, quantity }) => (
                    <div key={item.id} className="py-3 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-cream truncate">{item.name}</p>
                        <div className="mt-2 inline-flex items-center border border-charcoal-border">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, quantity - 1)}
                            className="w-7 h-7 flex items-center justify-center hover:bg-charcoal-elevated cursor-pointer"
                            aria-label="Decrease"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-xs tabular-nums">{quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, quantity + 1)}
                            className="w-7 h-7 flex items-center justify-center hover:bg-charcoal-elevated cursor-pointer"
                            aria-label="Increase"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-sm font-semibold tabular-nums">
                          ${(item.price * quantity).toFixed(2)}
                        </p>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="mt-2 text-earth-light hover:text-tomato transition-colors cursor-pointer"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="w-3.5 h-3.5 ml-auto" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Promo code */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setPromoError(!applyPromo(promoInput));
                  }}
                  className="flex gap-2 pt-2 border-t border-charcoal-border"
                >
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => {
                      setPromoInput(e.target.value);
                      setPromoError(false);
                    }}
                    placeholder="Code: CRAVE15"
                    className="flex-1 bg-charcoal border border-charcoal-border px-3 py-2 text-xs text-cream placeholder:text-earth-light focus:border-tomato focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2 border border-charcoal-border hover:border-cream text-xs font-semibold uppercase tracking-wider cursor-pointer"
                  >
                    Apply
                  </button>
                </form>
                {promoError && (
                  <p className="text-xs text-tomato">Try code CRAVE15 for 15% off.</p>
                )}

                {/* Totals */}
                <div className="space-y-1.5 text-sm border-t border-charcoal-border pt-4">
                  <div className="flex justify-between text-earth-light">
                    <span>Subtotal</span>
                    <span className="tabular-nums">${subtotal.toFixed(2)}</span>
                  </div>
                  {promoApplied && (
                    <div className="flex justify-between text-tomato">
                      <span>CRAVE15 Discount</span>
                      <span className="tabular-nums">−${discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-earth-light">
                    <span>{fulfillment === 'pickup' ? 'Pickup' : 'Delivery'}</span>
                    <span className="tabular-nums">
                      {effectiveDelivery === 0 ? 'Free' : `$${effectiveDelivery.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-earth-light">
                    <span>Estimated tax</span>
                    <span className="tabular-nums">${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-base font-semibold text-cream pt-2 border-t border-charcoal-border">
                    <span>Total</span>
                    <span className="tabular-nums">${effectiveTotal.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setCheckoutStep('checkout')}
                  className="w-full bg-tomato hover:bg-tomato-hover text-cream text-xs font-semibold uppercase tracking-[0.08em] py-3.5 transition-colors cursor-pointer"
                >
                  Continue to Checkout
                </button>
              </div>
            ) : (
              /* Checkout Form Mockup */
              <form onSubmit={handlePlaceOrder} className="p-6 space-y-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.1em] text-earth-light mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={customer.name}
                    onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                    placeholder="Alex Rivera"
                    className="w-full bg-charcoal border border-charcoal-border px-3 py-2.5 text-sm text-cream placeholder:text-earth-light focus:border-tomato focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.1em] text-earth-light mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={customer.phone}
                    onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                    placeholder="(212) 555-0148"
                    className="w-full bg-charcoal border border-charcoal-border px-3 py-2.5 text-sm text-cream placeholder:text-earth-light focus:border-tomato focus:outline-none"
                  />
                </div>
                {fulfillment === 'delivery' && (
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.1em] text-earth-light mb-1">
                      Delivery Address
                    </label>
                    <input
                      type="text"
                      required
                      value={customer.address}
                      onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                      placeholder="88 Spring St, Apt 4B"
                      className="w-full bg-charcoal border border-charcoal-border px-3 py-2.5 text-sm text-cream placeholder:text-earth-light focus:border-tomato focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <p className="text-[11px] uppercase tracking-[0.1em] text-earth-light mb-2">
                    Payment (Mockup — No Charge)
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'card', label: 'Card' },
                      { id: 'apple', label: 'Pay' },
                      { id: 'cod', label: 'Cash' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPayment(opt.id as PaymentMethod)}
                        className={`py-2 text-xs font-semibold border transition-colors cursor-pointer ${
                          payment === opt.id
                            ? 'border-tomato bg-tomato/15 text-cream'
                            : 'border-charcoal-border text-earth-light hover:text-cream'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-charcoal-border flex items-center justify-between text-sm font-semibold">
                  <span>Order Total</span>
                  <span className="tabular-nums">${effectiveTotal.toFixed(2)}</span>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-tomato hover:bg-tomato-hover text-cream text-xs font-semibold uppercase tracking-[0.08em] py-3.5 transition-colors cursor-pointer"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Place Demo Order</span>
                </button>
              </form>
            )}
          </div>
        </aside>
      </div>

      {/* Mobile sticky summary bar (compact, well under 15% viewport height) */}
      {items.length > 0 && (
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-charcoal/95 backdrop-blur-md border-t border-charcoal-border px-4 py-3 flex items-center justify-between gap-4">
          <div className="text-xs">
            <p className="text-earth-light tabular-nums">
              {items.reduce((s, i) => s + i.quantity, 0)} items · {fulfillment}
            </p>
            <p className="text-base font-semibold text-cream tabular-nums">
              ${effectiveTotal.toFixed(2)}
            </p>
          </div>
          <button
            type="button"
            onClick={openDrawer}
            className="bg-tomato hover:bg-tomato-hover text-cream text-xs font-semibold uppercase tracking-[0.08em] px-5 py-3 whitespace-nowrap cursor-pointer"
          >
            View Bag & Checkout
          </button>
        </div>
      )}
    </div>
  );
};
