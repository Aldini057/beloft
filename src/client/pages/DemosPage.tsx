import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, SlidersHorizontal, X, ChevronDown, Sparkles } from 'lucide-react';
import { ShopCatalogCard } from './HomeSearchPage.js';
import {
  getDemoShopCards,
  getDemoTodayGdl,
  useNoIndexRobots
} from '../data/demoStudios.js';
import {
  CATEGORY_LABELS,
  STUDIO_CATEGORIES,
  ZMG_ZONES,
  normalizeZmgText
} from '../../shared/zmgZones.js';

function usePrefersReducedMotion(): boolean {
  const [prefersReduced, setPrefersReduced] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setPrefersReduced(event.matches);
    setPrefersReduced(mq.matches);
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);

  return prefersReduced;
}

export function DemosPage() {
  useNoIndexRobots(true);

  const reducedMotion = usePrefersReducedMotion();
  const [q, setQ] = useState('');
  const [municipality, setMunicipality] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [category, setCategory] = useState('ALL');
  const [openToday, setOpenToday] = useState(false);
  const [hasStore, setHasStore] = useState(false);
  const [hasPromos, setHasPromos] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const todayGdl = useMemo(() => getDemoTodayGdl(), []);
  const allDemoShops = useMemo(() => getDemoShopCards(todayGdl), [todayGdl]);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Vista previa de Explorar · Demos Beloft';
    return () => {
      document.title = prevTitle;
    };
  }, []);

  const availableNeighborhoods = municipality
    ? ZMG_ZONES.find((z) => z.municipality === municipality)?.neighborhoods || []
    : ZMG_ZONES.flatMap((z) => z.neighborhoods);

  const activeFiltersCount = [
    Boolean(municipality),
    Boolean(neighborhood),
    category !== 'ALL',
    openToday,
    hasStore,
    hasPromos
  ].filter(Boolean).length;

  function clearFilters() {
    setMunicipality('');
    setNeighborhood('');
    setCategory('ALL');
    setOpenToday(false);
    setHasStore(false);
    setHasPromos(false);
  }

  const filteredShops = useMemo(() => {
    const normQuery = normalizeZmgText(q);
    return allDemoShops.filter((shop) => {
      if (municipality && shop.municipality !== municipality) return false;
      if (neighborhood && shop.neighborhood !== neighborhood) return false;
      if (category !== 'ALL' && shop.category !== category) return false;
      if (openToday && shop.slotsToday <= 0) return false;
      if (hasStore && !shop.hasStore) return false;
      if (hasPromos && !shop.hasPromos) return false;
      if (normQuery) {
        const haystack = normalizeZmgText(
          [
            shop.name,
            shop.neighborhood,
            shop.municipality,
            shop.addressLine,
            shop.demoBadge,
            CATEGORY_LABELS[shop.category] || ''
          ].join(' ')
        );
        if (!haystack.includes(normQuery)) return false;
      }
      return true;
    });
  }, [allDemoShops, q, municipality, neighborhood, category, openToday, hasStore, hasPromos]);

  const trimmedQuery = q.trim();
  const hasActiveSearchOrFilters = activeFiltersCount > 0 || Boolean(trimmedQuery);

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Discreet preview banner */}
      <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
        <span className="inline-flex items-center gap-2 font-medium text-[var(--text-primary)]">
          <Sparkles className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
          Vista previa de Explorar · Así descubren y eligen tu estudio las clientas
        </span>
        <span className="text-[11px] text-[var(--text-muted)]">
          5 perfiles demo · Perla, Marfil y Obsidiana
        </span>
      </div>

      {/* Editorial Hero Beloft (identical layout to Explorar) */}
      <section className="space-y-4">
        <div
          className="rounded-3xl overflow-hidden relative bg-[var(--bg-surface)] border border-[var(--border-subtle)] min-h-[340px] sm:min-h-[380px] flex flex-col justify-end"
          style={{
            background:
              'radial-gradient(120% 100% at 100% 0%, var(--bg-card) 0%, var(--bg-surface) 62%)'
          }}
        >
          <div className="relative z-10 p-6 sm:p-10 lg:p-12 space-y-6">
            <div className="space-y-3 max-w-3xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                Beloft · Estudios de Belleza
              </p>
              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.1rem] font-extrabold tracking-tight leading-[1.06] text-[var(--text-primary)] max-w-3xl">
                Uñas, pestañas y cejas sin esperar en WhatsApp.
              </h1>
              <p className="text-sm sm:text-base text-[var(--text-muted)] max-w-xl">
                Explora estudios especializados, revisa horarios disponibles en vivo y agenda tu servicio en segundos.
              </p>
            </div>

            {/* Search Bar */}
            <div className="bg-[var(--bg-page)]/90 backdrop-blur-md border border-[var(--border-subtle)] rounded-3xl sm:rounded-full p-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shadow-lg max-w-3xl">
              <div className="flex-1 min-w-0 relative flex items-center">
                <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-4 pointer-events-none" />
                <input
                  type="text"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  aria-label="Buscar estudio demo, especialidad o colonia"
                  placeholder="Busca estudio, uñas, pestañas, cejas o colonia..."
                  className="w-full pl-11 pr-9 py-2.5 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
                />
                {q && (
                  <button
                    type="button"
                    onClick={() => setQ('')}
                    aria-label="Limpiar búsqueda"
                    className="absolute right-3 p-1 text-[#9A9AA3] hover:text-[#FAFAFA] transition"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setFiltersOpen((v) => !v)}
                  aria-expanded={filtersOpen}
                  className={`beloft-filters-btn flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium border transition ${
                    filtersOpen
                      ? 'bg-[var(--bg-card)] text-[var(--text-primary)] border-[var(--border-strong)] ring-1 ring-[var(--border-subtle)]'
                      : activeFiltersCount > 0
                        ? 'bg-[var(--bg-card)] text-[var(--text-primary)] border-[var(--border-strong)] hover:bg-[var(--accent-soft)]'
                        : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  <span>Filtros</span>
                  {activeFiltersCount > 0 && (
                    <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[#FFFFFF] text-[#0B0B0D] text-[10px] font-bold">
                      {activeFiltersCount}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Collapsible Filters Panel */}
        {filtersOpen && (
          <div className="rounded-2xl bg-[#141417] border border-white/[0.08] p-5 sm:p-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="demo-filter-municipality"
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9A9AA3] mb-2"
                >
                  Municipio
                </label>
                <div className="relative">
                  <select
                    id="demo-filter-municipality"
                    name="municipality"
                    value={municipality}
                    onChange={(e) => {
                      setMunicipality(e.target.value);
                      setNeighborhood('');
                    }}
                    className="w-full pl-3.5 pr-9 py-2.5 rounded-xl bg-[#0B0B0D] border border-white/[0.08] text-sm text-[#FAFAFA] focus:outline-none focus:border-white/25 transition appearance-none cursor-pointer"
                  >
                    <option value="">Todo Guadalajara (ZMG)</option>
                    {ZMG_ZONES.map((z) => (
                      <option key={z.municipality} value={z.municipality}>
                        {z.municipality}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9A9AA3]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="demo-filter-neighborhood"
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9A9AA3] mb-2"
                >
                  Colonia
                </label>
                <div className="relative">
                  <select
                    id="demo-filter-neighborhood"
                    name="neighborhood"
                    value={neighborhood}
                    onChange={(e) => setNeighborhood(e.target.value)}
                    className="w-full pl-3.5 pr-9 py-2.5 rounded-xl bg-[#0B0B0D] border border-white/[0.08] text-sm text-[#FAFAFA] focus:outline-none focus:border-white/25 transition appearance-none cursor-pointer"
                  >
                    <option value="">Todas las colonias</option>
                    {availableNeighborhoods.map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9A9AA3]"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Categoría
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {[{ id: 'ALL', label: 'Todo' }, ...STUDIO_CATEGORIES].map((pill) => (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setCategory(pill.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition border ${
                      category === pill.id
                        ? 'bg-[#FFFFFF] text-[#0B0B0D] border-[#FFFFFF]'
                        : 'bg-white/[0.04] text-[#9A9AA3] border-white/[0.08] hover:text-[#FAFAFA] hover:bg-white/[0.08]'
                    }`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/[0.08]">
              <div className="flex flex-wrap items-center gap-2.5">
                <label className="inline-flex items-center gap-2 text-xs text-[#FAFAFA] cursor-pointer select-none mr-1">
                  <input
                    type="checkbox"
                    checked={openToday}
                    onChange={(e) => setOpenToday(e.target.checked)}
                    className="rounded accent-[#FFFFFF] w-4 h-4 bg-[#0B0B0D] border-white/20"
                  />
                  Solo con lugares libres hoy
                </label>

                {[
                  {
                    key: 'hasStore',
                    label: 'Con tienda',
                    active: hasStore,
                    toggle: () => setHasStore((v) => !v)
                  },
                  {
                    key: 'hasPromos',
                    label: 'Con promociones',
                    active: hasPromos,
                    toggle: () => setHasPromos((v) => !v)
                  }
                ].map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.toggle}
                    className={`px-3 py-1 rounded-full text-xs font-medium border transition ${
                      chip.active
                        ? 'bg-[#FFFFFF] text-[#0B0B0D] border-[#FFFFFF]'
                        : 'bg-white/[0.04] text-[#9A9AA3] border-white/[0.08] hover:text-[#FAFAFA] hover:bg-white/[0.08]'
                    }`}
                  >
                    {chip.active ? '✓ ' : ''}
                    {chip.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={clearFilters}
                className="text-xs font-medium text-[#9A9AA3] hover:text-[#FAFAFA] underline underline-offset-4 transition"
              >
                Limpiar filtros
              </button>
            </div>
          </div>
        )}

        {/* Quick 5-category pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {[{ id: 'ALL', label: 'Todos los estudios' }, ...STUDIO_CATEGORIES].map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`min-h-[38px] px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition ${
                  active
                    ? 'bg-[var(--cta-bg)] text-[var(--cta-text)] border-[var(--cta-bg)]'
                    : 'bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[var(--accent)]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Editorial Catalog Grid */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2
            aria-live="polite"
            className="font-display text-lg font-bold tracking-tight text-[#FAFAFA]"
          >
            {filteredShops.length} estudio{filteredShops.length === 1 ? '' : 's'} de demostración
          </h2>
          <Link
            to="/registro"
            className="text-xs font-medium text-[#9A9AA3] hover:text-[#FAFAFA] transition"
          >
            ¿Tienes un estudio? Regístralo gratis →
          </Link>
        </div>

        {filteredShops.length === 0 && hasActiveSearchOrFilters ? (
          <div className="p-10 rounded-2xl bg-[#141417] border border-white/[0.08] text-center space-y-3">
            <div className="font-display text-base font-bold text-[#FAFAFA]">
              No encontramos estudios demo con estos filtros.
            </div>
            <p className="text-sm text-[#9A9AA3]">
              Prueba limpiando la búsqueda o eligiendo otra categoría.
            </p>
            <button
              type="button"
              onClick={() => {
                setQ('');
                clearFilters();
              }}
              className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 hover:bg-white/15 text-xs font-medium text-white transition"
            >
              Limpiar búsqueda y filtros
            </button>
          </div>
        ) : (
          <div
            className={
              filteredShops.length <= 2
                ? 'grid grid-cols-1 md:grid-cols-2 gap-8'
                : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
            }
          >
            {filteredShops.map((shop) => (
              <ShopCatalogCard
                key={shop.id}
                shop={shop}
                reducedMotion={reducedMotion}
                href={`/demos/${shop.slug}`}
                demoBadge={shop.demoBadge}
                showVerifiedBadge
                showAddressAndHours
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
