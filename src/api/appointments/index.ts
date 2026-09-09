import axios from "axios";

import { API_ENDPOINTS, apiClient } from "@/api";
import { env } from "@/config/env";

export async function reserveAppointment(payload: {
  serviceId: string;
  start: string;
  end: string;
  timezone: string;
}) {
  if (!env.apiUrl) {
    return {
      ok: true,
      message: "Cita reservada de forma local. La confirmación final ocurre en la próxima fase.",
      data: payload,
    };
  }

  try {
    const { data } = await apiClient.post(API_ENDPOINTS.appointments.create, payload);
    return data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 409) {
      return {
        ok: false,
        message: "Este horario acaba de ser ocupado. Actualizamos la disponibilidad para ti.",
      };
    }

    throw error;
  }
}
