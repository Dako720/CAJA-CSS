import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";

import { useAuthStore } from "@/store/slices/auth.store";

type ProtectedRouteProps = {
    children: ReactNode;
    redirectTo?: string;
};

export function ProtectedRoute({
    children,
    redirectTo = "/login",
}: ProtectedRouteProps) {
    const location = useLocation();
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

    if (!isAuthenticated) {
        return <Navigate to={redirectTo} replace state={{ from: location.pathname }} />;
    }

    return <>{children}</>;
}
