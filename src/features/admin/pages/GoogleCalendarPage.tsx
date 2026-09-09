import { useMemo } from "react";
import { useLocation } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import { getGoogleCalendarStatus, startGoogleCalendarAuth } from "@/api/google-calendar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";

export function GoogleCalendarPage() {
  const location = useLocation();
  const queryParams = useMemo(() => new URLSearchParams(location.search), [location.search]);
  const status = queryParams.get("status");
  const error = queryParams.get("error");

  const { data, isLoading } = useQuery({
    queryKey: ["google-calendar-status"],
    queryFn: getGoogleCalendarStatus,
  });

  const handleConnect = () => {
    const url = startGoogleCalendarAuth();
    window.location.href = url;
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Card className="border-[#eae2da] bg-white shadow-sm">
        <CardHeader>
          <CardTitle className="text-3xl text-[#17252a]">Google Calendar</CardTitle>
        </CardHeader>

        <CardContent className="space-y-5">
          {status === "success" && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
              Google Calendar conectado correctamente.
            </div>
          )}

          {status === "cancelled" && (
            <div className="rounded-xl border border-yellow-200 bg-yellow-50 p-4 text-sm text-yellow-700">
              La autorización fue cancelada. Puedes intentarlo de nuevo cuando quieras.
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              No fue posible conectar Google Calendar: {error}
            </div>
          )}

          <div className="flex flex-col gap-3 rounded-xl bg-[#faf7f2] p-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold text-[#17252a]">Estado</p>
              <p className="mt-1 text-sm text-[#17252a]/70">
                {isLoading ? "Verificando conexión..." : data?.connected ? "Conectado" : "No conectado"}
              </p>
            </div>

            {isLoading ? (
              <Spinner size="sm" />
            ) : (
              <Button onClick={handleConnect} variant={data?.connected ? "outline" : "default"}>
                {data?.connected ? "Volver a conectar" : "Conectar con Google Calendar"}
              </Button>
            )}
          </div>

          <p className="text-sm leading-7 text-[#17252a]/70">
            La autorización se gestiona desde el backend para proteger credenciales y tokens sensibles. Esta pantalla valida la conexión y muestra el estado del sistema sin exponer secretos.
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
