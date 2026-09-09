import type { RouteObject } from "react-router-dom";
import { Link } from "react-router-dom";

import { ProtectedRoute } from "@/components/ProtectedRoute";
import { GoogleCalendarPage } from "@/features/admin/pages/GoogleCalendarPage";
import { AuthPage } from "@/features/auth/pages/AuthPage";
import { BookingPage } from "@/features/booking/pages/BookingPage";
import { ServiceDetailPage } from "@/features/services/pages/ServiceDetailPage";
import { ServicesPage } from "@/features/services/pages/ServicesPage";
import { HomePage } from "@/features/services/pages/HomePage";
import { LegalPage } from "@/features/services/pages/LegalPage";
import { PublicLayout } from "@/layouts/PublicLayout";

const NotFoundPage = () => (
    <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-6 py-20 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d46a3a]">404</p>
        <h1 className="mt-4 text-4xl font-bold text-[#17252a] md:text-5xl">Página no encontrada</h1>
        <p className="mt-4 max-w-md text-sm leading-7 text-[#17252a]/65">
            La página que buscas no existe o ya no está disponible.
        </p>
        <Link to="/" className="mt-8 inline-flex items-center rounded-full bg-[#17252a] px-5 py-3 text-sm font-semibold text-white hover:bg-[#253c46]">
            Volver al inicio
        </Link>
    </main>
);

export const routes: RouteObject[] = [
    {
        element: <PublicLayout />,
        children: [
            {
                path: "/",
                element: <HomePage />,
            },
            {
                path: "/servicios",
                element: <ServicesPage />,
            },
            {
                path: "/servicios/:serviceId",
                element: <ServiceDetailPage />,
            },
            {
                path: "/agendar/:serviceId",
                element: (
                    <ProtectedRoute>
                        <BookingPage />
                    </ProtectedRoute>
                ),
            },
            {
                path: "/terminos",
                element: <LegalPage title="Términos de uso" />,
            },
            {
                path: "/privacidad",
                element: <LegalPage title="Política de privacidad" />,
            },
            {
                path: "/login",
                element: <AuthPage />,
            },
            {
                path: "/registro",
                element: <AuthPage />,
            },
            {
                path: "/recuperar",
                element: <AuthPage />,
            },
            {
                path: "/mi-cuenta",
                element: (
                    <ProtectedRoute>
                        <div className="mx-auto max-w-4xl px-6 py-20">
                            <h1 className="text-4xl font-bold text-[#17252a]">Mi cuenta</h1>
                            <p className="mt-4 text-sm leading-7 text-[#17252a]/65">
                                Aquí aparecerán tus sesiones, pagos y perfil cuando se integre la siguiente fase.
                            </p>
                        </div>
                    </ProtectedRoute>
                ),
            },
            {
                path: "/admin/google-calendar",
                element: (
                    <ProtectedRoute>
                        <GoogleCalendarPage />
                    </ProtectedRoute>
                ),
            },
            {
                path: "/admin/integrations/google-calendar/callback",
                element: (
                    <ProtectedRoute>
                        <GoogleCalendarPage />
                    </ProtectedRoute>
                ),
            },
            {
                path: "*",
                element: <NotFoundPage />,
            },
        ],
    },
];