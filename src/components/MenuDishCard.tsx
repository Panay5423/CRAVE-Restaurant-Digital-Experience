import React, { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import type { MenuItem } from '../data/menuData';
import { useCart } from '../context/CartContext';
import { ResilientImage } from './ResilientImage';
import { BeverageCardArt } from './BeverageCardArt';

interface MenuDishCardProps {
  item: MenuItem;
  theme?: 'dark' | 'light';
  onSelect?: (item: MenuItem) => void;
}

export const MenuDishCard: React.FC<MenuDishCardProps> = ({
  item,
  theme = 'dark',
  onSelect,
}) => {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(item);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1100);
  };

  const isDark = theme === 'dark';

  return (
    <article
      onClick={() => onSelect?.(item)}
      className={`group flex flex-col h-full transition-transform duration-300 ${
        onSelect ? 'cursor-pointer' : ''
      } ${
        isDark
          ? 'bg-charcoal-surface border-b border-charcoal-border'
          : 'bg-cream border-b border-cream-border'
      }`}
    >
      {/* Image frame (uniform 4:3 aspect ratio) */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal-elevated">
        {item.image ? (
          <ResilientImage
            src={item.image}
            alt={item.name}
            objectPosition={item.imagePosition}
            className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <BeverageCardArt
            variant={item.beverageVariant || 'negroni'}
            title={item.name}
            className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        )}

        {/* Quiet bottom scrim for quick-add button affordance */}
        <button
          type="button"
          onClick={handleAdd}
          aria-label={`Add ${item.name} to order`}
          className={`absolute bottom-3 right-3 h-10 px-3.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] transition-all duration-200 cursor-pointer ${
            justAdded
              ? 'bg-cream text-charcoal'
              : 'bg-charcoal/90 hover:bg-tomato text-cream backdrop-blur-sm'
          }`}
        >
          {justAdded ? (
            <>
              <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
              <span>Added</span>
            </>
          ) : (
            <>
              <Plus className="w-3.5 h-3.5" strokeWidth={2.2} />
              <span>Add</span>
            </>
          )}
        </button>
      </div>

      {/* Content block */}
      <div className="flex flex-col flex-1 py-4 px-1">
        {/* Clean unboxed metadata row (zero pills) */}
        <div
          className={`flex items-center gap-2 text-[11px] uppercase tracking-[0.09em] mb-1.5 ${
            isDark ? 'text-earth-light' : 'text-earth'
          }`}
        >
          <span>{item.category}</span>
          {item.tag && (
            <>
              <span aria-hidden="true">·</span>
              <span className={item.tag === 'Bestseller' || item.tag === "Chef's Special" ? 'text-tomato font-semibold' : ''}>
                {item.tag}
              </span>
            </>
          )}
        </div>

        <div className="flex items-baseline justify-between gap-4">
          <h3
            className={`font-display text-[1.55rem] leading-[1.08] font-bold uppercase tracking-tight transition-colors ${
              isDark
                ? 'text-cream group-hover:text-tomato'
                : 'text-charcoal group-hover:text-tomato'
            }`}
          >
            {item.name}
          </h3>
          <span
            className={`text-[15px] font-semibold tabular-nums shrink-0 ${
              isDark ? 'text-cream' : 'text-charcoal'
            }`}
          >
            ${item.price.toFixed(2)}
          </span>
        </div>

        <p
          className={`mt-2 text-sm leading-relaxed line-clamp-2 flex-1 ${
            isDark ? 'text-earth-light' : 'text-earth'
          }`}
        >
          {item.description}
        </p>

        <div
          className={`mt-4 flex items-center justify-between text-xs ${
            isDark ? 'text-earth-light' : 'text-earth'
          }`}
        >
          <span>
            {item.prepTime} <span aria-hidden="true">·</span> {item.calories}
          </span>
          <span className="font-semibold uppercase tracking-[0.06em] text-tomato">
            {item.spicyLevel && item.spicyLevel > 0
              ? `Heat ${item.spicyLevel}/3`
              : 'Mild'}
          </span>
        </div>
      </div>
    </article>
  );
};
