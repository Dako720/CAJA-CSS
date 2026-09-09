import dayjs from "dayjs";

import { formatUtcDateTime, formatUserDateTime } from "@/utils/timezone";
import type { Service } from "@/types/booking";

interface BookingSummaryProps {
  service: Service;
  selectedStart: string;
  selectedEnd: string;
  timezone: string;
}

function formatPrice(value: number) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatUsd(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function BookingSummary({
  service,
  selectedStart,
  timezone,
}: BookingSummaryProps) {
  const subtotalCop = service.priceCop;
  const subtotalUsd = service.priceUsd;
  const ivaCop = subtotalCop * 0.19;
  const totalCop = subtotalCop + ivaCop;

  return (
    <div className="rounded-2xl border border-[#e9dfd8] bg-[#faf7f2] p-6">
      <h2 className="text-2xl font-bold text-[#17252a]">Resumen de la cita</h2>

      <div className="mt-5 space-y-4 text-sm text-[#17252a]/75">
        <div className="flex justify-between gap-3">
          <span>Servicio</span>
          <strong className="text-right text-[#17252a]">{service.name}</strong>
        </div>
        <div className="flex justify-between gap-3">
          <span>Fecha</span>
          <strong className="text-[#17252a]">{dayjs(selectedStart).format("DD MMM YYYY")}</strong>
        </div>
        <div className="flex justify-between gap-3">
          <span>Hora local</span>
          <strong className="text-[#17252a]">{formatUserDateTime(selectedStart)}</strong>
        </div>
        <div className="flex justify-between gap-3">
          <span>Hora UTC</span>
          <strong className="text-[#17252a]">{formatUtcDateTime(selectedStart)}</strong>
        </div>
        <div className="flex justify-between gap-3">
          <span>Duración</span>
          <strong className="text-[#17252a]">{service.durationMinutes} min</strong>
        </div>
        <div className="flex justify-between gap-3">
          <span>Precio COP</span>
          <strong className="text-[#17252a]">{formatPrice(subtotalCop)}</strong>
        </div>
        <div className="flex justify-between gap-3">
          <span>Precio USD</span>
          <strong className="text-[#17252a]">{formatUsd(subtotalUsd)}</strong>
        </div>
        <div className="flex justify-between gap-3">
          <span>IVA (19%)</span>
          <strong className="text-[#17252a]">{formatPrice(ivaCop)}</strong>
        </div>
        <div className="border-t border-[#e7ddd7] pt-3 text-base font-bold text-[#17252a]">
          <div className="flex justify-between gap-3">
            <span>TOTAL</span>
            <span>{formatPrice(totalCop)}</span>
          </div>
        </div>
      </div>

      <p className="mt-5 text-xs text-[#17252a]/60">Zona horaria actual: {timezone}</p>
    </div>
  );
}
