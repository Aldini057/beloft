import { useState, type FormEvent } from 'react';
import { Lock, Plus, Sparkles, Trash2 } from 'lucide-react';
import { apiRequest } from '../client/api.js';
import type { ServiceAddonItem } from '../shared/beloft.js';

interface ServiceRef {
  id: string;
  name: string;
  isActive?: boolean;
}

interface ServiceAddonsManagerProps {
  planTier: string;
  addons: ServiceAddonItem[];
  services: ServiceRef[];
  onChanged: () => Promise<void> | void;
  onError: (msg: string) => void;
  onNotice: (msg: string) => void;
}

export function ServiceAddonsManager({
  planTier,
  addons,
  services,
  onChanged,
  onError,
  onNotice
}: ServiceAddonsManagerProps) {
  const isLocked = planTier.trim().toUpperCase() === 'FREE';
  const [name, setName] = useState('');
  const [serviceId, setServiceId] = useState('');
  const [extraMinutes, setExtraMinutes] = useState('15');
  const [extraPrice, setExtraPrice] = useState('80');
  const [priceIsFrom, setPriceIsFrom] = useState(false);
  const [busy, setBusy] = useState(false);

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    if (isLocked || !name.trim()) return;
    setBusy(true);
    onError('');
    try {
      await apiRequest(
        '/api/panel/addons',
        {
          method: 'POST',
          body: JSON.stringify({
            name: name.trim(),
            serviceId: serviceId || null,
            extraMinutes: Number(extraMinutes) || 0,
            extraPrice: Number(extraPrice) || 0,
            priceIsFrom
          })
        },
        true
      );
      setName('');
      setServiceId('');
      setExtraMinutes('15');
      setExtraPrice('80');
      setPriceIsFrom(false);
      onNotice('Extra agregado.');
      await onChanged();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'No se pudo agregar el extra.');
    } finally {
      setBusy(false);
    }
  }

  async function handleToggleActive(addon: ServiceAddonItem) {
    setBusy(true);
    onError('');
    try {
      await apiRequest(
        `/api/panel/addons/${encodeURIComponent(addon.id)}`,
        {
          method: 'PUT',
          body: JSON.stringify({ isActive: !addon.isActive })
        },
        true
      );
      await onChanged();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'No se pudo actualizar el extra.');
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(addon: ServiceAddonItem) {
    setBusy(true);
    onError('');
    try {
      await apiRequest(
        `/api/panel/addons/${encodeURIComponent(addon.id)}`,
        {
          method: 'DELETE'
        },
        true
      );
      onNotice('Extra eliminado.');
      await onChanged();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'No se pudo eliminar el extra.');
    } finally {
      setBusy(false);
    }
  }

  const serviceNameById = new Map(services.map((s) => [s.id, s.name]));

  return (
    <div className="pt-5 border-t border-white/[0.08] space-y-3">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[var(--accent)]" />
            Extras / Add-ons
          </h3>
          <p className="text-[11px] text-[#9A9AA3]">
            Opciones adicionales (ej. Retiro de gel, Diseño por uña, Efecto espejo) que suman tiempo y precio.
          </p>
        </div>
        {isLocked && (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-[11px] font-semibold text-amber-300">
            <Lock className="w-3 h-3" /> Disponible en Plan Básico / Pro
          </span>
        )}
      </div>

      {!isLocked && (
        <form onSubmit={handleCreate} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 p-3 rounded-xl bg-black/25 border border-white/[0.08]">
          <input
            type="text"
            required
            maxLength={80}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ej. Retiro de gel / Nail art x2"
            className="sm:col-span-4 px-3 py-2 rounded-lg border border-white/[0.12] bg-[#0B0B0D] text-white text-xs"
          />
          <select
            value={serviceId}
            onChange={(e) => setServiceId(e.target.value)}
            className="sm:col-span-3 px-2.5 py-2 rounded-lg border border-white/[0.12] bg-[#0B0B0D] text-white text-xs"
          >
            <option value="">Todos los servicios</option>
            {services
              .filter((s) => s.isActive !== false)
              .map((s) => (
                <option key={s.id} value={s.id}>
                  Solo: {s.name}
                </option>
              ))}
          </select>
          <input
            type="number"
            min={0}
            max={180}
            step={5}
            value={extraMinutes}
            onChange={(e) => setExtraMinutes(e.target.value)}
            placeholder="+min"
            title="Minutos extra"
            className="sm:col-span-2 px-2.5 py-2 rounded-lg border border-white/[0.12] bg-[#0B0B0D] text-white text-xs"
          />
          <input
            type="number"
            min={0}
            step={1}
            value={extraPrice}
            onChange={(e) => setExtraPrice(e.target.value)}
            placeholder="+$ MXN"
            title="Precio extra MXN"
            className="sm:col-span-2 px-2.5 py-2 rounded-lg border border-white/[0.12] bg-[#0B0B0D] text-white text-xs"
          />
          <button
            type="submit"
            disabled={busy || !name.trim()}
            className="sm:col-span-1 inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg bg-white text-[#0B0B0D] hover:bg-neutral-200 disabled:opacity-50 text-xs font-bold"
            title="Agregar extra"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
          <label className="sm:col-span-12 inline-flex items-center gap-2 text-[11px] text-[#9A9AA3] cursor-pointer">
            <input
              type="checkbox"
              checked={priceIsFrom}
              onChange={(e) => setPriceIsFrom(e.target.checked)}
              className="rounded border-white/20"
            />
            Mostrar precio como &quot;Desde $X&quot;
          </label>
        </form>
      )}

      {addons.length === 0 ? (
        <div className="text-xs text-[#9A9AA3] py-2">
          {isLocked
            ? 'Sube a Básico o Pro para ofrecer extras y calcular la duración exacta automáticamente.'
            : 'Aún no tienes extras configurados.'}
        </div>
      ) : (
        <div className="space-y-2">
          {addons.map((addon) => (
            <div
              key={addon.id}
              className={`flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 rounded-xl border text-xs ${
                addon.isActive
                  ? 'bg-black/20 border-white/[0.08]'
                  : 'bg-black/10 border-white/[0.05] opacity-60'
              }`}
            >
              <div className="min-w-0">
                <div className="font-semibold text-white">
                  {addon.name}
                  <span className="ml-2 text-[#9A9AA3] font-normal">
                    +{addon.extraMinutes} min · {addon.priceIsFrom ? 'Desde ' : '+'}${addon.extraPrice} MXN
                  </span>
                </div>
                <div className="text-[11px] text-[#9A9AA3]">
                  {addon.serviceId
                    ? `Aplica a: ${serviceNameById.get(addon.serviceId) || 'Servicio'}`
                    : 'Aplica a todos los servicios'}
                </div>
              </div>
              {!isLocked && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => handleToggleActive(addon)}
                    className="px-2.5 py-1 rounded-full border border-white/[0.12] text-[11px] text-[#FAFAFA] hover:bg-white/[0.08]"
                  >
                    {addon.isActive ? 'Pausar' : 'Activar'}
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => handleDelete(addon)}
                    className="p-1.5 rounded-full text-red-400 hover:bg-red-500/10"
                    title="Eliminar extra"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
