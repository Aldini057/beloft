import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Crown, MessageCircle } from 'lucide-react';

export interface KorteaPromoBannerProps {
  variant: 'panel' | 'public';
  onCtaClick?: () => void;
}

const KORTEA_PROMO_SLIDES = [
  {
    id: 'pro',
    badge: 'BELOFT PRO · $150 MXN/MES',
    title: 'Sube a Beloft Pro ($150 MXN/mes)',
    body: 'Especialistas ilimitadas, hasta 15 fotos de galería, 3 temas, Tienda con inventario, Promos y comisiones por estación',
    cta: 'Ver Plan Pro',
    icon: 'pro' as const
  },
  {
    id: 'whatsapp',
    badge: 'AGENDA BELOFT · 24/7',
    title: 'Agenda 24/7 para tu estudio',
    body: "Tus clientas eligen servicio y horario disponible sin esperar respuesta todo el día — comparte tu enlace directo en Instagram y WhatsApp",
    cta: 'Ver beneficios',
    icon: 'whatsapp' as const
  }
];

export function KorteaPromoBanner({ variant, onCtaClick }: KorteaPromoBannerProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [timerReset, setTimerReset] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % KORTEA_PROMO_SLIDES.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [timerReset]);

  const activeIdx = slideIdx % KORTEA_PROMO_SLIDES.length;
  const slide = KORTEA_PROMO_SLIDES[activeIdx];
  const isPanel = variant === 'panel';

  return (
    <div
      role="region"
      aria-label="Beneficios de Beloft para estudios"
      onClick={() => {
        setSlideIdx((prev) => (prev + 1) % KORTEA_PROMO_SLIDES.length);
        setTimerReset((n) => n + 1);
      }}
      className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent)] p-4 sm:p-5 transition cursor-pointer select-none space-y-3"
    >
      <div
        key={slide.id}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5"
      >
        <div className="flex items-start gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-primary)] flex items-center justify-center shrink-0">
            {slide.icon === 'pro' ? (
              <Crown className="w-4 h-4 text-[var(--accent)]" />
            ) : (
              <MessageCircle className="w-4 h-4 text-[var(--accent)]" />
            )}
          </div>
          <div className="min-w-0 space-y-1">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {slide.badge}
            </div>
            <div className="text-sm font-semibold text-[var(--text-primary)] leading-snug">
              {slide.title}
            </div>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">{slide.body}</p>
          </div>
        </div>
        <Link
          to={isPanel ? '/panel/ajustes' : '/registro'}
          state={isPanel ? { settingsTab: 'TEAM' } : undefined}
          onClick={(e) => {
            e.stopPropagation();
            onCtaClick?.();
          }}
          className="inline-flex items-center justify-center rounded-full bg-[var(--cta-bg)] hover:opacity-90 text-[var(--cta-text)] px-4 py-2 text-xs font-semibold shrink-0 transition whitespace-nowrap self-start sm:self-center"
        >
          {slide.cta} →
        </Link>
      </div>
      <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[var(--border-subtle)]">
        <span className="text-[10px] text-[var(--text-muted)]">
          {isPanel
            ? 'Beneficios Beloft · Se oculta en Plan Pro'
            : '¿Tienes un estudio? Haz clic para ver más'}
        </span>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-[var(--text-muted)] tabular-nums">
            {activeIdx + 1}/{KORTEA_PROMO_SLIDES.length}
          </span>
          <div className="flex items-center" role="tablist" aria-label="Mensajes de Beloft">
            {KORTEA_PROMO_SLIDES.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Ver mensaje ${idx + 1}: ${item.title}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSlideIdx(idx);
                    setTimerReset((n) => n + 1);
                  }}
                  className="p-1.5 cursor-pointer focus:outline-none rounded-full"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all ${
                      active
                        ? 'w-5 bg-[var(--accent)]'
                        : 'w-1.5 bg-[var(--border-subtle)] hover:bg-[var(--accent)]/60'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
