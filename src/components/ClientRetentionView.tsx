import { useEffect, useState } from 'react';
import {
  FileText,
  Lock,
  MessageCircle,
  Save,
  Search,
  Sparkles,
  Users
} from 'lucide-react';
import { apiRequest } from '../client/api.js';
import { buildWhatsAppRetouchUrl } from '../shared/beloft.js';

interface RetentionClient {
  clientPhone: string;
  clientName: string;
  completedCount: number;
  lastCompletedDate: string | null;
  lastServiceName: string | null;
  daysSince: number | null;
  hasFutureActive: boolean;
  technicalNotes: string;
  updatedAt: string | null;
}

interface ClientRetentionViewProps {
  planTier: string;
  onError?: (msg: string) => void;
  onNotice?: (msg: string) => void;
}

export function ClientRetentionView({
  planTier,
  onError,
  onNotice
}: ClientRetentionViewProps) {
  const [loading, setLoading] = useState(true);
  const [locked, setLocked] = useState(planTier.trim().toUpperCase() !== 'PRO');
  const [shopSlug, setShopSlug] = useState('');
  const [shopName, setShopName] = useState('');
  const [retouchDue, setRetouchDue] = useState<RetentionClient[]>([]);
  const [clients, setClients] = useState<RetentionClient[]>([]);
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<'RETOUCH' | 'ALL'>('RETOUCH');
  const [editingPhone, setEditingPhone] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [savingPhone, setSavingPhone] = useState<string | null>(null);

  async function loadRetention() {
    setLoading(true);
    try {
      const res = await apiRequest<{
        locked: boolean;
        shopSlug: string;
        shopName: string;
        retouchDue: RetentionClient[];
        clients: RetentionClient[];
      }>('/api/panel/clients/retention', {}, true);
      setLocked(Boolean(res.locked));
      setShopSlug(res.shopSlug || '');
      setShopName(res.shopName || '');
      setRetouchDue(res.retouchDue || []);
      setClients(res.clients || []);
    } catch (err) {
      onError?.(err instanceof Error ? err.message : 'No se pudo cargar la lista de clientas.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadRetention();
  }, [planTier]);

  async function handleSaveNote(client: RetentionClient) {
    setSavingPhone(client.clientPhone);
    onError?.('');
    try {
      await apiRequest(
        `/api/panel/clients/${encodeURIComponent(client.clientPhone)}/notes`,
        {
          method: 'PUT',
          body: JSON.stringify({
            clientName: client.clientName,
            technicalNotes: noteDraft
          })
        },
        true
      );
      const updated = noteDraft.trim();
      setClients((prev) =>
        prev.map((c) =>
          c.clientPhone === client.clientPhone ? { ...c, technicalNotes: updated } : c
        )
      );
      setRetouchDue((prev) =>
        prev.map((c) =>
          c.clientPhone === client.clientPhone ? { ...c, technicalNotes: updated } : c
        )
      );
      setEditingPhone(null);
      onNotice?.(`Ficha técnica guardada para ${client.clientName}.`);
    } catch (err) {
      onError?.(err instanceof Error ? err.message : 'No se pudo guardar la ficha técnica.');
    } finally {
      setSavingPhone(null);
    }
  }

  if (loading) {
    return (
      <div className="p-8 text-center text-sm text-[#9A9AA3] rounded-2xl border border-white/[0.08] bg-[#141417]">
        Cargando clientas y retoques...
      </div>
    );
  }

  if (locked) {
    return (
      <div className="p-6 sm:p-8 rounded-2xl border border-amber-500/30 bg-amber-500/10 text-center space-y-3">
        <div className="w-10 h-10 mx-auto rounded-full bg-amber-500/20 flex items-center justify-center text-amber-300">
          <Lock className="w-5 h-5" />
        </div>
        <h2 className="text-lg font-bold text-white">Clientas / Retoques (Plan Pro)</h2>
        <p className="text-xs text-[#D4D4D8] max-w-md mx-auto">
          Detecta automáticamente a las clientas que ya cumplen 15 a 45 días desde su última visita
          para enviarles recordatorio de retoque por WhatsApp, y guarda su ficha técnica privada
          (curvatura, largo, alergias, tonos).
        </p>
      </div>
    );
  }

  const term = search.trim().toLowerCase();
  const visibleList = (activeTab === 'RETOUCH' ? retouchDue : clients).filter((cl) => {
    if (!term) return true;
    return (
      cl.clientName.toLowerCase().includes(term) ||
      cl.clientPhone.includes(term) ||
      (cl.technicalNotes || '').toLowerCase().includes(term)
    );
  });

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-white/[0.08] bg-[#141417] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-[var(--accent)]" /> Clientas / Retoques
            </h2>
            <p className="text-xs text-[#9A9AA3]">
              Seguimiento de retoques (15 a 45 días) y ficha técnica privada por clienta.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('RETOUCH')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                activeTab === 'RETOUCH'
                  ? 'bg-white text-[#0B0B0D] border-white'
                  : 'bg-black/20 text-[#9A9AA3] border-white/[0.12] hover:text-white'
              }`}
            >
              Ya les toca retoque ({retouchDue.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('ALL')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                activeTab === 'ALL'
                  ? 'bg-white text-[#0B0B0D] border-white'
                  : 'bg-black/20 text-[#9A9AA3] border-white/[0.12] hover:text-white'
              }`}
            >
              Todas ({clients.length})
            </button>
          </div>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-[#9A9AA3] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por nombre, teléfono o nota técnica..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-white/[0.12] bg-[#0B0B0D] text-white text-xs"
          />
        </div>

        {visibleList.length === 0 ? (
          <div className="py-10 text-center text-xs text-[#9A9AA3]">
            {activeTab === 'RETOUCH'
              ? 'No hay clientas pendientes de retoque (15–45 días sin cita futura) por ahora.'
              : 'No se encontraron clientas con ese filtro.'}
          </div>
        ) : (
          <div className="space-y-2.5">
            {visibleList.map((cl) => {
              const isEditing = editingPhone === cl.clientPhone;
              const waUrl =
                cl.lastCompletedDate && cl.daysSince !== null
                  ? buildWhatsAppRetouchUrl({
                      clientPhone: cl.clientPhone,
                      clientName: cl.clientName,
                      studioName: shopName,
                      shopSlug,
                      daysSince: cl.daysSince,
                      lastServiceName: cl.lastServiceName || 'tu servicio'
                    })
                  : null;
              const isIdealWindow =
                cl.daysSince !== null && cl.daysSince >= 15 && cl.daysSince <= 21;

              return (
                <div
                  key={cl.clientPhone}
                  className="rounded-xl border border-white/[0.08] bg-black/20 p-3.5 space-y-2.5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-white">{cl.clientName}</span>
                        <span className="text-xs text-[#9A9AA3]">{cl.clientPhone}</span>
                        {cl.daysSince !== null && !cl.hasFutureActive && cl.daysSince >= 15 && cl.daysSince <= 45 && (
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                              isIdealWindow
                                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                                : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                            }`}
                          >
                            <Sparkles className="w-2.5 h-2.5" />
                            Hace {cl.daysSince} días
                          </span>
                        )}
                        {cl.hasFutureActive && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-sky-500/15 text-sky-300 border border-sky-500/30">
                            Con cita próxima
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-[#9A9AA3]">
                        {cl.completedCount} {cl.completedCount === 1 ? 'visita' : 'visitas'}
                        {cl.lastCompletedDate
                          ? ` · Última: ${cl.lastCompletedDate} (${cl.lastServiceName || 'Servicio'})`
                          : ''}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {waUrl && activeTab === 'RETOUCH' && (
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          Recordar por WhatsApp
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          if (isEditing) {
                            setEditingPhone(null);
                          } else {
                            setEditingPhone(cl.clientPhone);
                            setNoteDraft(cl.technicalNotes || '');
                          }
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-white/[0.12] text-xs font-semibold text-[#FAFAFA] hover:bg-white/[0.08] transition"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        {isEditing ? 'Cerrar' : cl.technicalNotes ? 'Editar ficha' : 'Agregar ficha'}
                      </button>
                    </div>
                  </div>

                  {!isEditing && cl.technicalNotes && (
                    <div className="text-[11px] text-[#D4D4D8] bg-white/[0.04] border border-white/[0.06] rounded-lg px-2.5 py-1.5 whitespace-pre-wrap">
                      <span className="font-semibold text-[#FAFAFA]">Ficha técnica:</span>{' '}
                      {cl.technicalNotes}
                    </div>
                  )}

                  {isEditing && (
                    <div className="space-y-2 pt-1">
                      <textarea
                        rows={3}
                        maxLength={1000}
                        value={noteDraft}
                        onChange={(e) => setNoteDraft(e.target.value)}
                        placeholder="Ej. Curvatura D, largos 9-12mm, ojo sensible, tono nude milky #04..."
                        className="w-full px-3 py-2 rounded-lg border border-white/[0.12] bg-[#0B0B0D] text-white text-xs"
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingPhone(null)}
                          className="px-3 py-1.5 rounded-full text-xs text-[#9A9AA3] hover:text-white"
                        >
                          Cancelar
                        </button>
                        <button
                          type="button"
                          disabled={savingPhone === cl.clientPhone}
                          onClick={() => handleSaveNote(cl)}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-white text-[#0B0B0D] hover:bg-neutral-200 disabled:opacity-50 text-xs font-bold"
                        >
                          <Save className="w-3.5 h-3.5" />
                          {savingPhone === cl.clientPhone ? 'Guardando...' : 'Guardar ficha'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
