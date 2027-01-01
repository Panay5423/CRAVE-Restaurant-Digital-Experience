import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { OPENING_HOURS } from '../data/menuData';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-charcoal text-cream border-t border-charcoal-border">
      <div className="max-w-[1380px] mx-auto px-5 md:px-10 pt-16 md:pt-24 pb-12">
        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-charcoal-border">
          {/* Brand column */}
          <div className="md:col-span-5 space-y-5">
            <Link
              to="/"
              className="font-display font-extrabold text-[3.5rem] md:text-[4.5rem] leading-none tracking-tight text-cream block"
            >
              CRAVE<span className="text-tomato">.</span>
            </Link>
            <p className="text-sm text-earth-light max-w-sm leading-relaxed">
              Good food. Great mood. Wood-fired sourdough, lacy wagyu smash burgers, and fiery handmade pasta served daily in the heart of SoHo.
            </p>

            {/* Newsletter */}
            <div className="pt-3 max-w-sm">
              <p className="text-xs uppercase tracking-[0.12em] text-cream mb-3">
                Get first dibs on seasonal drops
              </p>
              {subscribed ? (
                <p className="text-sm text-tomato font-medium">
                  You are on the list. Watch your inbox for our next menu drop.
                </p>
              ) : (
                <form onSubmit={handleSubscribe} className="flex border-b border-charcoal-border focus-within:border-tomato transition-colors">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    aria-label="Email address for menu drops"
                    className="flex-1 bg-transparent py-2.5 text-sm text-cream placeholder:text-earth-light focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="text-xs font-semibold uppercase tracking-[0.1em] text-cream hover:text-tomato transition-colors px-2 cursor-pointer whitespace-nowrap"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.14em] text-earth-light">Explore</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { to: '/', label: 'Home' },
                { to: '/menu', label: 'Our Menu' },
                { to: '/order', label: 'Order Online' },
                { to: '/about', label: 'About Us' },
                { to: '/campaign', label: 'Social Campaign' },
                { to: '/contact', label: 'Contact & Visit' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-cream/85 hover:text-tomato transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.14em] text-earth-light">Hours</h3>
            <ul className="space-y-2 text-sm text-cream/85">
              {OPENING_HOURS.map((row) => (
                <li key={row.day} className="flex flex-col">
                  <span className="text-earth-light text-xs">{row.day}</span>
                  <span className="tabular-nums">{row.hours}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.14em] text-earth-light">Visit</h3>
            <div className="space-y-3 text-sm text-cream/85">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-tomato shrink-0 mt-0.5" />
                <span>142 Crosby Street<br />SoHo, NY 10012</span>
              </p>
              <a
                href="tel:+12125550194"
                className="flex items-center gap-2 hover:text-tomato transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-tomato shrink-0" />
                <span>(212) 555-0194</span>
              </a>
              <a
                href="mailto:hello@cravekitchen.com"
                className="flex items-center gap-2 hover:text-tomato transition-colors"
              >
                <Mail className="w-4 h-4 text-tomato shrink-0" />
                <span className="truncate">hello@cravekitchen.com</span>
              </a>
              <Link
                to="/campaign"
                className="inline-flex items-center gap-1.5 pt-2 text-xs uppercase tracking-[0.08em] text-cream hover:text-tomato transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>@cravekitchen.nyc</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-earth-light">
          <p>© {new Date().getFullYear()} CRAVE Kitchen Group. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>SoHo Flagship · New York</span>
            <span>Dine-in · Pickup · Delivery</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
