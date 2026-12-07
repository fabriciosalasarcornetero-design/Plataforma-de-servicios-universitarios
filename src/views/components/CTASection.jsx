import { Link } from "react-router-dom";
import { Link2, Laptop, BookOpenCheck, Camera } from "lucide-react";

export default function CTASection() {
  return (
    <section className="pb-16 pt-4">
      <div className="container-app">
        <div className="relative flex flex-col items-center justify-between gap-6 overflow-hidden rounded-2xl bg-ink px-8 py-8 text-white md:flex-row md:px-12">
          <div className="hidden items-center gap-5 text-lime/60 lg:flex">
            <BookOpenCheck size={38} strokeWidth={1.4} />
            <Laptop size={42} strokeWidth={1.4} />
            <Camera size={38} strokeWidth={1.4} />
          </div>
          <div className="text-center">
            <h2 className="text-2xl font-extrabold md:text-3xl">
              Más que un servicio, es una{" "}
              <span className="text-lime">comunidad</span>
            </h2>
            <p className="mt-1 text-sm text-white/65">
              ¿Tienes una habilidad que puedas ofrecer? Publícala hoy.
            </p>
          </div>
          <div className="flex items-center gap-5">
            <Link
              to="/publicar"
              className="rounded-xl bg-lime px-6 py-3 text-sm font-bold text-ink transition hover:bg-leaf hover:text-white"
            >
              Publicar mi servicio
            </Link>
            <div className="hidden items-center gap-2 xl:flex">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-lime text-ink">
                <Link2 size={17} strokeWidth={2.5} />
              </span>
              <span className="text-sm font-extrabold">Campus Servicios</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
