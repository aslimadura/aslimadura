import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  MapPin,
  Minus,
  Package,
  Plus,
  Truck,
} from 'lucide-react';
import type { CourierService, ShippingCategory, ShippingQuote } from '../types';
import {
  formatRupiah,
  getShippingQuotes,
  SHIPPING_DESTINATIONS,
  SHIPPING_ORIGIN,
} from '../utils/commerce';

interface ShippingCalculatorProps {
  initialDestination?: string;
  initialWeightKg?: number;
  selectedCourier?: CourierService;
  onSelectCourier?: (quote: ShippingQuote, destination: string) => void;
  compact?: boolean;
  title?: string;
}

const CATEGORY_FILTERS: { id: 'ALL' | ShippingCategory; label: string }[] = [
  { id: 'ALL', label: 'Semua Kurir' },
  { id: 'Reguler', label: 'Reguler' },
  { id: 'Kargo', label: 'Kargo Hemat' },
  { id: 'Ekspres', label: 'Ekspres' },
  { id: 'Lokal', label: 'Lokal Jatim' },
];

const WEIGHT_PRESETS = [
  { kg: 1, label: '1 kg' },
  { kg: 2, label: '2 kg' },
  { kg: 5, label: '5 kg' },
  { kg: 10, label: '10 kg (Kargo)' },
  { kg: 20, label: '20 kg (Grosir)' },
];

export const ShippingCalculator: React.FC<ShippingCalculatorProps> = ({
  initialDestination = 'Surabaya, Jawa Timur',
  initialWeightKg = 1,
  selectedCourier,
  onSelectCourier,
  compact = false,
  title = 'Cek Ongkos Kirim & Pilih Ekspedisi',
}) => {
  const [destination, setDestination] = useState<string>(initialDestination);
  const [weightKg, setWeightKg] = useState<number>(
    Math.max(1, Math.round(initialWeightKg))
  );
  const [categoryFilter, setCategoryFilter] = useState<
    'ALL' | ShippingCategory
  >('ALL');
  const [localSelected, setLocalSelected] = useState<CourierService>(
    selectedCourier ?? 'J&T Express'
  );

  // Sync weight when parent updates (e.g. switching Eceran -> Paket Mitra/Distributor)
  React.useEffect(() => {
    setWeightKg(Math.max(1, Math.round(initialWeightKg)));
  }, [initialWeightKg]);

  React.useEffect(() => {
    if (selectedCourier) {
      setLocalSelected(selectedCourier);
    }
  }, [selectedCourier]);

  const activeCourier = selectedCourier ?? localSelected;

  const allQuotes = useMemo(
    () =>
      getShippingQuotes({
        destination: destination.trim() || 'Surabaya, Jawa Timur',
        weightKg,
      }),
    [destination, weightKg]
  );

  const visibleQuotes = useMemo(() => {
    if (categoryFilter === 'ALL') return allQuotes;
    return allQuotes.filter((q) => q.category === categoryFilter);
  }, [allQuotes, categoryFilter]);

  const activeQuoteObj = useMemo(
    () => allQuotes.find((q) => q.courier === activeCourier) ?? allQuotes[0],
    [allQuotes, activeCourier]
  );

  const handleChooseQuote = (quote: ShippingQuote) => {
    setLocalSelected(quote.courier);
    onSelectCourier?.(quote, destination.trim() || 'Surabaya, Jawa Timur');
  };

  return (
    <div
      className={`rounded-3xl bg-white border border-slate-200/85 shadow-2xs w-full max-w-full overflow-hidden ${
        compact ? 'p-4 space-y-3.5' : 'p-4 sm:p-6 space-y-4'
      }`}
    >
      {/* Header & Origin Badge */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm sm:text-base font-extrabold text-[#13221B] flex items-center gap-2 min-w-0">
            <span className="w-8 h-8 rounded-xl bg-[#E8F5EE] text-[#113628] flex items-center justify-center shrink-0">
              <Truck className="w-4 h-4 text-[#2E8B57]" />
            </span>
            <span className="truncate">{title}</span>
          </h3>

          {activeQuoteObj && (
            <span className="text-[11px] font-extrabold text-[#2E8B57] bg-[#E8F5EE] px-2.5 py-1 rounded-full tabular-nums shrink-0">
              {activeQuoteObj.courier} · {formatRupiah(activeQuoteObj.cost)}
            </span>
          )}
        </div>

        {/* Fixed Origin Banner: Kecamatan Pamekasan, Kabupaten Pamekasan, Jawa Timur, 69315 */}
        <div className="p-3 rounded-2xl bg-[#F9FCFA] border border-[#2E8B57]/20 flex items-start gap-2 text-xs">
          <MapPin className="w-4 h-4 text-[#2E8B57] shrink-0 mt-0.5" />
          <div className="min-w-0">
            <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#2E8B57]">
              Dikirim Dari
            </span>
            <p className="font-bold text-[#13221B] leading-snug break-words">
              {SHIPPING_ORIGIN}
            </p>
          </div>
        </div>
      </div>

      {/* Destination & Weight Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
        <div className="sm:col-span-6 space-y-1">
          <label
            htmlFor="shipping-calc-dest-select"
            className="block text-[11px] font-bold text-[#13221B]"
          >
            Pilih Kota / Wilayah Tujuan
          </label>
          <select
            id="shipping-calc-dest-select"
            value={
              SHIPPING_DESTINATIONS.some((d) => d.city === destination)
                ? destination
                : ''
            }
            onChange={(e) => {
              if (e.target.value) setDestination(e.target.value);
            }}
            className="w-full min-h-[42px] px-3 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs font-semibold text-[#13221B] focus:outline-none focus:border-[#113628]"
          >
            <option value="">-- Pilih Wilayah Populer --</option>
            {SHIPPING_DESTINATIONS.map((dest) => (
              <option key={dest.city} value={dest.city}>
                {dest.label} ({dest.region})
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-6 space-y-1">
          <label
            htmlFor="shipping-calc-dest-input"
            className="block text-[11px] font-bold text-[#13221B]"
          >
            Atau Ketik Kota / Kabupaten Tujuan
          </label>
          <input
            id="shipping-calc-dest-input"
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Misal: Surabaya, Jakarta, Bandung, Makassar..."
            className="w-full min-h-[42px] px-3 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs font-semibold text-[#13221B] focus:outline-none focus:border-[#113628]"
          />
        </div>
      </div>

      {/* Weight Selector Row (Zero Overflow on Mobile) */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-bold text-[#13221B] flex items-center gap-1.5">
            <Package className="w-3.5 h-3.5 text-[#2E8B57]" />
            <span>Estimasi Berat Paket</span>
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setWeightKg((w) => Math.max(1, w - 1))}
              aria-label="Kurangi berat paket"
              className="w-8 h-8 rounded-full bg-[#E8F5EE] text-[#113628] flex items-center justify-center hover:bg-[#d7ede1] cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="min-w-[54px] text-center text-xs font-extrabold text-[#113628] tabular-nums">
              {weightKg} kg
            </span>
            <button
              type="button"
              onClick={() => setWeightKg((w) => Math.min(100, w + 1))}
              aria-label="Tambah berat paket"
              className="w-8 h-8 rounded-full bg-[#113628] text-white flex items-center justify-center hover:bg-[#194c38] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {WEIGHT_PRESETS.map((preset) => (
            <button
              key={preset.kg}
              type="button"
              onClick={() => setWeightKg(preset.kg)}
              className={`min-h-[34px] px-3 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                weightKg === preset.kg
                  ? 'bg-[#113628] text-white'
                  : 'bg-[#F9FCFA] text-[#64748B] border border-slate-200 hover:bg-[#E8F5EE] hover:text-[#113628]'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filter Strip */}
      <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-100">
        {CATEGORY_FILTERS.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setCategoryFilter(cat.id)}
            className={`min-h-[34px] px-3 rounded-full text-[11px] font-extrabold transition-colors cursor-pointer ${
              categoryFilter === cat.id
                ? 'bg-[#2E8B57] text-white'
                : 'bg-[#E8F5EE] text-[#113628] hover:bg-[#d7ede1]'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Selectable Courier Options Grid */}
      <div
        className={`grid gap-2.5 ${
          compact ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
        }`}
      >
        {visibleQuotes.map((quote) => {
          const isSelected = activeCourier === quote.courier;
          return (
            <button
              key={quote.courier}
              type="button"
              onClick={() => handleChooseQuote(quote)}
              aria-pressed={isSelected}
              className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-2 min-w-0 ${
                isSelected
                  ? 'bg-[#E8F5EE] border-[#113628] shadow-xs ring-1 ring-[#113628]/20'
                  : 'bg-[#F9FCFA] border-slate-200/80 hover:border-[#2E8B57]/45 hover:bg-white'
              }`}
            >
              <div className="flex items-start justify-between gap-2 min-w-0">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-xs font-extrabold text-[#13221B] leading-tight">
                      {quote.courier}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold ${
                        quote.category === 'Kargo'
                          ? 'bg-amber-100 text-amber-900'
                          : quote.category === 'Ekspres'
                            ? 'bg-emerald-100 text-emerald-900'
                            : 'bg-white text-[#64748B] border border-slate-200'
                      }`}
                    >
                      {quote.category}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#64748B] mt-0.5 leading-snug">
                    {quote.serviceName}
                    {quote.minWeightKg > 1
                      ? ` · Hitung ${quote.billableWeightKg} kg`
                      : ` · ${quote.billableWeightKg} kg`}
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <p className="text-xs sm:text-sm font-extrabold text-[#113628] tabular-nums whitespace-nowrap">
                    {formatRupiah(quote.cost)}
                  </p>
                  <p className="text-[10px] font-semibold text-[#2E8B57] flex items-center justify-end gap-0.5 mt-0.5 whitespace-nowrap">
                    <Clock className="w-3 h-3" />
                    <span>{quote.etd}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-slate-200/60 text-[10px]">
                <span className="text-[#64748B] line-clamp-1">{quote.note}</span>
                {isSelected ? (
                  <span className="inline-flex items-center gap-1 font-extrabold text-[#113628] shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2E8B57]" />
                    <span>Dipilih</span>
                  </span>
                ) : (
                  <span className="font-bold text-[#2E8B57] shrink-0">
                    Pilih
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
