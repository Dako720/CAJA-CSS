import axios from "axios";

import { API_ENDPOINTS, apiClient } from "@/api";
import { env } from "@/config/env";
import type { AvailabilitySlot, Service } from "@/types/booking";

const mockServices: Service[] = [
  {
    id: "svc-01",
    name: "Sesión individual de acompañamiento",
    description:
      "Proceso personalizado para identificar patrones, emociones y bloqueos desde la raíz, con acompañamiento consciente y estratégico.",
    priceCop: 180000,
    priceUsd: 45,
    durationMinutes: 60,
    modality: "online",
    type: "individual",
    status: "active",
  },
  {
    id: "svc-02",
    name: "Terapia sistémica intensiva",
    description:
      "Acompañamiento profundo en dos etapas para transformar creencias, estados emocionales y recuerdos que limitan tu bienestar.",
    priceCop: 320000,
    priceUsd: 78,
    durationMinutes: 90,
    modality: "hibrido",
    type: "individual",
    status: "active",
  },
  {
    id: "svc-03",
    name: "Taller de autoestima y confianza",
    description:
      "Espacio grupal pensado para fortalecer tu relación contigo mismo, tus decisiones y la forma en que te hablas a ti mismo.",
    priceCop: 140000,
    priceUsd: 35,
    durationMinutes: 120,
    modality: "presencial",
    type: "taller",
    status: "active",
  },
  {
    id: "svc-04",
    name: "Acompañamiento emocional en parejas",
    description:
      "Espacio para explorar dinámicas relacionales, comunicación y heridas de vínculo con una mirada integrativa y consciente.",
    priceCop: 260000,
    priceUsd: 65,
    durationMinutes: 75,
    modality: "online",
    type: "grupal",
    status: "active",
  },
];

function wait(ms = 300) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export async function fetchServices(): Promise<Service[]> {
  if (!env.apiUrl) {
    await wait();
    return mockServices;
  }

  try {
    const { data } = await apiClient.get(API_ENDPOINTS.services.list);
    return data?.data ?? data ?? [];
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.warn("Falling back to mock services:", error.message);
    }

    return mockServices;
  }
}

export async function fetchServiceById(serviceId: string): Promise<Service | null> {
  if (!env.apiUrl) {
    await wait();
    return mockServices.find((service) => service.id === serviceId) ?? null;
  }

  try {
    const { data } = await apiClient.get(API_ENDPOINTS.services.detail(serviceId));
    return data?.data ?? data ?? null;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.warn("Service fetch failed, falling back to mock:", error.message);
    }

    return mockServices.find((service) => service.id === serviceId) ?? null;
  }
}

export async function fetchAvailability(
  serviceId: string,
  date: string,
  timezone: string
): Promise<AvailabilitySlot[]> {
  if (!env.apiUrl) {
    await wait();

    const base = new Date(`${date}T09:00:00Z`);
    const slots: AvailabilitySlot[] = [];

    for (let step = 0; step < 8; step += 1) {
      const start = new Date(base.getTime() + step * 90 * 60 * 1000);
      const end = new Date(start.getTime() + 60 * 60 * 1000);
      const isAvailable = !(step === 2 || step === 5);

      slots.push({
        id: `${serviceId}-${step}`,
        serviceId,
        start: start.toISOString(),
        end: end.toISOString(),
        isAvailable,
        reason: isAvailable ? undefined : "Este horario acaba de ser ocupado.",
        timezone,
      });
    }

    return slots;
  }

  try {
    const { data } = await apiClient.get(API_ENDPOINTS.appointments.availability, {
      params: {
        serviceId,
        date,
        timezone,
      },
    });

    return data?.data ?? data ?? [];
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.warn("Availability fetch failed, returning empty slots:", error.message);
    }

    return [];
  }
}
