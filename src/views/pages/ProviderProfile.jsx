import { useParams, Navigate } from "react-router-dom";
import { GraduationCap, School, MessageCircle } from "lucide-react";
import ServiceCard from "../components/ServiceCard";
import RatingStars from "../components/RatingStars";
import { useProviderController } from "../../controllers/useProviderController";

export default function ProviderProfile() {
  const { id } = useParams();
  const { provider, providerServices, reviews, requestFirstService } = useProviderController(id);

  if (!provider) return <Navigate to="/servicios" replace />;

  return (
    <div className="py-12">
      <div className="container-app">
        <div className="rounded-2xl border border-black/5 bg-mist p-8">
          <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
            <img
              src={provider.avatar}
              alt={provider.name}
              className="h-24 w-24 rounded-full object-cover ring-4 ring-white"
            />
            <div className="flex-1">
              <h1 className="text-2xl font-extrabold text-ink">{provider.name}</h1>
              <p className="mt-1 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-graphite sm:justify-start">
                <span className="flex items-center gap-1.5">
                  <GraduationCap size={15} /> {provider.career} · {provider.cycle}
                </span>
                <span className="flex items-center gap-1.5">
                  <School size={15} /> {provider.university}
                </span>
              </p>
              <div className="mt-2 flex justify-center sm:justify-start">
                <RatingStars rating={provider.rating} size={16} />
                <span className="ml-2 text-sm text-graphite">
                  · {provider.servicesCount} servicios publicados
                </span>
              </div>
            </div>
            <div className="flex w-full flex-col gap-2 sm:w-auto">
              <button className="rounded-full border border-black/10 bg-white px-6 py-2.5 text-sm font-bold text-ink transition hover:border-leaf hover:text-leaf">
                <span className="flex items-center justify-center gap-1.5">
                  <MessageCircle size={16} /> Contactar
                </span>
              </button>
              {providerServices[0] && (
                <button
                  onClick={requestFirstService}
                  className="rounded-full bg-lime px-6 py-2.5 text-sm font-bold text-ink transition hover:bg-leaf hover:text-white"
                >
                  Solicitar servicio
                </button>
              )}
            </div>
          </div>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-graphite">
            {provider.bio}
          </p>
        </div>

        <div className="mt-10">
          <h2 className="mb-5 font-bold text-ink">Servicios publicados</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {providerServices.map((s) => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </div>
        </div>

        <div className="mt-12">
          <h2 className="mb-5 font-bold text-ink">Reseñas recibidas</h2>
          <div className="space-y-4">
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
      </div>
    </div>
  );
}
