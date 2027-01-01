import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Flame, Minus, Plus, Search, ShoppingBag, X } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type DishTag,
  type MenuCategory,
  type MenuItem,
} from '../data/menuData';
import { useCart } from '../context/CartContext';
import { MenuDishCard } from '../components/MenuDishCard';
import { ResilientImage } from '../components/ResilientImage';
import { BeverageCardArt } from '../components/BeverageCardArt';
import { Reveal } from '../components/Reveal';

const TAG_FILTERS: Array<'All' | DishTag> = [
  'All',
  'Bestseller',
  "Chef's Special",
  'New Drop',
  'Vegetarian',
  'Spicy',
];

export const MenuPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | MenuCategory>('All');
  const [selectedTag, setSelectedTag] = useState<'All' | DishTag>('All');
  const [query, setQuery] = useState('');
  const [activeDish, setActiveDish] = useState<MenuItem | null>(null);
  const [modalQty, setModalQty] = useState(1);
  const { addItem } = useCart();

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchCat = selectedCategory === 'All' || item.category === selectedCategory;
      const matchTag = selectedTag === 'All' || item.tag === selectedTag;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.ingredients.some((ing) => ing.toLowerCase().includes(q));
      return matchCat && matchTag && matchQuery;
    });
  }, [selectedCategory, selectedTag, query]);

  const openDish = (dish: MenuItem) => {
    setActiveDish(dish);
    setModalQty(1);
  };

  return (
    <div className="bg-cream text-charcoal min-h-screen pt-[72px]">
      {/* Editorial Light Masthead */}
      <section className="max-w-[1380px] mx-auto px-5 md:px-10 pt-14 md:pt-20 pb-12 border-b border-cream-border">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-tomato mb-3">
                SoHo Kitchen · All-Day & Late-Night
              </p>
              <h1 className="font-display font-extrabold text-[clamp(3.2rem,7vw,6.2rem)] leading-[0.88] uppercase tracking-tight">
                Our Menu
              </h1>
            </div>
            <p className="text-sm md:text-base text-earth max-w-md leading-relaxed">
              Every patty is ground fresh each morning, sourdough rests 72 hours, and pasta hits bronze dies before service. Tap any dish for ingredients or add straight to your bag.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Interactive Filter Toolbar */}
      <div className="sticky top-[72px] z-30 bg-cream/95 backdrop-blur-md border-b border-cream-border">
        <div className="max-w-[1380px] mx-auto px-5 md:px-10 py-4 space-y-3">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Categories */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
              {(['All', ...MENU_CATEGORIES] as const).map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-charcoal text-cream'
                        : 'text-charcoal hover:bg-cream-surface'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Search */}
            <div className="relative w-full lg:w-64 shrink-0">
              <Search className="w-4 h-4 text-earth absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search dishes or ingredients"
                aria-label="Search menu"
                className="w-full bg-cream-surface border border-cream-border pl-9 pr-3 py-2 text-xs text-charcoal placeholder:text-earth focus:border-tomato focus:outline-none"
              />
            </div>
          </div>

          {/* Dietary / Highlight Sub-filters */}
          <div className="flex items-center gap-4 overflow-x-auto text-xs pt-1">
            <span className="text-earth uppercase tracking-[0.1em] shrink-0">Filter:</span>
            {TAG_FILTERS.map((tag) => {
              const active = selectedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(tag)}
                  className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer pb-0.5 ${
                    active
                      ? 'text-tomato font-semibold border-b border-tomato'
                      : 'text-earth hover:text-charcoal'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
            <span className="ml-auto text-earth tabular-nums shrink-0 hidden sm:inline">
              {filteredItems.length} {filteredItems.length === 1 ? 'dish' : 'dishes'}
            </span>
          </div>
        </div>
      </div>

      {/* Menu Grid */}
      <section className="max-w-[1380px] mx-auto px-5 md:px-10 py-14 md:py-20">
        {filteredItems.length === 0 ? (
          <div className="text-center py-24 border border-cream-border bg-cream-surface px-6">
            <h2 className="font-display text-3xl uppercase font-bold text-charcoal">
              No dishes match your filter
            </h2>
            <p className="text-sm text-earth mt-2">
              Try resetting your search or exploring all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSelectedTag('All');
                setQuery('');
              }}
              className="mt-6 bg-charcoal hover:bg-tomato text-cream text-xs font-semibold uppercase tracking-[0.08em] px-6 py-3 transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  <MenuDishCard item={item} theme="light" onSelect={openDish} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>

      {/* Dish Detail Modal */}
      <AnimatePresence>
        {activeDish && (
          <div
            className="fixed inset-0 z-[75] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={activeDish.name}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveDish(null)}
              className="absolute inset-0 bg-black/75 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.97 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-3xl bg-cream text-charcoal grid grid-cols-1 md:grid-cols-12 overflow-hidden shadow-2xl max-h-[90vh]"
            >
              <div className="md:col-span-6 aspect-[4/3] md:aspect-auto bg-charcoal min-h-[240px]">
                {activeDish.image ? (
                  <ResilientImage
                    src={activeDish.image}
                    alt={activeDish.name}
                    objectPosition={activeDish.imagePosition}
                    className="w-full h-full"
                  />
                ) : (
                  <BeverageCardArt
                    variant={activeDish.beverageVariant || 'negroni'}
                    title={activeDish.name}
                    className="w-full h-full"
                  />
                )}
              </div>

              <div className="md:col-span-6 p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-[11px] uppercase tracking-[0.12em] text-tomato font-semibold">
                      {activeDish.category}
                      {activeDish.tag ? ` · ${activeDish.tag}` : ''}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveDish(null)}
                      className="text-earth hover:text-charcoal cursor-pointer -mt-1 -mr-1 p-1"
                      aria-label="Close dish details"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <h2 className="mt-2 font-display text-4xl font-extrabold uppercase leading-[0.95]">
                    {activeDish.name}
                  </h2>

                  <p className="mt-2 text-lg font-semibold tabular-nums text-charcoal">
                    ${activeDish.price.toFixed(2)}
                  </p>

                  <p className="mt-4 text-sm text-earth leading-relaxed">
                    {activeDish.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-cream-border space-y-2">
                    <p className="text-[11px] uppercase tracking-[0.12em] text-earth">
                      Key Ingredients
                    </p>
                    <p className="text-sm text-charcoal/90 leading-relaxed">
                      {activeDish.ingredients.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-4 text-xs text-earth">
                    <span>{activeDish.prepTime} prep</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeDish.calories}</span>
                    {activeDish.spicyLevel !== undefined && activeDish.spicyLevel > 0 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-tomato font-semibold">
                          <Flame className="w-3.5 h-3.5" />
                          Heat {activeDish.spicyLevel}/3
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-cream-border flex items-center gap-3">
                  <div className="inline-flex items-center border border-cream-border bg-cream-surface">
                    <button
                      type="button"
                      onClick={() => setModalQty((q) => Math.max(1, q - 1))}
                      className="w-10 h-11 flex items-center justify-center hover:bg-cream-border/40 cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-10 text-center text-sm font-semibold tabular-nums">
                      {modalQty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setModalQty((q) => q + 1)}
                      className="w-10 h-11 flex items-center justify-center hover:bg-cream-border/40 cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      addItem(activeDish, modalQty);
                      setActiveDish(null);
                    }}
                    className="flex-1 h-11 bg-tomato hover:bg-tomato-hover text-cream text-xs font-semibold uppercase tracking-[0.08em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span className="tabular-nums">
                      Add · ${(activeDish.price * modalQty).toFixed(2)}
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
