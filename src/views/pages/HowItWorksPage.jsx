import HowItWorks from "../components/HowItWorks";
import { Percent, Sparkles, TrendingUp } from "lucide-react";

const monetization = [
  {
    icon: Percent,
    title: "Comisión por transacción",
    description:
      "Campus Servicios cobra una pequeña comisión cuando un estudiante contrata un servicio a través de la plataforma.",
  },
  {
    icon: Sparkles,
    title: "Servicios destacados",
    description:
      "Los proveedores pueden pagar por aparecer primero en su categoría durante un tiempo limitado.",
  },
  {
    icon: TrendingUp,
    title: "Publicación premium",
    description:
      "Beneficios adicionales como más fotos, insignias de confianza y estadísticas del perfil.",
  },
];

export default function HowItWorksPage() {
  return (
    <div>
      <div className="container-app pt-14">
        <h1 className="text-3xl font-extrabold text-ink md:text-4xl">
          Cómo funciona Campus Servicios
        </h1>
        <p className="mt-3 max-w-xl text-graphite">
          Una plataforma pensada para que buscar y ofrecer servicios entre
          estudiantes sea simple, rápido y confiable.
        </p>
      </div>

      <HowItWorks />

      <section className="py-20">
        <div className="container-app">
          <div className="mb-10 max-w-lg">
            <h2 className="text-2xl font-extrabold text-ink md:text-3xl">
              ¿Cómo se sostiene la plataforma?
            </h2>
            <p className="mt-2 text-graphite">
              Campus Servicios es una propuesta académica, pero contempla un
              modelo de negocio realista.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            {monetization.map((m) => {
              const Icon = m.icon;
              return (
                <div key={m.title} className="rounded-2xl border border-black/5 bg-mist p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-violet-soft text-violet">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-4 font-bold text-ink">{m.title}</h3>
                  <p className="mt-1.5 text-sm text-graphite">{m.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
