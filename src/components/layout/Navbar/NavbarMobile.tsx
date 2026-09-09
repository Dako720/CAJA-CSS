import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/Logo";
import { NAVIGATION } from "@/constants/navigation";

export function NavbarMobile() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="lg:hidden">
            <div className="flex h-16 items-center justify-between">
                <Logo showSubtitle={false} />

                <Button
                    variant="ghost"
                    size="icon"
                    aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
                    onClick={() => setIsOpen((current) => !current)}
                >
                    {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </Button>
            </div>

            {isOpen && (
                <div className="space-y-3 border-t border-border py-4">
                    {NAVIGATION.map((item) => (
                        <Link
                            key={item.label}
                            to={item.href}
                            onClick={() => setIsOpen(false)}
                            className="block rounded-md px-2 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
                        >
                            {item.label}
                        </Link>
                    ))}

                    <div className="flex gap-3 pt-2">
                        <Button asChild variant="outline" className="flex-1">
                            <Link to="/login" onClick={() => setIsOpen(false)}>Ingresar</Link>
                        </Button>
                        <Button asChild className="flex-1">
                            <Link to="/#contacto" onClick={() => setIsOpen(false)}>Agendar</Link>
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}