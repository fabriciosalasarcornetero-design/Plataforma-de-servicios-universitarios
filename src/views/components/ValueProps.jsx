import { BadgeCheck, Star, Clock, Users } from "lucide-react";

const benefits = [
  { icon: BadgeCheck, title: "Perfiles verificados", description: "Confianza en cada servicio." },
  { icon: Star, title: "Calificaciones reales", description: "Revisa opiniones de otros estudiantes." },
  { icon: Clock, title: "Rápido y fácil", description: "Encuentra lo que necesitas en minutos." },
  { icon: Users, title: "Apoya a tus compañeros", description: "Haz crecer la comunidad." },
];

export default function ValueProps() {
  return (
    <aside className="rounded-2xl bg-white p-6 shadow-card ring-1 ring-black/5 lg:sticky lg:top-24">
      <h2 className="text-lg font-extrabold leading-snug text-ink">
        ¿Por qué elegir <span className="text-leaf">Campus Servicios</span>?
      </h2>
      <ul className="mt-5 space-y-5">
        {benefits.map((b) => {
          const Icon = b.icon;
          return (
            <li key={b.title} className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-lime-soft text-leaf">
                <Icon size={18} />
              </span>
              <div>
                <p className="text-sm font-bold text-ink">{b.title}</p>
                <p className="text-xs text-graphite">{b.description}</p>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 text-right text-lg font-bold italic text-violet">
        Tu talento también <br /> es un servicio
      </p>
    </aside>
  );
}
