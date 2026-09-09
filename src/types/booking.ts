export type ServiceModality = "online" | "presencial" | "hibrido";
export type ServiceType = "individual" | "grupal" | "taller";
export type ServiceStatus = "active" | "inactive";

export interface Service {
  id: string;
  name: string;
  description: string;
  priceCop: number;
  priceUsd: number;
  durationMinutes: number;
  modality: ServiceModality;
  type: ServiceType;
  status: ServiceStatus;
  imageUrl?: string;
}

export interface AvailabilitySlot {
  id: string;
  serviceId: string;
  start: string;
  end: string;
  isAvailable: boolean;
  reason?: string;
  timezone?: string;
}

export interface BookingSummaryData {
  serviceId: string;
  serviceName: string;
  start: string;
  end: string;
  durationMinutes: number;
  priceCop: number;
  priceUsd: number;
  timezone: string;
}

export interface GoogleCalendarStatus {
  connected: boolean;
  provider: string;
  message?: string;
  lastSync?: string;
}
