import { Search, SlidersHorizontal, MessageCircle, Star } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Busca",
    description: "Encuentra el servicio que necesitas.",
    icon: Search,
  },
  {
    number: "02",
    title: "Compara",
    description: "Revisa precios, valoraciones y perfiles.",
    icon: SlidersHorizontal,
  },
  {
    number: "03",
    title: "Solicita",
    description: "Contacta al estudiante y solicita el servicio.",
    icon: MessageCircle,
  },
  {
    number: "04",
    title: "Valora",
    description: "Después del servicio, deja una reseña.",
    icon: Star,
  },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-mist py-20">
      <div className="container-app">
        <div className="mb-12 max-w-lg">
          <h2 className="text-3xl font-extrabold text-ink md:text-4xl">
            Cómo funciona
          </h2>
          <p className="mt-3 text-graphite">
            Cuatro pasos simples para resolver lo que necesitas.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="rounded-2xl bg-white p-6 shadow-card"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-lime-soft text-leaf">
                    <Icon size={20} />
                  </span>
                  <span className="text-2xl font-extrabold text-black/10">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-5 font-bold text-ink">{step.title}</h3>
                <p className="mt-1.5 text-sm text-graphite">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
