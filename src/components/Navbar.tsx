import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/menu', label: 'Menu' },
  { to: '/order', label: 'Order' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Visit' },
];

export const Navbar: React.FC = () => {
  const { totalItems, openDrawer } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          scrolled || mobileOpen
            ? 'bg-charcoal/95 backdrop-blur-md border-b border-charcoal-border'
            : 'bg-gradient-to-b from-charcoal/85 via-charcoal/40 to-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1380px] mx-auto px-5 md:px-10 h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <Link
            to="/"
            className="font-display font-extrabold text-[1.95rem] leading-none tracking-[0.02em] text-cream whitespace-nowrap shrink-0 hover:text-tomato transition-colors"
            aria-label="CRAVE Home"
          >
            CRAVE
          </Link>

          {/* Zone 2: Five concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-[14px] font-medium tracking-[0.02em]"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `relative py-1 whitespace-nowrap shrink-0 transition-colors group ${
                    isActive ? 'text-cream' : 'text-earth-light hover:text-cream'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.label}</span>
                    <span
                      className={`absolute left-0 right-0 -bottom-[2px] h-[1.5px] bg-tomato transition-transform duration-200 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={openDrawer}
              className="flex items-center gap-2 bg-tomato hover:bg-tomato-hover text-cream text-[13px] font-semibold tracking-[0.04em] px-4 py-2.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              aria-label={`Open order bag with ${totalItems} items`}
            >
              <ShoppingBag className="w-4 h-4" strokeWidth={1.8} />
              <span>Bag</span>
              <span className="tabular-nums opacity-90">({totalItems})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden flex items-center justify-center w-10 h-10 text-cream hover:text-tomato transition-colors cursor-pointer shrink-0"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Animated mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-charcoal pt-[88px] px-6 pb-8 flex flex-col justify-between md:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-charcoal-border">
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.3 }}
                >
                  <NavLink
                    to={link.to}
                    end={link.end}
                    className={({ isActive }) =>
                      `flex items-baseline justify-between py-5 font-display text-5xl font-bold uppercase tracking-tight transition-colors ${
                        isActive ? 'text-tomato' : 'text-cream hover:text-tomato'
                      }`
                    }
                  >
                    <span>{link.label}</span>
                    <span className="font-sans text-xs tracking-widest text-earth-light tabular-nums">
                      0{idx + 1}
                    </span>
                  </NavLink>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.22, duration: 0.3 }}
              >
                <NavLink
                  to="/campaign"
                  className={({ isActive }) =>
                    `flex items-baseline justify-between py-5 font-display text-5xl font-bold uppercase tracking-tight transition-colors ${
                      isActive ? 'text-tomato' : 'text-cream hover:text-tomato'
                    }`
                  }
                >
                  <span>Campaign</span>
                  <span className="font-sans text-xs tracking-widest text-earth-light tabular-nums">
                    06
                  </span>
                </NavLink>
              </motion.div>
            </nav>

            <div className="pt-8 border-t border-charcoal-border text-sm text-earth-light space-y-2">
              <p className="text-cream font-medium">142 Crosby Street, SoHo, New York</p>
              <p>Open daily · Late-night Fri–Sat until 1:00 AM</p>
              <p className="text-tomato pt-1">hello@cravekitchen.com</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
