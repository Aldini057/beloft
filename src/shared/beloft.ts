import type { BeloftTheme } from './promo.js';

export type DepositStatus =
  | 'NONE'
  | 'PENDING_REVIEW'
  | 'PENDING_DEPOSIT'
  | 'DEPOSIT_CONFIRMED';

export interface StudioPolicies {
  toleranceMinutes: 0 | 10 | 15;
  noCompanions: boolean;
  cleanPrep: boolean;
  nonRefundableDeposit24h: boolean;
  customNote: string;
}

export const DEFAULT_STUDIO_POLICIES: StudioPolicies = {
  toleranceMinutes: 0,
  noCompanions: false,
  cleanPrep: false,
  nonRefundableDeposit24h: false,
  customNote: ''
};

export interface ServiceAddonItem {
  id: string;
  shopId: string;
  serviceId: string | null;
  name: string;
  extraMinutes: number;
  extraPrice: number;
  priceIsFrom: boolean;
  isActive: boolean;
}

export interface AppointmentAddonSnapshot {
  id: string;
  name: string;
  extraMinutes: number;
  extraPrice: number;
  priceIsFrom: boolean;
}

export function normalizeBeloftTheme(raw?: string | null): BeloftTheme {
  if (raw === 'marfil' || raw === 'obsidiana' || raw === 'perla') return raw;
  return 'perla';
}

export function sanitizeStudioPolicies(input: unknown): StudioPolicies {
  const src =
    input && typeof input === 'object' ? (input as Record<string, unknown>) : {};
  const tolRaw = Number(src.toleranceMinutes ?? 0);
  const toleranceMinutes: 0 | 10 | 15 =
    tolRaw === 15 ? 15 : tolRaw === 10 ? 10 : 0;
  const customNote =
    typeof src.customNote === 'string'
      ? src.customNote.replace(/\s+/g, ' ').trim().slice(0, 180)
      : '';
  return {
    toleranceMinutes,
    noCompanions: Boolean(src.noCompanions),
    cleanPrep: Boolean(src.cleanPrep),
    nonRefundableDeposit24h: Boolean(src.nonRefundableDeposit24h),
    customNote
  };
}

export function parseStudioPolicies(raw?: string | null): StudioPolicies {
  if (!raw || typeof raw !== 'string') return { ...DEFAULT_STUDIO_POLICIES };
  try {
    return sanitizeStudioPolicies(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_STUDIO_POLICIES };
  }
}

export function hasActiveStudioPolicies(policies: StudioPolicies): boolean {
  return (
    policies.toleranceMinutes > 0 ||
    policies.noCompanions ||
    policies.cleanPrep ||
    policies.nonRefundableDeposit24h ||
    policies.customNote.trim().length > 0
  );
}

export function formatStudioPolicyLines(policies: StudioPolicies): string[] {
  const lines: string[] = [];
  if (policies.toleranceMinutes > 0) {
    lines.push(`Tolerancia máxima de ${policies.toleranceMinutes} min.`);
  }
  if (policies.noCompanions) {
    lines.push('Asistir sin acompañantes.');
  }
  if (policies.cleanPrep) {
    lines.push('Acudir sin rímel o con uñas limpias según el servicio.');
  }
  if (policies.nonRefundableDeposit24h) {
    lines.push('Anticipo no reembolsable con menos de 24 h de anticipación.');
  }
  if (policies.customNote.trim()) {
    lines.push(policies.customNote.trim());
  }
  return lines;
}

export function parseAppointmentAddons(raw?: string | null): AppointmentAddonSnapshot[] {
  if (!raw || typeof raw !== 'string') return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => item && typeof item === 'object' && typeof item.name === 'string')
      .map((item) => ({
        id: String(item.id || ''),
        name: String(item.name || '').trim(),
        extraMinutes: Math.max(0, Math.round(Number(item.extraMinutes || 0))),
        extraPrice: Math.max(0, Number(item.extraPrice || 0)),
        priceIsFrom: Boolean(item.priceIsFrom)
      }))
      .filter((item) => item.name.length > 0);
  } catch {
    return [];
  }
}

export function normalizeDepositStatus(raw?: string | null): DepositStatus {
  if (
    raw === 'PENDING_REVIEW' ||
    raw === 'PENDING_DEPOSIT' ||
    raw === 'DEPOSIT_CONFIRMED'
  ) {
    return raw;
  }
  return 'NONE';
}

export function normalizeMxPhone10(raw?: string | null): string {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('52')) return digits.slice(2);
  if (digits.length === 13 && digits.startsWith('521')) return digits.slice(3);
  if (digits.length > 10) return digits.slice(-10);
  return digits;
}

export function calendarDaysDiff(fromDateStr: string, toDateStr: string): number {
  const [fy, fm, fd] = fromDateStr.split('-').map(Number);
  const [ty, tm, td] = toDateStr.split('-').map(Number);
  if (!fy || !fm || !fd || !ty || !tm || !td) return 0;
  const fromMs = Date.UTC(fy, fm - 1, fd);
  const toMs = Date.UTC(ty, tm - 1, td);
  return Math.floor((toMs - fromMs) / 86_400_000);
}

export function buildWhatsAppStep2Url(params: {
  clientPhone: string;
  clientName: string;
  studioName: string;
  serviceName: string;
  addons?: AppointmentAddonSnapshot[];
  dateLabel: string;
  timeLabel: string;
  estimatedPrice?: number | null;
  depositEnabled: boolean;
  depositAmount?: number | null;
}): string | null {
  const phone10 = normalizeMxPhone10(params.clientPhone);
  if (phone10.length !== 10) return null;

  const extrasText =
    params.addons && params.addons.length > 0
      ? ` + ${params.addons.map((a) => a.name).join(', ')}`
      : '';

  const lines: string[] = [
    `Hola ${params.clientName.trim() || 'amiga'}, te confirmamos disponibilidad en *${params.studioName}*.`,
    `Servicio: ${params.serviceName}${extrasText}`,
    `Fecha y hora: ${params.dateLabel} · ${params.timeLabel}`
  ];

  if (params.estimatedPrice && params.estimatedPrice > 0) {
    lines.push(`Presupuesto aproximado: $${Math.round(params.estimatedPrice)} MXN`);
  }

  if (params.depositEnabled && params.depositAmount && params.depositAmount > 0) {
    lines.push(
      `Para apartar tu espacio necesitamos un anticipo de $${Math.round(params.depositAmount)} MXN (se descuenta de tu total al finalizar). Te comparto los datos por este chat.`
    );
  } else {
    lines.push('¡Tu cita ya quedó confirmada! Te esperamos.');
  }

  const text = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/52${phone10}?text=${text}`;
}

export function buildWhatsAppRetouchUrl(params: {
  clientPhone: string;
  clientName: string;
  studioName: string;
  shopSlug: string;
  daysSince: number;
  lastServiceName: string;
}): string | null {
  const phone10 = normalizeMxPhone10(params.clientPhone);
  if (phone10.length !== 10) return null;
  const link = `https://beloft.adgg.uk/${params.shopSlug}`;
  const text = encodeURIComponent(
    `Hola ${params.clientName.trim() || 'amiga'}, hace ${params.daysSince} días fue tu visita de *${params.lastServiceName}* en *${params.studioName}*. ¿Ya te toca retoque? Agenda tu espacio aquí: ${link}`
  );
  return `https://wa.me/52${phone10}?text=${text}`;
}
