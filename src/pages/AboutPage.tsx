import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ASSETS, BRAND_STATS, JOURNEY_MILESTONES } from '../data/menuData';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-cream text-charcoal min-h-screen pt-[72px]">
      {/* Editorial Hero */}
      <section className="max-w-[1380px] mx-auto px-5 md:px-10 pt-14 md:pt-20 pb-14">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-tomato mb-4">
            Our Story · Est. 2019
          </p>
          <h1 className="font-display font-extrabold text-[clamp(3.2rem,7.2vw,6.4rem)] leading-[0.88] uppercase tracking-tight max-w-4xl headline-balance">
            Built for people who take comfort food seriously.
          </h1>
          <p className="mt-6 text-base md:text-lg text-earth max-w-2xl leading-relaxed">
            CRAVE started with one stubborn belief: the food you crave at 11 PM deserves the exact same fermentation, fire, and sourcing discipline as a tasting-menu dining room.
          </p>
        </Reveal>
      </section>

      {/* Full-bleed Interior Feature */}
      <section className="w-full max-w-[1440px] mx-auto px-0 md:px-10">
        <Reveal>
          <div className="relative aspect-[16/9] max-h-[620px] w-full overflow-hidden bg-charcoal">
            <ResilientImage
              src={ASSETS.interior}
              alt="CRAVE flagship restaurant dining room with open wood-fire kitchen"
              loading="eager"
              className="w-full h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4 text-cream">
              <p className="font-display text-2xl md:text-4xl font-bold uppercase tracking-tight">
                142 Crosby Street, SoHo
              </p>
              <span className="text-xs uppercase tracking-[0.14em] text-cream/85">
                Open kitchen · White-oak hearth
              </span>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Creative Statistics Strip */}
      <section className="max-w-[1380px] mx-auto px-5 md:px-10 py-16 md:py-24 border-b border-cream-border">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {BRAND_STATS.map((stat, idx) => (
            <Reveal key={stat.value} delay={idx * 0.06}>
              <p className="font-display font-extrabold text-[clamp(2.8rem,4.5vw,4.2rem)] leading-none text-tomato tabular-nums">
                {stat.value}
              </p>
              <p className="mt-3 text-sm text-earth leading-relaxed max-w-[24ch]">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Philosophy Split */}
      <section className="max-w-[1380px] mx-auto px-5 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <Reveal className="lg:col-span-5 flex flex-col justify-center space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-tomato">
              Philosophy
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2.5rem,4.8vw,4rem)] leading-[0.94] uppercase tracking-tight headline-balance">
              No shortcuts. No quiet tables.
            </h2>
            <p className="text-base text-earth leading-relaxed">
              We mill organic heritage grain into our dough room each Tuesday, age beef blends in-house for deep nutty crust, and infuse Calabrian chili honey over warm embers rather than reaching for bottled heat.
            </p>
            <p className="text-base text-earth leading-relaxed">
              The music is warm, the lighting stays low, and every plate lands with a grin—whether you are closing out a date night or passing truffle fries across a table of eight.
            </p>
            <div className="pt-2">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 bg-charcoal hover:bg-tomato text-cream text-xs font-semibold uppercase tracking-[0.09em] px-7 py-3.5 transition-colors"
              >
                <span>Taste the Menu</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7 grid grid-cols-2 gap-4 items-stretch">
            <div className="aspect-[4/5] overflow-hidden bg-charcoal">
              <ResilientImage
                src={ASSETS.pizza}
                alt="Hand-stretched sourdough pizza crust blistered over oak fire"
                className="w-full h-full hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="aspect-[4/5] overflow-hidden bg-charcoal mt-8 md:mt-14">
              <ResilientImage
                src={ASSETS.pasta}
                alt="Handmade ridged rigatoni coated in spicy tomato vodka cream sauce"
                className="w-full h-full hover:scale-105 transition-transform duration-700"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our Journey Timeline */}
      <section className="bg-charcoal text-cream py-20 md:py-28">
        <div className="max-w-[1380px] mx-auto px-5 md:px-10">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-tomato mb-3">
              Timeline
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2.8rem,5.5vw,4.8rem)] leading-[0.92] uppercase tracking-tight mb-14">
              Our Journey
            </h2>
          </Reveal>

          <div className="divide-y divide-charcoal-border border-t border-b border-charcoal-border">
            {JOURNEY_MILESTONES.map((step, idx) => (
              <Reveal
                key={step.year}
                delay={idx * 0.06}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-9 items-baseline"
              >
                <span className="md:col-span-3 font-display text-5xl font-extrabold text-tomato tabular-nums">
                  {step.year}
                </span>
                <h3 className="md:col-span-4 font-display text-3xl font-bold uppercase tracking-tight text-cream">
                  {step.title}
                </h3>
                <p className="md:col-span-5 text-sm md:text-base text-earth-light leading-relaxed">
                  {step.description}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12} className="mt-14 flex flex-wrap items-center justify-between gap-6">
            <p className="text-sm text-earth-light max-w-md">
              Want to pull up a stool at the Crosby Street counter? Reservations open 30 days out, and we always hold the bar for walk-ins.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-tomato hover:bg-tomato-hover text-cream text-xs font-semibold uppercase tracking-[0.09em] px-8 py-4 transition-colors"
            >
              <span>Visit & Reserve</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
