import { ImagePlus, CheckCircle2 } from "lucide-react";
import { usePublishController } from "../../controllers/usePublishController";
import RatingStars from "../components/RatingStars";

export default function PublishService() {
  const { form, update, handleImage, handleSubmit, reset, published, categories, category } =
    usePublishController();

  if (published) {
    return (
      <div className="container-app flex flex-col items-center gap-4 py-24 text-center">
        <CheckCircle2 size={56} className="text-leaf" />
        <h1 className="text-2xl font-extrabold text-ink">
          ¡Tu servicio fue publicado! (simulación)
        </h1>
        <p className="max-w-md text-graphite">
          En una versión real, tu servicio ya estaría visible para otros
          estudiantes en la sección de Servicios.
        </p>
        <button
          onClick={reset}
          className="mt-2 rounded-full bg-lime px-6 py-3 text-sm font-bold text-ink transition hover:bg-leaf hover:text-white"
        >
          Publicar otro servicio
        </button>
      </div>
    );
  }

  return (
    <div className="bg-mist py-14">
      <div className="container-app grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h1 className="text-3xl font-extrabold text-ink">Publica tu servicio</h1>
          <p className="mt-2 text-graphite">
            Completa la información y revisa la vista previa antes de publicar.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5 rounded-2xl bg-white p-6 shadow-card">
            <Field
              label="Nombre del servicio"
              required
              value={form.title}
              onChange={(v) => update("title", v)}
              placeholder="Ej. Edición de videos para TikTok"
            />

            <label className="block text-sm font-semibold text-ink">
              Categoría
              <select
                value={form.category}
                onChange={(e) => update("category", e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-black/10 bg-mist px-4 py-2.5 text-sm outline-none focus:border-leaf"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </label>

            <label className="block text-sm font-semibold text-ink">
              Descripción
              <textarea
                required
                rows={3}
                value={form.description}
                onChange={(e) => update("description", e.target.value)}
                placeholder="Describe qué incluye tu servicio..."
                className="mt-1.5 w-full resize-none rounded-xl border border-black/10 bg-mist px-4 py-2.5 text-sm outline-none focus:border-leaf"
              />
            </label>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Precio (S/)"
                type="number"
                min="1"
                required
                value={form.price}
                onChange={(v) => update("price", v)}
                placeholder="25"
              />
              <label className="block text-sm font-semibold text-ink">
                Modalidad
                <select
                  value={form.modality}
                  onChange={(e) => update("modality", e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-black/10 bg-mist px-4 py-2.5 text-sm outline-none focus:border-leaf"
                >
                  <option>Presencial</option>
                  <option>Virtual</option>
                  <option>Ambos</option>
                </select>
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Tiempo de entrega"
                required
                value={form.deliveryTime}
                onChange={(v) => update("deliveryTime", v)}
                placeholder="Ej. 24 horas"
              />
              <Field
                label="Disponibilidad"
                required
                value={form.availability}
                onChange={(v) => update("availability", v)}
                placeholder="Ej. Lunes a sábado"
              />
            </div>

            <label className="block text-sm font-semibold text-ink">
              Imagen del servicio
              <div className="mt-1.5 flex items-center gap-3 rounded-xl border border-dashed border-black/15 bg-mist px-4 py-3">
                <ImagePlus size={18} className="text-graphite" />
                <input type="file" accept="image/*" onChange={handleImage} className="text-sm text-graphite" />
              </div>
            </label>

            <label className="block text-sm font-semibold text-ink">
              Información adicional (opcional)
              <textarea
                rows={2}
                value={form.extra}
                onChange={(e) => update("extra", e.target.value)}
                placeholder="Requisitos, materiales, condiciones..."
                className="mt-1.5 w-full resize-none rounded-xl border border-black/10 bg-mist px-4 py-2.5 text-sm outline-none focus:border-leaf"
              />
            </label>

            <button
              type="submit"
              className="w-full rounded-full bg-lime py-3.5 text-sm font-bold text-ink transition hover:bg-leaf hover:text-white"
            >
              Publicar servicio
            </button>
          </form>
        </div>

        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-wide text-graphite">
            Vista previa
          </p>
          <div className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-card lg:sticky lg:top-24">
            <div className="h-40 w-full bg-mist">
              {form.imagePreview ? (
                <img src={form.imagePreview} alt="" className="h-full w-full object-cover" />
              ) : (
                <div className="grid h-full place-items-center text-sm text-graphite">
                  Sin imagen aún
                </div>
              )}
            </div>
            <div className="space-y-2.5 p-4">
              <span className="w-fit rounded-full bg-violet-soft px-2.5 py-1 text-xs font-semibold text-violet">
                {category?.name}
              </span>
              <h3 className="text-[15px] font-bold text-ink">
                {form.title || "Nombre de tu servicio"}
              </h3>
              <p className="line-clamp-2 text-sm text-graphite">
                {form.description || "La descripción de tu servicio aparecerá aquí."}
              </p>
              <div className="flex items-center justify-between pt-1">
                <RatingStars rating={5} reviews={0} />
                <span className="text-base font-extrabold text-ink">
                  S/ {form.price || "0"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, ...props }) {
  return (
    <label className="block text-sm font-semibold text-ink">
      {label}
      <input
        {...props}
        onChange={(e) => props.onChange(e.target.value)}
        className="mt-1.5 w-full rounded-xl border border-black/10 bg-mist px-4 py-2.5 text-sm font-normal outline-none focus:border-leaf"
      />
    </label>
  );
}
