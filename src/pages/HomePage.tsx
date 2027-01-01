import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowRight, Flame, Star } from 'lucide-react';
import { ASSETS, MENU_ITEMS, TESTIMONIALS } from '../data/menuData';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal, TextMaskReveal } from '../components/Reveal';
import { MenuDishCard } from '../components/MenuDishCard';
import { SocialCampaignSection } from '../components/SocialCampaignSection';

export const HomePage: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(heroScroll, [0, 1], ['0%', '14%']);
  const heroTextY = useTransform(heroScroll, [0, 1], ['0%', '-10%']);
  const floatCardY = useTransform(heroScroll, [0, 1], ['0%', '-28%']);

  const ambienceRef = useRef<HTMLElement>(null);
  const { scrollYProgress: ambienceScroll } = useScroll({
    target: ambienceRef,
    offset: ['start end', 'end start'],
  });
  const ambienceY = useTransform(ambienceScroll, [0, 1], ['-6%', '6%']);

  const bestsellers = MENU_ITEMS.filter((item) =>
    ['double-crave-smash', 'diavola-burrata', 'spicy-vodka-rigatoni', 'truffle-parmesan-fries', 'skillet-cookie-gelato', 'blood-orange-spritz'].includes(item.id)
  );

  return (
    <div className="bg-charcoal text-cream">
      {/* 1. FULL-SCREEN CINEMATIC HERO */}
      <section
        ref={heroRef}
        className="relative min-h-[92vh] lg:min-h-screen w-full flex items-center overflow-hidden bg-charcoal pt-[72px]"
      >
        {/* Parallax Hero Background Image */}
        <motion.div
          style={{ y: heroImageY }}
          className="absolute inset-0 scale-[1.06] pointer-events-none"
        >
          <ResilientImage
            src={ASSETS.heroBurger}
            alt="Double smashed wagyu beef burger with melted cheddar and house chili relish"
            objectPosition="68% 52%"
            loading="eager"
            className="w-full h-full"
          />
        </motion.div>

        {/* Measured editorial scrim keeping left typography razor crisp */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#111110]/95 via-[#111110]/65 to-[#111110]/20 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111110] via-transparent to-[#111110]/55 pointer-events-none" />

        {/* Hero Foreground Content */}
        <div className="relative z-10 max-w-[1380px] mx-auto w-full px-5 md:px-10 py-14 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <motion.div style={{ y: heroTextY }} className="lg:col-span-7 max-w-2xl">
              <p className="text-xs md:text-[13px] font-semibold uppercase tracking-[0.2em] text-tomato mb-5">
                Good food. Great mood. · SoHo Flagship
              </p>

              <h1 className="font-display font-extrabold text-[clamp(3.6rem,8.4vw,7.4rem)] leading-[0.88] uppercase tracking-[-0.015em] text-cream headline-balance">
                <TextMaskReveal delay={0.08}>Your Cravings.</TextMaskReveal>
                <TextMaskReveal delay={0.2}>
                  Our <span className="text-tomato">Obsession.</span>
                </TextMaskReveal>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42, duration: 0.6 }}
                className="mt-6 text-base md:text-lg text-cream/80 max-w-[46ch] leading-relaxed"
              >
                Dry-aged wagyu smashed crisp to lace, 72-hour sourdough baked over white oak, and fiery handmade pasta built for loud tables and late nights.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.56, duration: 0.6 }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <Link
                  to="/order"
                  className="inline-flex items-center gap-2.5 bg-tomato hover:bg-tomato-hover text-cream text-xs md:text-[13px] font-semibold uppercase tracking-[0.09em] px-8 py-4 transition-colors whitespace-nowrap"
                >
                  <span>Order Now</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2.5 border border-cream/35 hover:border-cream hover:bg-cream/5 text-cream text-xs md:text-[13px] font-semibold uppercase tracking-[0.09em] px-8 py-4 transition-colors whitespace-nowrap"
                >
                  <span>Explore Menu</span>
                </Link>
              </motion.div>
            </motion.div>

            {/* Animated floating culinary accent card (desktop) */}
            <motion.div
              style={{ y: floatCardY }}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.7 }}
              className="hidden lg:flex lg:col-span-5 justify-end"
            >
              <div className="w-[270px] bg-charcoal/90 backdrop-blur-md border border-charcoal-border p-4 shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 shrink-0 overflow-hidden bg-charcoal-elevated">
                    <ResilientImage
                      src={ASSETS.pasta}
                      alt="Fiery Tomato Vodka Rigatoni"
                      className="w-full h-full"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.14em] text-tomato font-semibold flex items-center gap-1">
                      <Flame className="w-3 h-3" />
                      Trending Tonight
                    </p>
                    <p className="font-display text-lg uppercase font-bold leading-tight text-cream truncate mt-0.5">
                      Vodka Rigatoni
                    </p>
                    <p className="text-xs text-earth-light tabular-nums mt-0.5">
                      $21.50 · 14 min
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom anchor metadata */}
          <div className="mt-14 pt-6 border-t border-cream/15 flex flex-wrap items-center justify-between gap-4 text-xs text-earth-light">
            <span>142 Crosby Street, SoHo · Open daily until 11 PM (Fri–Sat 1 AM)</span>
            <Link
              to="/menu"
              className="inline-flex items-center gap-1.5 text-cream hover:text-tomato transition-colors uppercase tracking-[0.1em]"
            >
              <span>Browse Full Menu</span>
              <ArrowDownRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Editorial Marquee Strip */}
      <div className="bg-tomato text-cream py-3.5 overflow-hidden border-y border-tomato-hover">
        <div className="animate-marquee font-display text-xl md:text-2xl font-bold uppercase tracking-[0.1em] whitespace-nowrap">
          {[...Array(2)].map((_, i) => (
            <span key={i} className="inline-flex items-center gap-10 pr-10">
              <span>Good Food. Great Mood.</span>
              <span aria-hidden="true">·</span>
              <span>Dry-Aged Smash Burgers</span>
              <span aria-hidden="true">·</span>
              <span>72-Hour Oak-Fired Sourdough</span>
              <span aria-hidden="true">·</span>
              <span>Fiery Handmade Rigatoni</span>
              <span aria-hidden="true">·</span>
              <span>Feed Your Cravings</span>
              <span aria-hidden="true">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* 2. BRAND INTRODUCTION + ASYMMETRIC FEATURED DISHES */}
      <section className="bg-cream text-charcoal py-20 md:py-28">
        <div className="max-w-[1380px] mx-auto px-5 md:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14 border-b border-cream-border">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-tomato mb-3">
                  The Kitchen Philosophy
                </p>
                <h2 className="font-display font-extrabold text-[clamp(2.6rem,5.4vw,4.8rem)] leading-[0.92] uppercase tracking-tight headline-balance">
                  Street energy. Fine-dining obsession.
                </h2>
              </div>
              <div className="lg:col-span-5 space-y-5">
                <p className="text-base text-earth leading-relaxed">
                  We skipped white tablecloths and kept everything that matters: ferocious heat, fermented dough, cultured butter, and sauces simmered for six hours before doors open.
                </p>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-charcoal hover:text-tomato transition-colors"
                >
                  <span>Read Our Story</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Asymmetric Editorial Showcase */}
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Large Primary Feature */}
            <Reveal className="lg:col-span-7 flex flex-col">
              <Link to="/menu" className="group relative flex-1 min-h-[380px] lg:min-h-[540px] overflow-hidden bg-charcoal block">
                <ResilientImage
                  src={ASSETS.pizza}
                  alt="Diavola & Torn Burrata wood-fired sourdough pizza"
                  className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between gap-4 text-cream">
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-tomato font-semibold mb-1.5">
                      Featured · Wood-Fired Pizza
                    </p>
                    <h3 className="font-display text-4xl md:text-5xl font-extrabold uppercase leading-none">
                      Diavola & Torn Burrata
                    </h3>
                    <p className="mt-2 text-sm text-cream/80 max-w-md">
                      Crispy pepperoni cups, cool Pugliese burrata, basil, and warm Calabrian honey.
                    </p>
                  </div>
                  <span className="font-display text-3xl font-bold tabular-nums shrink-0">$22</span>
                </div>
              </Link>
            </Reveal>

            {/* Stacked Asymmetric Right Column */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <Reveal delay={0.1} className="flex-1">
                <Link to="/menu" className="group relative h-full min-h-[255px] overflow-hidden bg-charcoal block">
                  <ResilientImage
                    src={ASSETS.pasta}
                    alt="Fiery Tomato Vodka Rigatoni"
                    className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-3 text-cream">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-tomato font-semibold mb-1">
                        Signature Pasta
                      </p>
                      <h3 className="font-display text-3xl font-extrabold uppercase leading-none">
                        Fiery Vodka Rigatoni
                      </h3>
                    </div>
                    <span className="font-display text-2xl font-bold tabular-nums shrink-0">$21.50</span>
                  </div>
                </Link>
              </Reveal>

              <Reveal delay={0.18} className="flex-1">
                <Link to="/menu" className="group relative h-full min-h-[255px] overflow-hidden bg-charcoal block">
                  <ResilientImage
                    src={ASSETS.sides}
                    alt="Truffle parmesan fries and sticky chili garlic chicken bites"
                    className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-3 text-cream">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-tomato font-semibold mb-1">
                        Table Plates
                      </p>
                      <h3 className="font-display text-3xl font-extrabold uppercase leading-none">
                        Truffle Fries & Chili Bites
                      </h3>
                    </div>
                    <span className="font-display text-2xl font-bold tabular-nums shrink-0">From $9.50</span>
                  </div>
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. BESTSELLERS PRODUCT GRID */}
      <section className="bg-charcoal text-cream py-20 md:py-28">
        <div className="max-w-[1380px] mx-auto px-5 md:px-10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-charcoal-border">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-tomato mb-3">
                  Most Ordered
                </p>
                <h2 className="font-display font-extrabold text-[clamp(2.5rem,5vw,4.4rem)] leading-[0.92] uppercase tracking-tight">
                  House Bestsellers
                </h2>
              </div>

              <Link
                to="/menu"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-cream hover:text-tomato transition-colors whitespace-nowrap"
              >
                <span>View All 19 Dishes</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
            {bestsellers.map((item, idx) => (
              <Reveal key={item.id} delay={(idx % 3) * 0.07}>
                <MenuDishCard item={item} theme="dark" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. RESTAURANT EXPERIENCE & AMBIENCE PARALLAX */}
      <section ref={ambienceRef} className="relative bg-charcoal overflow-hidden border-y border-charcoal-border">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 relative min-h-[360px] lg:min-h-[600px] overflow-hidden">
            <motion.div style={{ y: ambienceY }} className="absolute inset-0 scale-[1.14]">
              <ResilientImage
                src={ASSETS.interior}
                alt="CRAVE SoHo dining room at dusk with amber pendant lighting and open wood-fire kitchen"
                className="w-full h-full"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-charcoal/35 pointer-events-none" />
          </div>

          <div className="lg:col-span-5 bg-charcoal-surface p-8 md:p-14 lg:p-16 flex flex-col justify-between gap-10">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-tomato mb-4">
                The Dining Room
              </p>
              <h2 className="font-display font-extrabold text-[clamp(2.4rem,4.5vw,4rem)] leading-[0.94] uppercase tracking-tight headline-balance">
                Low lights. Loud playlists. Open fire.
              </h2>
              <p className="mt-5 text-sm md:text-base text-earth-light leading-relaxed max-w-md">
                Grab a brass rail seat at the chef counter to watch every dough ball stretch and smash in real time, or settle into our walnut booths for late-night rounds with the whole table.
              </p>
            </Reveal>

            <Reveal delay={0.12} className="space-y-6 pt-8 border-t border-charcoal-border">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="font-display text-4xl font-bold text-cream tabular-nums">68 Seats</p>
                  <p className="text-xs text-earth-light mt-1">Main room, booths & chef bar</p>
                </div>
                <div>
                  <p className="font-display text-4xl font-bold text-cream tabular-nums">Till 1 AM</p>
                  <p className="text-xs text-earth-light mt-1">Late-night service Thu–Sat</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-cream hover:bg-tomato text-charcoal hover:text-cream text-xs font-semibold uppercase tracking-[0.08em] px-6 py-3.5 transition-colors"
                >
                  <span>Reserve a Table</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/about"
                  className="text-xs font-semibold uppercase tracking-[0.08em] text-earth-light hover:text-cream transition-colors"
                >
                  Inside the Space
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS */}
      <section className="bg-charcoal text-cream py-20 md:py-28">
        <div className="max-w-[1380px] mx-auto px-5 md:px-10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-charcoal-border">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-tomato mb-3">
                  Word on the Street
                </p>
                <h2 className="font-display font-extrabold text-[clamp(2.4rem,4.5vw,3.8rem)] leading-[0.94] uppercase tracking-tight">
                  From Our Tables
                </h2>
              </div>
              <div className="flex items-center gap-2 text-sm text-cream">
                <Star className="w-4 h-4 text-tomato fill-tomato" />
                <span className="font-semibold tabular-nums">4.9 / 5</span>
                <span className="text-earth-light">· 1,840+ verified guest notes</span>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((item, idx) => (
              <Reveal
                key={item.id}
                delay={idx * 0.08}
                className="flex flex-col justify-between pb-6 border-b border-charcoal-border h-full"
              >
                <blockquote className="text-base md:text-[17px] leading-relaxed text-cream/90">
                  “{item.quote}”
                </blockquote>

                <div className="mt-8 pt-4">
                  <p className="font-semibold text-sm text-cream">{item.name}</p>
                  <p className="text-xs text-earth-light mt-0.5">{item.role}</p>
                  <p className="text-[11px] uppercase tracking-[0.1em] text-tomato mt-2">
                    Ordered: {item.dishOrdered}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SOCIAL MEDIA CAMPAIGN SHOWCASE */}
      <SocialCampaignSection compact />
    </div>
  );
};
