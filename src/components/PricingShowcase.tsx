import React from 'react';
import { Gift, Heart, Music, Sparkles, Tag, Zap } from 'lucide-react';
import {
  PRICING_BANNER,
  PricingBadgeVariant,
  PricingIcon,
  formatPricingClp,
  getActivePricingItems,
} from '../data/pricingContent';

export interface PricingShowcaseProps {
  variant?: 'home' | 'page';
}

const BADGE_CLASSES: Record<PricingBadgeVariant, string> = {
  orange: 'bg-accent text-bgDark',
  purple: 'bg-purple-600 text-white shadow-md shadow-purple-900/50',
  emerald: 'bg-primary text-white',
  rose: 'bg-rose-600 text-white',
};

const renderIcon = (icon?: PricingIcon): React.ReactNode => {
  switch (icon) {
    case 'duo':
      return (
        <span className="flex items-center gap-0.5 text-accent" aria-hidden="true">
          <Music className="w-4 h-4" />
          <Music className="w-4 h-4" />
        </span>
      );
    case 'gift':
      return <Gift className="w-5 h-5 text-purple-400" aria-hidden="true" />;
    case 'heart':
      return <Heart className="w-5 h-5 text-rose-400" aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="w-5 h-5 text-accent" aria-hidden="true" />;
    case 'tag':
      return <Tag className="w-5 h-5 text-emerald-400" aria-hidden="true" />;
    case 'music':
    default:
      return <Music className="w-5 h-5 text-primary" aria-hidden="true" />;
  }
};

const PricingShowcase: React.FC<PricingShowcaseProps> = ({ variant = 'page' }) => {
  const items = getActivePricingItems();
  const hasBanner = PRICING_BANNER.active && PRICING_BANNER.text.trim().length > 0;

  if (items.length === 0) {
    if (variant === 'home') {
      return null;
    }

    return (
      <div className="bg-surface/40 border border-white/10 rounded-2xl px-6 py-12 text-center max-w-2xl mx-auto">
        <p className="text-gray-400 text-sm md:text-base">
          Actualmente no hay información de precios publicada.
        </p>
      </div>
    );
  }

  const content = (
    <>
      {hasBanner && (
        <div className="bg-accent/10 border border-accent/30 py-3 px-4 rounded-xl mb-4 text-accent text-sm font-bold flex items-center justify-center gap-2 text-center tracking-wide">
          <Zap className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
          <span>{PRICING_BANNER.text}</span>
        </div>
      )}

      {variant === 'home' && (
        <p className="text-center text-base font-bold text-accent leading-relaxed mb-5">
          Paga 50% al realizar la solicitud y 50% restante al recibir tu canción.
        </p>
      )}

      <div
        className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 ${
          variant === 'home' ? 'gap-6' : 'gap-8'
        }`}
      >
        {items.map((item) => {
          const badgeStyle = BADGE_CLASSES[item.badgeVariant ?? 'orange'];

          return (
            <article
              key={item.id}
              className="relative bg-surface border border-white/10 rounded-2xl p-8 text-center flex flex-col items-center justify-between"
            >
              {item.badge && (
                <span
                  className={`absolute top-3 right-3 text-[10px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wide ${badgeStyle}`}
                >
                  {item.badge}
                </span>
              )}

              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-5">
                {renderIcon(item.icon)}
              </div>

              <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>

              {item.description && (
                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                  {item.description}
                </p>
              )}

              <p className="text-2xl font-bold text-white tabular-nums mt-auto pt-2">
                {formatPricingClp(item.price)}
              </p>

              {item.highlightText && (
                <p className="mt-3 w-full rounded-xl border border-purple-500/40 bg-purple-600/20 px-3 py-2 text-xs font-bold leading-snug text-purple-200">
                  {item.highlightText}
                </p>
              )}
            </article>
          );
        })}
      </div>
    </>
  );

  if (variant === 'home') {
    return (
      <section id="precios" className="py-16 px-4 bg-bgDark scroll-mt-32">
        <div className="container mx-auto max-w-5xl">{content}</div>
      </section>
    );
  }

  return <div>{content}</div>;
};

export default PricingShowcase;
