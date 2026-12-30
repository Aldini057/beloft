export const LAUNCH_PRO_PROMO_END = '2027-02-28T23:59:59-06:00';
export const LAUNCH_PRO_PROMO_END_DATE = '2027-02-28';

export const BELOFT_THEMES = ['perla', 'marfil', 'obsidiana'] as const;
export type BeloftTheme = (typeof BELOFT_THEMES)[number];

export const PLAN_LIMITS = {
  FREE: {
    maxStaff: 1,
    maxServices: 6,
    maxGalleryPhotos: 3,
    allowedThemes: ['perla'] as BeloftTheme[],
    allowStore: false,
    allowPromotions: false
  },
  BASIC: {
    maxStaff: 2,
    maxServices: 999,
    maxGalleryPhotos: 6,
    allowedThemes: ['perla', 'marfil', 'obsidiana'] as BeloftTheme[],
    allowStore: false,
    allowPromotions: false
  },
  PRO: {
    maxStaff: 999,
    maxServices: 999,
    maxGalleryPhotos: 15,
    allowedThemes: ['perla', 'marfil', 'obsidiana'] as BeloftTheme[],
    allowStore: true,
    allowPromotions: true
  }
} as const;

export function getGdlDateTimeIso(baseDate: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Mexico_City',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }).formatToParts(baseDate);

  const map: Record<string, string> = {};
  for (const p of parts) {
    if (p.type !== 'literal') map[p.type] = p.value;
  }
  const hour = map.hour === '24' ? '00' : map.hour;
  return `${map.year}-${map.month}-${map.day}T${hour}:${map.minute}:${map.second}-06:00`;
}

export function isLaunchProPromoActive(now: Date = new Date()): boolean {
  return getGdlDateTimeIso(now) < LAUNCH_PRO_PROMO_END;
}

export function isLaunchProPromoDate(planExpiresAt?: string | null): boolean {
  const raw = (planExpiresAt || '').trim();
  return (
    Boolean(raw) &&
    (raw === LAUNCH_PRO_PROMO_END || raw.slice(0, 10) === LAUNCH_PRO_PROMO_END_DATE)
  );
}
