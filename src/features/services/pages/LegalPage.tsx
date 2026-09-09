import { Link } from "react-router-dom";

type LegalPageProps = { title: string };

export function LegalPage({ title }: LegalPageProps) {
    return (
        <main className="mx-auto min-h-[70vh] max-w-4xl px-6 py-20 lg:px-10">
            <Link to="/" className="text-sm font-semibold text-[#d46a3a] hover:underline">
                ← Volver al inicio
            </Link>

            <p className="mt-12 text-xs font-bold uppercase tracking-[0.2em] text-[#d46a3a]">
                Información legal
            </p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
                {title}
            </h1>

            <div className="mt-10 space-y-8 text-sm leading-8 text-[#17252a]/70">
                <p>
                    Este documento informa a los usuarios de la plataforma web de José Fernando Elorza sobre el uso, tratamiento de datos y condiciones generales aplicables a la navegación y contratación de servicios.
                </p>

                <section>
                    <h2 className="mb-3 text-2xl font-bold text-[#17252a]">1. Alcance</h2>
                    <p>
                        El sitio se ofrece como canal de información, contacto, agendamiento y acceso a servicios relacionados con acompañamiento personal y procesos de transformación. Las políticas pueden actualizarse con fines de mejora, seguridad o cumplimiento normativo.
                    </p>
                </section>

                <section>
                    <h2 className="mb-3 text-2xl font-bold text-[#17252a]">2. Tratamiento de datos</h2>
                    <p>
                        El titular del sitio procesa la información proporcionada por los usuarios con fines de atención, agendamiento, confirmación de citas, comunicaciones relevantes y cumplimiento de obligaciones legales. Los datos se manejarán con confidencialidad y solo se compartirán con terceros autorizados cuando sea estrictamente necesario.
                    </p>
                </section>

                <section>
                    <h2 className="mb-3 text-2xl font-bold text-[#17252a]">3. Consentimiento y aceptación</h2>
                    <p>
                        Al registrarse, iniciar sesión o completar un formulario, el usuario acepta los términos y condiciones aquí publicados, así como la política de privacidad asociada. El uso del sitio implica el consentimiento a la navegación y al tratamiento alojado dentro de la plataforma.
                    </p>
                </section>

                <section>
                    <h2 className="mb-3 text-2xl font-bold text-[#17252a]">4. Contacto</h2>
                    <p>
                        Para dudas, solicitudes de información o ejercicio de derechos, escribe a hola@joseelorza.com o contáctanos por WhatsApp en la información disponible en la web.
                    </p>
                </section>
            </div>
        </main>
    );
}