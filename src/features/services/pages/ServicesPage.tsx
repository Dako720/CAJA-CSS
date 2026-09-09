import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, RefreshCcw, Sparkles } from "lucide-react";

import { fetchServices } from "@/api/services";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import type { Service } from "@/types/booking";

const modalityOptions = [
  { value: "all", label: "Todas" },
  { value: "online", label: "Online" },
  { value: "presencial", label: "Presencial" },
  { value: "hibrido", label: "Híbrido" },
] as const;

const typeOptions = [
  { value: "all", label: "Todos" },
  { value: "individual", label: "Individual" },
  { value: "grupal", label: "Grupal" },
  { value: "taller", label: "Taller" },
] as const;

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

export function ServicesPage() {
  const [selectedModality, setSelectedModality] = useState<(typeof modalityOptions)[number]["value"]>("all");
  const [selectedType, setSelectedType] = useState<(typeof typeOptions)[number]["value"]>("all");

  const { data = [], isLoading, isError, refetch } = useQuery({
    queryKey: ["services"],
    queryFn: fetchServices,
  });

  const filteredServices = useMemo(() => {
    return data.filter((service: Service) => {
      const matchesModality = selectedModality === "all" || service.modality === selectedModality;
      const matchesType = selectedType === "all" || service.type === selectedType;
      return matchesModality && matchesType;
    });
  }, [data, selectedModality, selectedType]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d46a3a]">Servicios</p>
          <h1 className="mt-3 text-4xl font-bold text-[#17252a]">Explora tu camino de transformación</h1>
        </div>

        <Badge variant="secondary" className="w-fit">
          {filteredServices.length} opciones disponibles
        </Badge>
      </div>

      <div className="mb-8 grid gap-4 rounded-2xl border border-[#e2ded8] bg-white p-4 shadow-sm md:grid-cols-2 lg:grid-cols-4">
        <label className="space-y-2 text-sm font-medium text-[#17252a]">
          <span>Modalidad</span>
          <select
            aria-label="Filtrar por modalidad"
            value={selectedModality}
            onChange={(event) => setSelectedModality(event.target.value as (typeof modalityOptions)[number]["value"])}
            className="w-full rounded-md border border-[#d8d1c9] bg-[#f7f3ee] px-3 py-2 text-sm outline-none focus:border-[#d46a3a]"
          >
            {modalityOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2 text-sm font-medium text-[#17252a]">
          <span>Tipo</span>
          <select
            aria-label="Filtrar por tipo"
            value={selectedType}
            onChange={(event) => setSelectedType(event.target.value as (typeof typeOptions)[number]["value"])}
            className="w-full rounded-md border border-[#d8d1c9] bg-[#f7f3ee] px-3 py-2 text-sm outline-none focus:border-[#d46a3a]"
          >
            {typeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <div className="flex items-end">
          <Button
            variant="outline"
            onClick={() => {
              setSelectedModality("all");
              setSelectedType("all");
            }}
            className="w-full"
          >
            Limpiar filtros
          </Button>
        </div>
      </div>

      {isLoading && (
        <div className="flex min-h-[240px] items-center justify-center rounded-2xl border border-dashed border-[#d8d1c9] bg-white">
          <div className="flex items-center gap-3 text-sm font-medium text-[#17252a]">
            <Spinner size="md" />
            Cargando servicios...
          </div>
        </div>
      )}

      {isError && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
          <p className="font-semibold">No pudimos cargar los servicios.</p>
          <p className="mt-2">Intenta nuevamente en unos segundos.</p>
          <Button variant="outline" className="mt-4" onClick={() => refetch()}>
            <RefreshCcw className="mr-2 h-4 w-4" />
            Reintentar
          </Button>
        </div>
      )}

      {!isLoading && !isError && filteredServices.length === 0 && (
        <div className="rounded-2xl border border-dashed border-[#d8d1c9] bg-white p-10 text-center">
          <Sparkles className="mx-auto h-8 w-8 text-[#d46a3a]" />
          <h2 className="mt-4 text-2xl font-bold text-[#17252a]">No encontramos servicios disponibles</h2>
          <p className="mt-2 text-sm text-[#17252a]/70">Prueba cambiar los filtros o vuelve más tarde.</p>
        </div>
      )}

      {!isLoading && !isError && filteredServices.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredServices.map((service) => (
            <Card key={service.id} className="overflow-hidden border-[#eae3dc] bg-white shadow-sm">
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <Badge variant="outline" className="capitalize">
                    {service.modality}
                  </Badge>
                  <Badge variant="secondary" className="capitalize">
                    {service.type}
                  </Badge>
                </div>
                <CardTitle className="text-2xl text-[#17252a]">{service.name}</CardTitle>
                <CardDescription className="min-h-[72px] text-sm leading-6 text-[#17252a]/70">
                  {service.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="grid gap-3 text-sm text-[#17252a]/80">
                  <div className="flex items-center justify-between">
                    <span>Precio COP</span>
                    <strong>{formatPrice(service.priceCop)}</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Precio USD</span>
                    <strong>{formatUsd(service.priceUsd)}</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Duración</span>
                    <strong>{service.durationMinutes} min</strong>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button asChild variant="outline" className="flex-1">
                    <Link to={`/servicios/${service.id}`}>
                      Ver detalle
                    </Link>
                  </Button>
                  <Button asChild className="flex-1">
                    <Link to={`/agendar/${service.id}`}>
                      Agendar
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <div className="mt-12 rounded-3xl bg-[#17252a] p-6 text-white md:p-10">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f5b544]">Tu próxima sesión</p>
            <h2 className="mt-3 text-3xl font-bold">Agenda una cita sin complicaciones</h2>
          </div>

          <Button asChild variant="secondary" size="lg">
            <Link to="/#contacto" className="flex items-center gap-2">
              Contactar
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
