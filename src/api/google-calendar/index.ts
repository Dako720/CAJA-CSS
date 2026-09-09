import { env } from "@/config/env";
import type { GoogleCalendarStatus } from "@/types/booking";

const mockGoogleStatus: GoogleCalendarStatus = {
  connected: false,
  provider: "google",
  message: "Sin autorización activa.",
};

export async function getGoogleCalendarStatus(): Promise<GoogleCalendarStatus> {
  if (!env.apiUrl) {
    return mockGoogleStatus;
  }

  return {
    connected: false,
    provider: "google",
    message: "Estado pendiente del backend.",
  };
}

export function startGoogleCalendarAuth(): string {
  const apiUrl = env.apiUrl ?? "http://localhost:3000/api";
  return `${apiUrl.replace(/\/api$/, "")}/admin/integrations/google-calendar/oauth`;
}
