import React, { useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  Instagram,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { OPENING_HOURS } from '../data/menuData';
import { InteractiveLocationMap } from '../components/InteractiveLocationMap';
import { Reveal } from '../components/Reveal';
import { Link } from 'react-router-dom';

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '2026-12-28',
    time: '7:30 PM',
    guests: '2 Guests',
    notes: '',
  });
  const [confirmed, setConfirmed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmed(true);
  };

  return (
    <div className="bg-charcoal text-cream min-h-screen pt-[72px]">
      {/* Masthead */}
      <section className="max-w-[1380px] mx-auto px-5 md:px-10 pt-14 md:pt-20 pb-12 border-b border-charcoal-border">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-tomato mb-3">
            SoHo Flagship · New York
          </p>
          <h1 className="font-display font-extrabold text-[clamp(3.2rem,7vw,6.2rem)] leading-[0.88] uppercase tracking-tight">
            Contact & Visit
          </h1>
        </Reveal>
      </section>

      {/* Main Split: Details + Reservation Form */}
      <section className="max-w-[1380px] mx-auto px-5 md:px-10 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: Location, Hours & Contact Info */}
        <div className="lg:col-span-5 space-y-10">
          <Reveal>
            <div className="space-y-6">
              <div>
                <p className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-tomato font-semibold mb-2">
                  <MapPin className="w-4 h-4" />
                  Location
                </p>
                <p className="font-display text-3xl uppercase font-bold leading-tight">
                  142 Crosby Street
                </p>
                <p className="text-sm text-earth-light mt-1">
                  SoHo, New York, NY 10012 · Between Prince & E Houston
                </p>
              </div>

              <div className="pt-6 border-t border-charcoal-border">
                <p className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-tomato font-semibold mb-3">
                  <Clock className="w-4 h-4" />
                  Opening Hours
                </p>
                <ul className="space-y-2.5 text-sm">
                  {OPENING_HOURS.map((row) => (
                    <li key={row.day} className="flex items-baseline justify-between gap-4">
                      <span className="text-earth-light">{row.day}</span>
                      <span className="text-cream tabular-nums font-medium">{row.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-charcoal-border space-y-3 text-sm">
                <a
                  href="tel:+12125550194"
                  className="flex items-center justify-between py-1 text-cream hover:text-tomato transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-tomato" />
                    <span className="tabular-nums">(212) 555-0194</span>
                  </span>
                  <span className="text-xs text-earth-light">Call Host</span>
                </a>
                <a
                  href="mailto:hello@cravekitchen.com"
                  className="flex items-center justify-between py-1 text-cream hover:text-tomato transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-tomato" />
                    <span>hello@cravekitchen.com</span>
                  </span>
                  <span className="text-xs text-earth-light">Press & Events</span>
                </a>
                <Link
                  to="/campaign"
                  className="flex items-center justify-between py-1 text-cream hover:text-tomato transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Instagram className="w-4 h-4 text-tomato" />
                    <span>@cravekitchen.nyc</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-earth-light" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right: Reservation Form UI */}
        <Reveal delay={0.08} className="lg:col-span-7">
          <div className="bg-charcoal-surface border border-charcoal-border p-7 md:p-10">
            {confirmed ? (
              <div className="py-12 text-center space-y-5">
                <div className="w-14 h-14 mx-auto bg-tomato text-cream flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h2 className="font-display text-4xl font-extrabold uppercase">
                  Table Request Received
                </h2>
                <p className="text-sm text-earth-light max-w-md mx-auto leading-relaxed">
                  We have penciled in <span className="text-cream font-medium">{form.guests}</span> for{' '}
                  <span className="text-cream font-medium">{form.name}</span> on{' '}
                  <span className="text-cream font-medium tabular-nums">{form.date}</span> at{' '}
                  <span className="text-cream font-medium tabular-nums">{form.time}</span>. Confirmation sent to {form.email}.
                </p>
                <p className="text-xs text-earth-light">
                  (Demo booking — no real reservation has been placed.)
                </p>
                <button
                  type="button"
                  onClick={() => setConfirmed(false)}
                  className="mt-2 bg-cream hover:bg-tomato text-charcoal hover:text-cream text-xs font-semibold uppercase tracking-[0.08em] px-7 py-3 transition-colors cursor-pointer"
                >
                  Make Another Request
                </button>
              </div>
            ) : (
              <>
                <div className="pb-6 mb-6 border-b border-charcoal-border flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-tomato font-semibold flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      Book a Table
                    </p>
                    <h2 className="font-display text-4xl font-extrabold uppercase mt-1 leading-none">
                      Reserve Your Spot
                    </h2>
                  </div>
                  <span className="text-xs text-earth-light hidden sm:inline">
                    Bar held nightly for walk-ins
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.1em] text-earth-light mb-1.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Jordan Hayes"
                        className="w-full bg-charcoal border border-charcoal-border px-3.5 py-3 text-sm text-cream placeholder:text-earth-light focus:border-tomato focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.1em] text-earth-light mb-1.5">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="jordan@studio.com"
                        className="w-full bg-charcoal border border-charcoal-border px-3.5 py-3 text-sm text-cream placeholder:text-earth-light focus:border-tomato focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.1em] text-earth-light mb-1.5">
                        Date
                      </label>
                      <input
                        type="date"
                        required
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="w-full bg-charcoal border border-charcoal-border px-3.5 py-3 text-sm text-cream focus:border-tomato focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.1em] text-earth-light mb-1.5">
                        Time
                      </label>
                      <select
                        value={form.time}
                        onChange={(e) => setForm({ ...form, time: e.target.value })}
                        className="w-full bg-charcoal border border-charcoal-border px-3.5 py-3 text-sm text-cream focus:border-tomato focus:outline-none"
                      >
                        {['5:30 PM', '6:15 PM', '7:00 PM', '7:30 PM', '8:15 PM', '9:00 PM', '10:00 PM'].map(
                          (slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          )
                        )}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.1em] text-earth-light mb-1.5">
                        Party Size
                      </label>
                      <select
                        value={form.guests}
                        onChange={(e) => setForm({ ...form, guests: e.target.value })}
                        className="w-full bg-charcoal border border-charcoal-border px-3.5 py-3 text-sm text-cream focus:border-tomato focus:outline-none"
                      >
                        {['1 Guest', '2 Guests', '3 Guests', '4 Guests', '6 Guests', '8+ Private Table'].map(
                          (size) => (
                            <option key={size} value={size}>
                              {size}
                            </option>
                          )
                        )}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.1em] text-earth-light mb-1.5">
                      Notes or Dietary Requests (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder="Chef counter preferred, celebrating a birthday, allergies..."
                      className="w-full bg-charcoal border border-charcoal-border px-3.5 py-3 text-sm text-cream placeholder:text-earth-light focus:border-tomato focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-tomato hover:bg-tomato-hover text-cream text-xs font-semibold uppercase tracking-[0.1em] py-4 transition-colors cursor-pointer"
                  >
                    Confirm Reservation Request
                  </button>
                </form>
              </>
            )}
          </div>
        </Reveal>
      </section>

      {/* Stylized Interactive Location Map */}
      <section className="max-w-[1380px] mx-auto px-5 md:px-10 pb-20 md:pb-28">
        <Reveal>
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-tomato font-semibold mb-1.5">
                Find Us in SoHo
              </p>
              <h2 className="font-display text-4xl font-extrabold uppercase leading-none">
                Interactive Neighborhood Map
              </h2>
            </div>
            <span className="text-xs text-earth-light">
              Tap subway markers or use zoom controls
            </span>
          </div>

          <InteractiveLocationMap />
        </Reveal>
      </section>
    </div>
  );
};
