import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../data/menuData';
import { ResilientImage } from '../components/ResilientImage';
import { SocialCampaignSection } from '../components/SocialCampaignSection';
import { Reveal } from '../components/Reveal';

export const CampaignPage: React.FC = () => {
  return (
    <div className="bg-charcoal text-cream min-h-screen pt-[72px]">
      {/* Campaign Editorial Masthead */}
      <section className="relative overflow-hidden py-16 md:py-24 border-b border-charcoal-border">
        <div className="max-w-[1380px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <Reveal className="lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-tomato mb-4">
              Brand Campaign · Winter 2026
            </p>
            <h1 className="font-display font-extrabold text-[clamp(3.6rem,8.5vw,7.4rem)] leading-[0.86] uppercase tracking-tight">
              Feed Your <span className="text-tomato">Cravings.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 space-y-5">
            <p className="text-sm md:text-base text-earth-light leading-relaxed">
              An editorial look at CRAVE’s digital identity: bold typographic posters, late-night product drops, story reels, and raw food photography engineered to stop thumbs cold.
            </p>
            <Link
              to="/order"
              className="inline-flex items-center gap-2 bg-tomato hover:bg-tomato-hover text-cream text-xs font-semibold uppercase tracking-[0.09em] px-6 py-3 transition-colors"
            >
              <span>Shop the Menu</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Promotional Ad Banner Trio */}
      <section className="max-w-[1380px] mx-auto px-5 md:px-10 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          <Reveal className="bg-tomato text-cream p-8 md:p-10 flex flex-col justify-between min-h-[340px]">
            <span className="text-xs uppercase tracking-[0.16em] text-cream/85">
              Poster 01 · Typography
            </span>
            <div>
              <h2 className="font-display text-5xl font-extrabold uppercase leading-[0.9]">
                Crispy Lace. Zero Chill.
              </h2>
              <p className="mt-3 text-sm text-cream/90">
                The Double Crave Smash · Every night on Crosby St.
              </p>
            </div>
            <span className="text-xs uppercase tracking-[0.14em] border-t border-cream/25 pt-3">
              Promo Code: CRAVE15
            </span>
          </Reveal>

          <Reveal delay={0.08} className="relative overflow-hidden min-h-[340px] group bg-charcoal-surface">
            <ResilientImage
              src={ASSETS.pizza}
              alt="Wood-fired sourdough pizza advertisement"
              className="w-full h-full transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/30" />
            <div className="absolute inset-0 p-8 flex flex-col justify-between text-cream">
              <span className="text-xs uppercase tracking-[0.16em] text-cream/85">
                Poster 02 · Hearth Ad
              </span>
              <div>
                <h2 className="font-display text-4xl font-extrabold uppercase leading-[0.92]">
                  850°F Of Pure Trouble.
                </h2>
                <p className="mt-2 text-xs text-cream/80 uppercase tracking-wider">
                  72-Hr Sourdough · Fresh Burrata
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.16} className="bg-cream text-charcoal p-8 md:p-10 flex flex-col justify-between min-h-[340px]">
            <span className="text-xs uppercase tracking-[0.16em] text-earth">
              Poster 03 · Late Night
            </span>
            <div>
              <h2 className="font-display text-5xl font-extrabold uppercase leading-[0.9]">
                Good Food. Great Mood.
              </h2>
              <p className="mt-3 text-sm text-earth">
                Open past midnight Thu–Sat. Delivery free over $45.
              </p>
            </div>
            <span className="text-xs uppercase tracking-[0.14em] border-t border-cream-border pt-3 text-tomato font-semibold">
              @cravekitchen.nyc
            </span>
          </Reveal>
        </div>
      </section>

      {/* Full Interactive Social Campaign Section */}
      <SocialCampaignSection />
    </div>
  );
};
