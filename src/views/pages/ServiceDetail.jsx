import { Link, useParams, Navigate } from "react-router-dom";
import { Heart, Clock, MapPin, CalendarCheck } from "lucide-react";
import RatingStars from "../components/RatingStars";
import ServiceCard from "../components/ServiceCard";
import { useServiceDetailController } from "../../controllers/useServiceDetailController";

export default function ServiceDetail() {
  const { id } = useParams();
  const { service, provider, category, related, reviews, favored, toggleFavorite, requestService } =
    useServiceDetailController(id);

  if (!service) return <Navigate to="/servicios" replace />;

  return (
    <div className="py-10">
      <div className="container-app grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <nav className="mb-4 text-xs font-medium text-graphite">
            <Link to="/servicios" className="hover:text-leaf">Servicios</Link>
            <span className="mx-1.5">/</span>
            <span className="text-ink">{category?.name}</span>
          </nav>

          <div className="relative overflow-hidden rounded-2xl">
            <img
              src={service.image}
              alt={service.title}
              className="h-72 w-full object-cover sm:h-96"
            />
            <button
              onClick={toggleFavorite}
              aria-pressed={favored}
              aria-label={favored ? "Quitar de favoritos" : "Guardar en favoritos"}
              className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/90 shadow-card"
            >
              <Heart size={19} className={favored ? "fill-violet text-violet" : "text-ink"} />
            </button>
          </div>

          <div className="mt-6">
            {category && (
              <span className="rounded-full bg-violet-soft px-3 py-1 text-xs font-bold text-violet">
                {category.name}
              </span>
            )}
            <h1 className="mt-3 text-2xl font-extrabold text-ink md:text-3xl">
              {service.title}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-graphite">
              <RatingStars rating={service.rating} reviews={service.reviews} size={16} />
              <span className="flex items-center gap-1.5"><MapPin size={15} /> {service.modality}</span>
              <span className="flex items-center gap-1.5"><Clock size={15} /> Entrega: {service.deliveryTime}</span>
              <span className="flex items-center gap-1.5"><CalendarCheck size={15} /> {service.availability}</span>
            </div>

            <p className="mt-6 leading-relaxed text-graphite">
              {service.longDescription}
            </p>
          </div>

          {provider && (
            <div className="mt-10 rounded-2xl border border-black/5 bg-mist p-6">
              <h2 className="font-bold text-ink">Sobre el proveedor</h2>
              <div className="mt-4 flex items-start gap-4">
                <img
                  src={provider.avatar}
                  alt={provider.name}
                  className="h-14 w-14 rounded-full object-cover"
                />
                <div>
                  <Link
                    to={`/proveedores/${provider.id}`}
                    className="font-bold text-ink hover:text-leaf"
                  >
                    {provider.name}
                  </Link>
                  <p className="text-sm text-graphite">
                    {provider.career} · {provider.cycle}
                  </p>
                  <p className="mt-2 max-w-xl text-sm text-graphite">{provider.bio}</p>
                </div>
              </div>
            </div>
          )}

          <div className="mt-10">
            <h2 className="font-bold text-ink">Opiniones de estudiantes</h2>
            <div className="mt-4 space-y-4">
              {reviews.map((r, i) => (
                <div key={i} className="rounded-2xl border border-black/5 p-5">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-ink">{r.author}</p>
                    <RatingStars rating={r.rating} />
                  </div>
                  <p className="mt-2 text-sm text-graphite">{r.comment}</p>
                </div>
              ))}
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-12">
              <h2 className="mb-5 font-bold text-ink">Servicios similares</h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((s) => (
                  <ServiceCard key={s.id} service={s} />
                ))}
              </div>
            </div>
          )}
        </div>

        <aside className="h-fit rounded-2xl border border-black/5 bg-white p-6 shadow-card lg:sticky lg:top-24">
          <p className="text-3xl font-extrabold text-ink">S/ {service.price}</p>
          <p className="text-sm text-graphite">Precio referencial por servicio</p>
          <dl className="mt-5 space-y-3 text-sm">
            <Row label="Modalidad" value={service.modality} />
            <Row label="Tiempo estimado" value={service.deliveryTime} />
            <Row label="Disponibilidad" value={service.availability} />
          </dl>
          <button
            onClick={requestService}
            className="mt-6 w-full rounded-full bg-lime py-3.5 text-sm font-bold text-ink transition hover:bg-leaf hover:text-white"
          >
            Solicitar servicio
          </button>
          {provider && (
            <Link
              to={`/proveedores/${provider.id}`}
              className="mt-3 block w-full rounded-full border border-black/10 py-3.5 text-center text-sm font-bold text-ink transition hover:border-leaf hover:text-leaf"
            >
              Ver perfil del proveedor
            </Link>
          )}
        </aside>
      </div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between border-b border-black/5 pb-3">
      <dt className="text-graphite">{label}</dt>
      <dd className="font-semibold text-ink">{value}</dd>
    </div>
  );
}
