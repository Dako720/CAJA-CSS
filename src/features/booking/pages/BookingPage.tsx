import { useMemo, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import { format, parse, startOfWeek, getDay } from "date-fns";
import { es } from "date-fns/locale";
import "react-big-calendar/lib/css/react-big-calendar.css";

import { fetchAvailability, fetchServiceById } from "@/api/services";
import { reserveAppointment } from "@/api/appointments";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { BookingSummary } from "@/features/booking/components/BookingSummary";
import { useAuthStore } from "@/store/slices/auth.store";
import { getUserTimezone, toUserTime } from "@/utils/timezone";
import type { AvailabilitySlot } from "@/types/booking";

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: () => startOfWeek(new Date(), { weekStartsOn: 1 }),
  getDay,
  locales: { es },
});

export function BookingPage() {
  const { serviceId } = useParams();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const timezone = getUserTimezone();

  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());
  const [selectedSlot, setSelectedSlot] = useState<AvailabilitySlot | null>(null);
  const [message, setMessage] = useState("");
  const [bookingState, setBookingState] = useState<"idle" | "success" | "error">("idle");

  const { data: service } = useQuery({
    queryKey: ["service-booking", serviceId],
    queryFn: () => fetchServiceById(serviceId ?? ""),
    enabled: Boolean(serviceId),
  });

  const selectedDateKey = selectedDate ? selectedDate.toISOString().slice(0, 10) : "";

  const { data: availability = [], isLoading, isError, refetch } = useQuery({
    queryKey: ["availability", serviceId, selectedDateKey, timezone],
    queryFn: () => fetchAvailability(serviceId ?? "", selectedDateKey, timezone),
    enabled: Boolean(serviceId) && Boolean(selectedDateKey),
  });

  const calendarEvents = useMemo(
    () =>
      availability.map((slot) => ({
        id: slot.id,
        title: slot.isAvailable ? "Disponible" : "Ocupado",
        start: new Date(slot.start),
        end: new Date(slot.end),
        allDay: false,
        resource: slot,
      })),
    [availability]
  );

  if (!serviceId) {
    return <Navigate to="/servicios" replace />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: `/agendar/${serviceId}` }} />;
  }

  if (!service) {
    return (
      <main className="mx-auto max-w-5xl px-6 py-20">
        <div className="flex items-center gap-3 text-sm font-medium text-[#17252a]">
          <Spinner size="lg" />
          Cargando servicio...
        </div>
      </main>
    );
  }

  const handleSelectSlot = (event: { resource?: AvailabilitySlot }) => {
    const slot = event.resource;

    if (!slot || !slot.isAvailable) {
      setMessage("Este horario ya no está disponible. Actualizamos la disponibilidad para ti.");
      setSelectedSlot(null);
      void refetch();
      return;
    }

    setSelectedSlot(slot);
    setMessage("");
  };

  const handleReserve = async () => {
    if (!selectedSlot) {
      setMessage("Primero selecciona un horario disponible.");
      setBookingState("error");
      return;
    }

    try {
      const result = await reserveAppointment({
        serviceId,
        start: selectedSlot.start,
        end: selectedSlot.end,
        timezone,
      });

      if (result?.ok === false) {
        setBookingState("error");
        setMessage(result.message || "Este horario acaba de ser ocupado. Intenta otro.");
        void refetch();
        setSelectedSlot(null);
        return;
      }

      setBookingState("success");
      setMessage("Cita reservada correctamente. El resumen queda listo para continuar con el pago en la siguiente fase.");
    } catch {
      setBookingState("error");
      setMessage("No pudimos reservar la cita. Revisa tu conexión e inténtalo otra vez.");
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d46a3a]">Agendar cita</p>
        <h1 className="mt-3 text-4xl font-bold text-[#17252a]">Selecciona una fecha y hora</h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="rounded-2xl border border-[#eae0d8] bg-white p-3 shadow-sm sm:p-4">
          <Calendar
            localizer={localizer}
            culture="es"
            events={calendarEvents}
            startAccessor="start"
            endAccessor="end"
            selectable
            onSelectEvent={handleSelectSlot}
            onSelectSlot={(slot) => {
              const nextDate = slot.start;
              setSelectedDate(nextDate);
              setSelectedSlot(null);
            }}
            date={selectedDate ?? new Date()}
            onNavigate={(nextDate) => setSelectedDate(nextDate)}
            views={['month']}
            defaultView="month"
            toolbar
            style={{ height: 520 }}
            eventPropGetter={(event) => ({
              style: {
                backgroundColor: event.resource?.isAvailable ? '#1f6a5d' : '#b14d4d',
                borderRadius: '8px',
                color: '#fff',
                border: 'none',
                padding: '2px 6px',
              },
            })}
            messages={{
              next: 'Siguiente',
              previous: 'Anterior',
              today: 'Hoy',
              month: 'Mes',
            }}
          />

          {isLoading && (
            <div className="mt-4 flex items-center gap-3 text-sm text-[#17252a]">
              <Spinner size="sm" />
              Revisando disponibilidad...
            </div>
          )}

          {isError && (
            <p className="mt-4 text-sm text-red-600">No pudimos cargar la disponibilidad en este momento.</p>
          )}

          {selectedDate && availability.length > 0 && (
            <div className="mt-6">
              <h2 className="mb-3 text-lg font-bold text-[#17252a]">
                Horarios para {toUserTime(selectedDate).format("dddd, DD MMM YYYY")}
              </h2>

              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {availability.map((slot) => (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => handleSelectSlot({ resource: slot })}
                    className={`rounded-xl border px-3 py-3 text-left transition ${
                      selectedSlot?.id === slot.id
                        ? "border-[#d46a3a] bg-[#fff4ec]"
                        : slot.isAvailable
                          ? "border-[#dfeae4] bg-white hover:border-[#1f6a5d]"
                          : "cursor-not-allowed border-[#efe2e2] bg-[#f9f5f5] text-[#8e7b7b]"
                    }`}
                    disabled={!slot.isAvailable}
                    aria-label={`Seleccionar horario ${new Date(slot.start).toLocaleString()}`}
                  >
                    <div className="text-xs font-semibold uppercase tracking-[0.15em] text-[#d46a3a]">
                      {slot.isAvailable ? "Disponible" : "Ocupado"}
                    </div>
                    <div className="mt-2 text-sm font-medium text-[#17252a]">
                      {toUserTime(slot.start).format("HH:mm")} - {toUserTime(slot.end).format("HH:mm")}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-5">
          {selectedSlot && service && (
            <BookingSummary
              service={service}
              selectedStart={selectedSlot.start}
              selectedEnd={selectedSlot.end}
              timezone={timezone}
            />
          )}

          <div className="rounded-2xl border border-[#efe4db] bg-white p-5">
            {message && (
              <p className={`text-sm ${bookingState === "error" ? "text-red-600" : "text-emerald-700"}`}>
                {message}
              </p>
            )}

            <Button onClick={handleReserve} className="mt-4 w-full" disabled={!selectedSlot}>
              Confirmar cita
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
