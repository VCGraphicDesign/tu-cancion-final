export type PricingIcon = 'music' | 'duo' | 'gift' | 'heart' | 'sparkles' | 'tag';

export type PricingBadgeVariant = 'orange' | 'purple' | 'emerald' | 'rose';

export type PricingPackageType = 'single' | 'duo' | 'trio';

export interface PricingBanner {
  active: boolean;
  text: string;
}

export interface PricingItem {
  id: string;
  title: string;
  description?: string;
  price: number;
  songs?: number;
  packageType?: PricingPackageType;
  icon?: PricingIcon;
  badge?: string;
  badgeVariant?: PricingBadgeVariant;
  highlightText?: string;
  order: number;
  active: boolean;
  purchasable?: boolean;
}

export const PRICING_BANNER: PricingBanner = {
  active: true,
  text: 'PROMOCIONES 2027',
};

export const PRICING_ITEMS: PricingItem[] = [
  {
    id: 'single',
    title: '1 Canción',
    description: '$9.990 por canción',
    price: 9990,
    songs: 1,
    packageType: 'single',
    icon: 'music',
    order: 1,
    active: true,
  },
  {
    id: 'duo',
    title: '2 Canciones',
    description: '$7.495 por canción',
    price: 14990,
    songs: 2,
    packageType: 'duo',
    icon: 'duo',
    badge: '-25%',
    badgeVariant: 'orange',
    order: 2,
    active: true,
  },
  {
    id: 'trio',
    title: '3 Canciones',
    description: 'Aproximadamente $6.663 por canción',
    highlightText: '¡Solo $5.000 adicionales respecto al paquete de 2 canciones!',
    price: 19990,
    songs: 3,
    packageType: 'trio',
    icon: 'gift',
    badge: '¡MEJOR OFERTA!',
    badgeVariant: 'purple',
    order: 3,
    active: true,
  },
];

export const getActivePricingItems = (): PricingItem[] => {
  return [...PRICING_ITEMS]
    .filter((item) => item.active)
    .sort((a, b) => a.order - b.order);
};

export const formatPricingClp = (amount: number): string => {
  return `$${amount.toLocaleString('es-CL')}`;
};
