import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/Logo";
import { CTA } from "@/constants/cta";

import { Navigation } from "./Navigation";

export function NavbarDesktop() {
    return (
        <div className="hidden h-20 items-center justify-between lg:flex">
            <Logo />

            <Navigation />

            <div className="flex items-center gap-3">
                <Button asChild variant="outline" size="lg">
                    <Link to="/login">Ingresar</Link>
                </Button>
                <Button asChild size="lg">
                    <Link to="/#contacto">{CTA.bookAppointment}</Link>
                </Button>
            </div>
        </div>
    );
}