import { Target, Lightbulb, Users2 } from "lucide-react";

export default function About() {
  return (
    <div className="py-16">
      <div className="container-app max-w-3xl">
        <span className="rounded-full bg-lime-soft px-3 py-1 text-xs font-bold text-leaf">
          Proyecto académico
        </span>
        <h1 className="mt-4 text-3xl font-extrabold text-ink md:text-4xl">
          Sobre Campus Servicios
        </h1>
        <p className="mt-4 leading-relaxed text-graphite">
          Campus Servicios es una propuesta hipotética de E-commerce
          desarrollada con fines académicos. No pertenece a ninguna
          universidad ni representa un producto oficial: es un prototipo que
          explora cómo podría funcionar un marketplace de servicios entre
          estudiantes universitarios.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          <InfoCard
            icon={Target}
            title="El problema"
            text="Los estudiantes recurren a WhatsApp, grupos de Facebook o contactos informales para encontrar servicios académicos rápidos y confiables."
          />
          <InfoCard
            icon={Lightbulb}
            title="La solución"
            text="Un marketplace digital que centraliza estos servicios y conecta a estudiantes que necesitan ayuda con quienes pueden ofrecerla."
          />
          <InfoCard
            icon={Users2}
            title="Para quién"
            text="Estudiantes universitarios que buscan servicios económicos, y estudiantes con habilidades que quieren generar ingresos extra."
          />
        </div>

        <div className="mt-12 rounded-2xl bg-mist p-8">
          <h2 className="font-bold text-ink">Alcance del proyecto</h2>
          <p className="mt-2 text-sm leading-relaxed text-graphite">
            Este sitio forma parte de una propuesta académica de E-commerce
            que contempla identificación del problema, nicho de mercado,
            propuesta de valor, investigación de mercado, validación, diseño
            UX/UI, modelo de negocio, logística y marketing digital. El
            prototipo funciona con datos ficticios y no procesa pagos ni
            información real.
          </p>
        </div>

        <div className="mt-10 rounded-2xl border border-dashed border-black/15 p-6 text-sm text-graphite">
          <p className="font-semibold text-ink">Aviso importante</p>
          <p className="mt-1">
            Campus Servicios es una marca ficticia creada únicamente para
            fines de aprendizaje. No está afiliada, respaldada ni asociada
            a ninguna institución educativa real.
          </p>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ icon: Icon, title, text }) {
  return (
    <div className="rounded-2xl border border-black/5 p-5">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-soft text-violet">
        <Icon size={18} />
      </span>
      <h3 className="mt-3 font-bold text-ink">{title}</h3>
      <p className="mt-1.5 text-sm text-graphite">{text}</p>
    </div>
  );
}
