import { Link } from "react-router-dom";
import { Link2, Camera, MessageCircle, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-ink text-white/80">
      <div className="container-app py-14 grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-lime text-ink">
              <Link2 size={18} strokeWidth={2.5} />
            </span>
            <span className="text-lg font-extrabold text-white">
              Campus Servicios
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Marketplace de servicios para estudiantes: conecta con compañeros
            que ofrecen ayuda rápida, accesible y confiable.
          </p>
          <div className="mt-5 flex gap-3">
            {[Camera, MessageCircle, Mail].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Red social"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/15 transition hover:border-lime hover:text-lime"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <FooterColumn
          title="Plataforma"
          links={[
            { to: "/", label: "Inicio" },
            { to: "/servicios", label: "Servicios" },
            { to: "/categorias", label: "Categorías" },
            { to: "/como-funciona", label: "Cómo funciona" },
          ]}
        />
        <FooterColumn
          title="Comunidad"
          links={[
            { to: "/publicar", label: "Publicar servicio" },
            { to: "/nosotros", label: "Ayuda" },
            { to: "/nosotros", label: "Contacto" },
          ]}
        />
        <FooterColumn
          title="Legal"
          links={[
            { to: "/nosotros", label: "Términos" },
            { to: "/nosotros", label: "Privacidad" },
          ]}
        />
      </div>

      <div className="border-t border-white/10">
        <div className="container-app flex flex-col gap-2 py-6 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Campus Servicios. Todos los derechos reservados.</p>
          <p className="font-semibold text-lime/90">
            Proyecto académico — propuesta hipotética, sin afiliación institucional.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <h4 className="text-sm font-bold text-white">{title}</h4>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map((l, i) => (
          <li key={i}>
            <Link to={l.to} className="transition hover:text-lime">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
