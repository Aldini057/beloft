import { useEffect } from 'react';
import {
  DEFAULT_STUDIO_POLICIES,
  type ServiceAddonItem,
  type StudioPolicies
} from '../../shared/beloft.js';
import type { BeloftTheme } from '../theme.js';
import type { ShopCard } from '../pages/HomeSearchPage.js';
import type { StudioCategoryId } from '../../shared/zmgZones.js';

export interface DemoShopDetail {
  id: string;
  slug: string;
  name: string;
  category: StudioCategoryId;
  planTier: 'FREE' | 'BASIC' | 'PRO';
  isVerified: boolean;
  isClaimed: boolean;
  municipality: string;
  neighborhood: string;
  addressLine: string;
  mapsUrl: string | null;
  phoneWhatsapp: string;
  description: string | null;
  isClosedRestOfToday: boolean;
  closedTodayOverride?: string | null;
  coverUrl: string | null;
  galleryUrls: string[];
  logoUrl?: string | null;
  instagramUrl?: string | null;
  tiktokUrl?: string | null;
  defaultTheme: BeloftTheme;
  bufferMinutes: number;
  depositEnabled: boolean;
  depositAmount: number;
  studioPolicies: StudioPolicies;
  allowReferencePhoto: boolean;
}

export interface DemoServiceItem {
  id: string;
  name: string;
  description: string | null;
  durationMin: number;
  priceMxn: number;
  priceIsFrom?: boolean;
}

export interface DemoProductItem {
  id: string;
  name: string;
  category: string;
  description: string | null;
  imageUrl: string | null;
  priceMxn: number;
  trackInventory: boolean;
  stockQty: number | null;
  outOfStock: boolean;
}

export interface DemoPromotionItem {
  id: string;
  title: string;
  description: string | null;
  serviceId: string;
  serviceName: string;
  serviceDuration: number;
  includedProductId: string | null;
  includedProductName: string | null;
  includedProductOutOfStock: boolean;
  regularPriceMxn: number;
  promoPriceMxn: number;
  validDays: number[] | null;
  validUntil: string | null;
}

export interface DemoStaffItem {
  id: string;
  displayName: string;
}

export interface DemoScheduleItem {
  day_of_week: number;
  open_time: string;
  close_time: string;
  break_start: string | null;
  break_end: string | null;
  is_closed: boolean;
}

export interface DemoSlotItem {
  startTime: string;
  endTime: string;
  label: string;
}

export interface DemoStudioBundle {
  slug: string;
  demoBadge: string;
  themeNote: string;
  shop: DemoShopDetail;
  services: DemoServiceItem[];
  addons: ServiceAddonItem[];
  products: DemoProductItem[];
  promotions: DemoPromotionItem[];
  staff: DemoStaffItem[];
  schedules: DemoScheduleItem[];
}

export const DEMO_THEME_LABELS: Record<BeloftTheme, string> = {
  perla: 'Perla (claro)',
  marfil: 'Marfil (cálido)',
  obsidiana: 'Obsidiana (oscuro)'
};

function buildMonSatSchedules(
  weekdayOpen = '10:00',
  weekdayClose = '20:00',
  satOpen = '10:00',
  satClose = '18:00'
): DemoScheduleItem[] {
  return [
    {
      day_of_week: 0,
      open_time: '00:00',
      close_time: '00:00',
      break_start: null,
      break_end: null,
      is_closed: true
    },
    ...[1, 2, 3, 4, 5].map((dow) => ({
      day_of_week: dow,
      open_time: weekdayOpen,
      close_time: weekdayClose,
      break_start: '14:00',
      break_end: '15:00',
      is_closed: false
    })),
    {
      day_of_week: 6,
      open_time: satOpen,
      close_time: satClose,
      break_start: null,
      break_end: null,
      is_closed: false
    }
  ];
}

export const DEMO_STUDIOS: DemoStudioBundle[] = [
  {
    slug: 'demo-1',
    demoBadge: 'Pro · Verificado',
    themeNote: 'Tema Perla',
    shop: {
      id: 'demo-studio-1',
      slug: 'demo-1',
      name: 'Demo 1 · Plan Pro',
      category: 'INTEGRAL',
      planTier: 'PRO',
      isVerified: true,
      isClaimed: true,
      municipality: 'Guadalajara',
      neighborhood: 'Providencia',
      addressLine: 'Av. Pablo Neruda 2840, Local 4',
      mapsUrl: 'https://maps.google.com/?q=Providencia+Guadalajara',
      phoneWhatsapp: '3310000101',
      description:
        'Estudio integral especializado en manicure ruso, soft gel, diseño editorial, pestañas híbridas y laminado de cejas. Ejemplo completo de perfil Plan Pro con tienda, combos, extras, políticas y foto de referencia.',
      isClosedRestOfToday: false,
      coverUrl: '/demos/portada-pro.jpg',
      galleryUrls: [
        '/demos/galeria-unas-nude.jpg',
        '/demos/galeria-unas-art.jpg',
        '/demos/galeria-pestanas.jpg'
      ],
      logoUrl: null,
      instagramUrl: 'https://instagram.com/beloft.studio.demo',
      tiktokUrl: 'https://tiktok.com/@beloft.studio.demo',
      defaultTheme: 'perla',
      bufferMinutes: 10,
      depositEnabled: true,
      depositAmount: 150,
      studioPolicies: {
        toleranceMinutes: 15,
        noCompanions: true,
        cleanPrep: true,
        nonRefundableDeposit24h: true,
        customNote:
          'Si quieres nail art o diseño especial, adjunta tu foto de propuesta para confirmar tiempo y costo exacto.'
      },
      allowReferencePhoto: true
    },
    staff: [
      { id: 'demo-1-staff-1', displayName: 'Valeria Gómez' },
      { id: 'demo-1-staff-2', displayName: 'Camila Torres' },
      { id: 'demo-1-staff-3', displayName: 'Sofía Navarro' }
    ],
    services: [
      {
        id: 'demo-1-svc-1',
        name: 'Soft Gel / Gel X con nivelación',
        description:
          'Extensión ultraligera de aspecto natural con limpieza rusa y color liso. Diseños o pedrería se cotizan según propuesta.',
        durationMin: 90,
        priceMxn: 580,
        priceIsFrom: true
      },
      {
        id: 'demo-1-svc-2',
        name: 'Rubber Base + Gel Semipermanente',
        description:
          'Refuerzo nivelador sobre uña natural con acabado glossy o glazed nude de larga duración.',
        durationMin: 75,
        priceMxn: 420
      },
      {
        id: 'demo-1-svc-3',
        name: 'Pestañas Híbridas Efecto Rímel',
        description:
          'Combinación de fibras clásicas y abanicos suaves diseñados a la forma de tu ojo.',
        durationMin: 120,
        priceMxn: 890
      },
      {
        id: 'demo-1-svc-4',
        name: 'Laminado de Cejas + Diseño y Tinte',
        description:
          'Alisado nutritivo, diseño con mapeo facial, perfilado y tinte híbrido de acabado limpio.',
        durationMin: 60,
        priceMxn: 520
      }
    ],
    addons: [
      {
        id: 'demo-1-addon-1',
        shopId: 'demo-studio-1',
        serviceId: null,
        name: 'Retiro de otro estudio',
        extraMinutes: 20,
        extraPrice: 80,
        priceIsFrom: false,
        isActive: true
      },
      {
        id: 'demo-1-addon-2',
        shopId: 'demo-studio-1',
        serviceId: null,
        name: 'Diseño / Nail art',
        extraMinutes: 30,
        extraPrice: 100,
        priceIsFrom: true,
        isActive: true
      }
    ],
    products: [
      {
        id: 'demo-1-prod-1',
        name: 'Aceite de Cutícula',
        category: 'Cuidado de uñas',
        description: 'Fórmula botánica con jojoba y vitamina E en gotero de vidrio (15 ml).',
        imageUrl: '/demos/producto-aceite-cuticula.jpg',
        priceMxn: 190,
        trackInventory: true,
        stockQty: 14,
        outOfStock: false
      },
      {
        id: 'demo-1-prod-2',
        name: 'Lash Shampoo + Brocha',
        category: 'Cuidado de pestañas',
        description: 'Espuma limpiadora libre de aceites con brocha suave para prolongar tu retención.',
        imageUrl: '/demos/producto-shampoo-pestanas.jpg',
        priceMxn: 240,
        trackInventory: true,
        stockQty: 9,
        outOfStock: false
      },
      {
        id: 'demo-1-prod-3',
        name: 'Crema Hidratante de Manos',
        category: 'Hidratación',
        description: 'Textura ligera de absorción rápida con manteca de karité y aroma floral suave.',
        imageUrl: '/demos/producto-crema-manos.jpg',
        priceMxn: 210,
        trackInventory: true,
        stockQty: 12,
        outOfStock: false
      }
    ],
    promotions: [
      {
        id: 'demo-1-promo-1',
        title: 'Combo Glazed Nude + Aceite de Cutícula',
        description:
          'Rubber Base + Gel Semipermanente con tu Aceite de Cutícula de regalo a precio especial.',
        serviceId: 'demo-1-svc-2',
        serviceName: 'Rubber Base + Gel Semipermanente',
        serviceDuration: 75,
        includedProductId: 'demo-1-prod-1',
        includedProductName: 'Aceite de Cutícula',
        includedProductOutOfStock: false,
        regularPriceMxn: 610,
        promoPriceMxn: 520,
        validDays: [1, 2, 3, 4, 5, 6],
        validUntil: null
      }
    ],
    schedules: buildMonSatSchedules('10:00', '20:00', '10:00', '18:00')
  },
  {
    slug: 'demo-2',
    demoBadge: 'Básico · Verificado',
    themeNote: 'Tema Marfil',
    shop: {
      id: 'demo-studio-2',
      slug: 'demo-2',
      name: 'Demo 2 · Plan Básico',
      category: 'PESTANAS',
      planTier: 'BASIC',
      isVerified: true,
      isClaimed: true,
      municipality: 'Zapopan',
      neighborhood: 'Andares / Puerta de Hierro',
      addressLine: 'Blvd. Puerta de Hierro 5150, Piso 2',
      mapsUrl: 'https://maps.google.com/?q=Andares+Zapopan',
      phoneWhatsapp: '3310000102',
      description:
        'Estudio boutique enfocado en extensiones de pestañas y lash lifting en ambiente privado. Ejemplo de Plan Básico con tema Marfil, 2 especialistas, extras, políticas y anticipo de $100.',
      isClosedRestOfToday: false,
      coverUrl: '/demos/portada-basico.jpg',
      galleryUrls: ['/demos/galeria-pestanas.jpg', '/demos/galeria-unas-nude.jpg'],
      logoUrl: null,
      instagramUrl: 'https://instagram.com/beloft.lashes.demo',
      tiktokUrl: null,
      defaultTheme: 'marfil',
      bufferMinutes: 10,
      depositEnabled: true,
      depositAmount: 100,
      studioPolicies: {
        toleranceMinutes: 10,
        noCompanions: true,
        cleanPrep: true,
        nonRefundableDeposit24h: true,
        customNote: 'Acudir sin rímel, delineador ni lentes de contacto para mejor retención.'
      },
      allowReferencePhoto: true
    },
    staff: [
      { id: 'demo-2-staff-1', displayName: 'Renata Silva' },
      { id: 'demo-2-staff-2', displayName: 'Daniela Ruiz' }
    ],
    services: [
      {
        id: 'demo-2-svc-1',
        name: 'Extensiones Clásicas 1x1',
        description: 'Efecto elegante y natural aplicando una fibra ligera sobre cada pestaña.',
        durationMin: 105,
        priceMxn: 720
      },
      {
        id: 'demo-2-svc-2',
        name: 'Pestañas Híbridas Naturales',
        description: 'Textura suave con volumen balanceado y diseño personalizado.',
        durationMin: 120,
        priceMxn: 860
      },
      {
        id: 'demo-2-svc-3',
        name: 'Lash Lifting + Keratina y Tinte',
        description: 'Elevación natural desde la raíz con nutrición de keratina y tinte negro.',
        durationMin: 60,
        priceMxn: 540
      }
    ],
    addons: [
      {
        id: 'demo-2-addon-1',
        shopId: 'demo-studio-2',
        serviceId: null,
        name: 'Retiro de extensiones previas',
        extraMinutes: 25,
        extraPrice: 120,
        priceIsFrom: false,
        isActive: true
      }
    ],
    products: [],
    promotions: [],
    schedules: buildMonSatSchedules('10:00', '19:30', '10:00', '17:00')
  },
  {
    slug: 'demo-3',
    demoBadge: 'Gratis · Verificado',
    themeNote: 'Tema Obsidiana (demo oscuro)',
    shop: {
      id: 'demo-studio-3',
      slug: 'demo-3',
      name: 'Demo 3 · Plan Gratis',
      category: 'UNAS',
      planTier: 'FREE',
      isVerified: true,
      isClaimed: true,
      municipality: 'Guadalajara',
      neighborhood: 'Chapultepec / Americana',
      addressLine: 'Calle Pedro Moreno 1420',
      mapsUrl: 'https://maps.google.com/?q=Chapultepec+Guadalajara',
      phoneWhatsapp: '3310000103',
      description:
        'Estudio independiente de uñas y manicure ruso. Ejemplo de Plan Gratis con 1 especialista y galería de 3 fotos (mostrado con tema Obsidiana solo en esta demo para visualizar el modo oscuro).',
      isClosedRestOfToday: false,
      coverUrl: '/demos/portada-pro.jpg',
      galleryUrls: [
        '/demos/galeria-unas-nude.jpg',
        '/demos/galeria-unas-art.jpg',
        '/demos/galeria-pestanas.jpg'
      ],
      logoUrl: null,
      instagramUrl: 'https://instagram.com/beloft.nails.demo',
      tiktokUrl: null,
      defaultTheme: 'obsidiana',
      bufferMinutes: 10,
      depositEnabled: false,
      depositAmount: 0,
      studioPolicies: { ...DEFAULT_STUDIO_POLICIES },
      allowReferencePhoto: false
    },
    staff: [{ id: 'demo-3-staff-1', displayName: 'Mariana López' }],
    services: [
      {
        id: 'demo-3-svc-1',
        name: 'Manicure Ruso + Gel Semipermanente',
        description: 'Limpieza profunda de cutícula y aplicación de color en gel sobre uña natural.',
        durationMin: 60,
        priceMxn: 360
      },
      {
        id: 'demo-3-svc-2',
        name: 'Acrílico Escultural Corto',
        description: 'Estructura esculpida en forma almendra o cuadrada con acabado liso.',
        durationMin: 90,
        priceMxn: 490
      },
      {
        id: 'demo-3-svc-3',
        name: 'Retoque de Gel / Nivelación',
        description: 'Mantenimiento cada 3 semanas con cambio de tono liso.',
        durationMin: 75,
        priceMxn: 390
      }
    ],
    addons: [],
    products: [],
    promotions: [],
    schedules: buildMonSatSchedules('10:00', '19:00', '10:00', '17:00')
  },
  {
    slug: 'demo-4',
    demoBadge: 'Sin verificar',
    themeNote: 'Tema Perla',
    shop: {
      id: 'demo-studio-4',
      slug: 'demo-4',
      name: 'Demo 4 · Sin verificar',
      category: 'CEJAS',
      planTier: 'FREE',
      isVerified: false,
      isClaimed: true,
      municipality: 'Zapopan',
      neighborhood: 'Ciudad del Sol / Plaza del Sol',
      addressLine: 'Av. Mariano Otero 3120',
      mapsUrl: null,
      phoneWhatsapp: '3310000104',
      description:
        'Ejemplo de estudio recién creado que aún no completa verificación de identidad (contraste visual sin insignia de Verificado).',
      isClosedRestOfToday: false,
      coverUrl: '/demos/portada-basico.jpg',
      galleryUrls: [],
      logoUrl: null,
      instagramUrl: null,
      tiktokUrl: null,
      defaultTheme: 'perla',
      bufferMinutes: 10,
      depositEnabled: false,
      depositAmount: 0,
      studioPolicies: { ...DEFAULT_STUDIO_POLICIES },
      allowReferencePhoto: false
    },
    staff: [{ id: 'demo-4-staff-1', displayName: 'Andrea Castillo' }],
    services: [
      {
        id: 'demo-4-svc-1',
        name: 'Diseño de Cejas con Hilo',
        description: 'Visagismo y depilación precisa con hilo orgánico.',
        durationMin: 30,
        priceMxn: 220
      },
      {
        id: 'demo-4-svc-2',
        name: 'Planchado y Laminado de Cejas',
        description: 'Reestructuración del vello para cejas más definidas y peinadas.',
        durationMin: 50,
        priceMxn: 460
      },
      {
        id: 'demo-4-svc-3',
        name: 'Henna Brow + Perfilado',
        description: 'Sombreado natural con henna de duración prolongada.',
        durationMin: 45,
        priceMxn: 340
      }
    ],
    addons: [],
    products: [],
    promotions: [],
    schedules: buildMonSatSchedules('10:00', '19:00', '10:00', '16:00')
  },
  {
    slug: 'demo-5',
    demoBadge: 'Sin fotos',
    themeNote: 'Tema Perla',
    shop: {
      id: 'demo-studio-5',
      slug: 'demo-5',
      name: 'Demo 5 · Perfil mínimo',
      category: 'MANI_PEDI',
      planTier: 'FREE',
      isVerified: false,
      isClaimed: true,
      municipality: 'Tlaquepaque',
      neighborhood: 'Tlaquepaque Centro',
      addressLine: 'Calle Independencia 245',
      mapsUrl: null,
      phoneWhatsapp: '3310000105',
      description:
        'Ejemplo de perfil mínimo sin portada ni galería: muestra cómo se ve Beloft incluso antes de subir tus primeras fotografías.',
      isClosedRestOfToday: false,
      coverUrl: null,
      galleryUrls: [],
      logoUrl: null,
      instagramUrl: null,
      tiktokUrl: null,
      defaultTheme: 'perla',
      bufferMinutes: 10,
      depositEnabled: false,
      depositAmount: 0,
      studioPolicies: { ...DEFAULT_STUDIO_POLICIES },
      allowReferencePhoto: false
    },
    staff: [{ id: 'demo-5-staff-1', displayName: 'Paola Méndez' }],
    services: [
      {
        id: 'demo-5-svc-1',
        name: 'Manicure Clásico',
        description: 'Limado, retiro de cutícula, exfoliación e hidratación con esmalte tradicional.',
        durationMin: 45,
        priceMxn: 240
      },
      {
        id: 'demo-5-svc-2',
        name: 'Pedicure Spa',
        description: 'Limpieza completa de pies, exfoliación mineral y masaje relajante.',
        durationMin: 60,
        priceMxn: 350
      },
      {
        id: 'demo-5-svc-3',
        name: 'Paquete Mani & Pedi Clásico',
        description: 'Sesión combinada de manos y pies con acabado tradicional o brillo fortalecedor.',
        durationMin: 90,
        priceMxn: 540
      }
    ],
    addons: [],
    products: [],
    promotions: [],
    schedules: buildMonSatSchedules('10:00', '18:30', '10:00', '16:00')
  }
];

export function getDemoTodayGdl(): string {
  try {
    const formatted = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Mexico_City',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).format(new Date());
    if (/^\d{4}-\d{2}-\d{2}$/.test(formatted)) return formatted;
  } catch {
    // fallback below
  }
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseHhmmToMin(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

function minToHhmm(totalMin: number): string {
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function formatDemoTime12(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${suffix}`;
}

function getDayOfWeekUtc(dateStr: string): number {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function getDemoStudioBySlug(slug: string): DemoStudioBundle | null {
  const normalized = slug.trim().toLowerCase();
  return DEMO_STUDIOS.find((item) => item.slug === normalized) ?? null;
}

export function getDemoSlotsForDate(params: {
  slug: string;
  dateStr: string;
  serviceId: string;
  staffId?: string;
  extraMinutes?: number;
}): { slots: DemoSlotItem[]; closedReason: string } {
  const bundle = getDemoStudioBySlug(params.slug);
  if (!bundle) return { slots: [], closedReason: 'NOT_FOUND' };

  const dow = getDayOfWeekUtc(params.dateStr);
  const sched = bundle.schedules.find((s) => s.day_of_week === dow);
  if (!sched || sched.is_closed) {
    return { slots: [], closedReason: 'WEEKLY_CLOSED' };
  }

  const service =
    bundle.services.find((s) => s.id === params.serviceId) ?? bundle.services[0];
  const duration = Math.max(
    30,
    (service?.durationMin ?? 60) + Math.max(0, params.extraMinutes ?? 0)
  );
  const openMin = parseHhmmToMin(sched.open_time);
  const closeMin = parseHhmmToMin(sched.close_time);
  const breakStart = sched.break_start ? parseHhmmToMin(sched.break_start) : null;
  const breakEnd = sched.break_end ? parseHhmmToMin(sched.break_end) : null;
  const step = duration >= 90 ? 60 : 45;

  const allSlots: DemoSlotItem[] = [];
  for (let start = openMin; start + duration <= closeMin; start += step) {
    const end = start + duration;
    if (
      breakStart !== null &&
      breakEnd !== null &&
      start < breakEnd &&
      end > breakStart
    ) {
      continue;
    }
    const startTime = minToHhmm(start);
    const endTime = minToHhmm(end);
    allSlots.push({
      startTime,
      endTime,
      label: formatDemoTime12(startTime)
    });
  }

  if (allSlots.length <= 4) {
    return { slots: allSlots, closedReason: '' };
  }

  // Deterministic realistic availability (keeps majority of slots open across the 7 days)
  const seed = hashSeed(`${bundle.slug}|${params.dateStr}|${params.staffId || 'any'}`);
  const filtered = allSlots.filter((_, idx) => (idx + seed) % 4 !== 1);
  return {
    slots: filtered.length > 0 ? filtered : allSlots,
    closedReason: ''
  };
}

export interface DemoShopCardItem extends ShopCard {
  hasStore: boolean;
  hasPromos: boolean;
  openSunday: boolean;
  demoBadge: string;
  defaultTheme: BeloftTheme;
}

export function getDemoShopCards(todayGdl = getDemoTodayGdl()): DemoShopCardItem[] {
  const dow = getDayOfWeekUtc(todayGdl);

  return DEMO_STUDIOS.map((bundle) => {
    const { shop, services, products, promotions, schedules, demoBadge } = bundle;
    const minPriceMxn = services.reduce(
      (min, svc) => (svc.priceMxn < min ? svc.priceMxn : min),
      services[0]?.priceMxn ?? 0
    );
    const todaySched = schedules.find((s) => s.day_of_week === dow);
    const todayHours =
      todaySched && !todaySched.is_closed
        ? `${formatDemoTime12(todaySched.open_time)} – ${formatDemoTime12(todaySched.close_time)}`
        : null;

    const todaySlots = getDemoSlotsForDate({
      slug: bundle.slug,
      dateStr: todayGdl,
      serviceId: services[0]?.id ?? '',
      staffId: bundle.staff[0]?.id
    });

    const cardPhotos: string[] = [];
    if (shop.coverUrl) cardPhotos.push(shop.coverUrl);
    for (const url of shop.galleryUrls) {
      if (url && !cardPhotos.includes(url)) cardPhotos.push(url);
    }

    return {
      id: shop.id,
      slug: shop.slug,
      name: shop.name,
      category: shop.category,
      planTier: shop.planTier,
      isVerified: shop.isVerified,
      municipality: shop.municipality,
      neighborhood: shop.neighborhood,
      addressLine: shop.addressLine,
      logoUrl: shop.logoUrl ?? null,
      galleryUrls: cardPhotos,
      minPriceMxn,
      slotsToday: todaySlots.slots.length,
      closedReason: todaySlots.closedReason,
      todayHours,
      demoBadge,
      hasStore: products.length > 0,
      hasPromos: promotions.length > 0,
      openSunday: schedules.some((s) => s.day_of_week === 0 && !s.is_closed),
      defaultTheme: shop.defaultTheme
    };
  });
}

export function useNoIndexRobots(active: boolean) {
  useEffect(() => {
    if (!active || typeof document === 'undefined') return;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const existed = Boolean(meta);
    const prevContent = meta?.getAttribute('content') ?? null;

    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'robots');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', 'noindex, nofollow');

    return () => {
      const current = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
      if (!current) return;
      if (existed && prevContent !== null) {
        current.setAttribute('content', prevContent);
      } else {
        current.remove();
      }
    };
  }, [active]);
}
