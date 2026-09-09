import { Link, Navigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Clock3, Sparkles, Wallet } from "lucide-react";

import { fetchServiceById } from "@/api/services";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { useAuthStore } from "@/store/slices/auth.store";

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

export function ServiceDetailPage() {
  const { serviceId } = useParams();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const { data: service, isLoading, isError } = useQuery({
    queryKey: ["service", serviceId],
    queryFn: () => fetchServiceById(serviceId ?? ""),
    enabled: Boolean(serviceId),
  });

  if (!serviceId) {
    return <Navigate to="/servicios" replace />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: `/servicios/${serviceId}` }} />;
  }

  if (isLoading) {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-5xl items-center justify-center px-6 py-20">
        <div className="flex items-center gap-3 text-sm font-medium text-[#17252a]">
          <Spinner size="lg" />
          Cargando servicio...
        </div>
      </main>
    );
  }

  if (isError || !service) {
    return (
      <main className="mx-auto max-w-5xl px-6 py-20">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
          <p className="font-semibold">No encontramos este servicio.</p>
          <p className="mt-2">Puedes volver al catálogo y elegir una opción disponible.</p>
          <Button asChild className="mt-4">
            <Link to="/servicios">Volver al catálogo</Link>
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Link to="/servicios" className="text-sm font-semibold text-[#d46a3a] hover:underline">
        ← Volver a servicios
      </Link>

      <Card className="mt-8 overflow-hidden border-[#e5dfd6] bg-white">
        <div className="grid gap-0 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <CardHeader className="space-y-4 pb-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#f8efe7] px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-[#d46a3a]">
                  {service.modality}
                </span>
                <span className="rounded-full bg-[#edf2f4] px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-[#17252a]">
                  {service.type}
                </span>
              </div>

              <CardTitle className="text-4xl text-[#17252a]">{service.name}</CardTitle>
            </CardHeader>

            <CardContent className="space-y-6 pb-8">
              <p className="text-base leading-8 text-[#17252a]/75">{service.description}</p>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-xl bg-[#f9f4ef] p-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-[#17252a]/70">
                    <Clock3 className="h-4 w-4 text-[#d46a3a]" />
                    Duración
                  </div>
                  <p className="mt-2 text-xl font-bold text-[#17252a]">{service.durationMinutes} min</p>
                </div>

                <div className="rounded-xl bg-[#f9f4ef] p-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-[#17252a]/70">
                    <Wallet className="h-4 w-4 text-[#d46a3a]" />
                    COP
                  </div>
                  <p className="mt-2 text-xl font-bold text-[#17252a]">{formatPrice(service.priceCop)}</p>
                </div>

                <div className="rounded-xl bg-[#f9f4ef] p-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-[#17252a]/70">
                    <Sparkles className="h-4 w-4 text-[#d46a3a]" />
                    USD
                  </div>
                  <p className="mt-2 text-xl font-bold text-[#17252a]">{formatUsd(service.priceUsd)}</p>
                </div>
              </div>
            </CardContent>
          </div>

          <div className="border-t border-[#eee5dd] bg-[#faf7f2] p-6 lg:border-l lg:border-t-0">
            <h2 className="text-xl font-bold text-[#17252a]">Resumen</h2>
            <div className="mt-6 space-y-4 text-sm text-[#17252a]/75">
              <div className="flex justify-between gap-3">
                <span>Servicio</span>
                <strong className="text-right text-[#17252a]">{service.name}</strong>
              </div>
              <div className="flex justify-between gap-3">
                <span>Modalidad</span>
                <strong className="text-[#17252a] capitalize">{service.modality}</strong>
              </div>
              <div className="flex justify-between gap-3">
                <span>Tipo</span>
                <strong className="text-[#17252a] capitalize">{service.type}</strong>
              </div>
              <div className="flex justify-between gap-3">
                <span>Precio</span>
                <strong className="text-[#17252a]">{formatPrice(service.priceCop)}</strong>
              </div>
            </div>

            <Button asChild className="mt-8 w-full">
              <Link to={`/agendar/${service.id}`}>
                Agendar cita
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </Card>
    </main>
  );
}
