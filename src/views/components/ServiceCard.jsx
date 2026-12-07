import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import RatingStars from "./RatingStars";
import { useServiceCardController } from "../../controllers/useServiceCardController";

// variant "featured": portada (con proveedor y botón Solicitar)
// variant "default": listado de servicios (con descripción y botón Ver servicio)
export default function ServiceCard({ service, variant = "default" }) {
  const { category, provider, priceUnit, favored, toggleFavorite, requestService } =
    useServiceCardController(service);
  const isViolet = category?.accent === "violet";
  const featured = variant === "featured";

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-cardHover">
      <button
        onClick={toggleFavorite}
        aria-label={favored ? "Quitar de favoritos" : "Guardar en favoritos"}
        aria-pressed={favored}
        className="absolute right-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full bg-white/95 shadow-card transition hover:scale-105"
      >
        <Heart size={16} className={favored ? "fill-violet text-violet" : "text-violet"} />
      </button>

      <Link to={`/servicios/${service.id}`} className="relative block overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          loading="lazy"
          className={`w-full object-cover transition duration-300 group-hover:scale-105 ${
            featured ? "h-44" : "h-40"
          }`}
        />
        {featured && category && (
          <span
            className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold text-white ${
              isViolet ? "bg-violet" : "bg-leaf"
            }`}
          >
            {category.name}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-2.5 p-4">
        {!featured && category && (
          <span
            className={`w-fit rounded-full px-3 py-1 text-xs font-bold ${
              isViolet ? "bg-violet-soft text-violet" : "bg-lime-soft text-leaf"
            }`}
          >
            {category.name}
          </span>
        )}

        <Link to={`/servicios/${service.id}`}>
          <h3 className="line-clamp-2 text-[15px] font-extrabold leading-snug text-ink transition group-hover:text-leaf">
            {service.title}
          </h3>
        </Link>

        {featured ? (
          <>
            {provider && (
              <Link
                to={`/proveedores/${provider.id}`}
                className="flex items-center gap-2.5"
              >
                <img
                  src={provider.avatar}
                  alt={provider.name}
                  className="h-9 w-9 rounded-full object-cover"
                />
                <span className="min-w-0 leading-tight">
                  <span className="block truncate text-sm font-semibold text-ink">
                    {provider.name}
                  </span>
                  <span className="block truncate text-xs text-graphite">
                    {provider.career}
                  </span>
                </span>
              </Link>
            )}
            <RatingStars rating={service.rating} reviews={service.reviews} />
            <div className="mt-auto flex items-end justify-between pt-3">
              <div className="leading-tight">
                <span className="text-lg font-extrabold text-ink">S/ {service.price}</span>
                <span className="block text-xs text-graphite">
                  {priceUnit}
                </span>
              </div>
              <button
                onClick={requestService}
                className="rounded-full border border-leaf px-5 py-2 text-sm font-bold text-leaf transition hover:bg-leaf hover:text-white"
              >
                Solicitar
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="line-clamp-2 text-sm text-graphite">{service.description}</p>
            <div className="mt-auto flex items-center justify-between pt-2">
              <RatingStars rating={service.rating} reviews={service.reviews} />
              <span className="text-base font-extrabold text-ink">S/ {service.price}</span>
            </div>
            <Link
              to={`/servicios/${service.id}`}
              className="mt-1 w-full rounded-full border border-ink/25 py-2.5 text-center text-sm font-bold text-ink transition hover:border-leaf hover:bg-leaf hover:text-white"
            >
              Ver servicio
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
