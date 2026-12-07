import Modal from "./Modal";
import { useRequestController } from "../../controllers/useRequestController";

export default function RequestModal() {
  const { service: requestService, sent, handleClose, handleSubmit } = useRequestController();

  if (!requestService) return null;

  return (
    <Modal
      open={!!requestService}
      onClose={handleClose}
      title={`Solicitar: ${requestService.title}`}
    >
      {sent ? (
        <div className="space-y-4 text-center">
          <p className="rounded-xl bg-lime/20 px-4 py-4 text-sm font-semibold text-leaf">
            Tu solicitud fue enviada (simulación). El proveedor te contactará pronto.
          </p>
          <button
            onClick={handleClose}
            className="w-full rounded-full bg-ink py-3 text-sm font-bold text-white"
          >
            Cerrar
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <p className="text-sm text-graphite">
            Precio referencial:{" "}
            <span className="font-bold text-ink">S/ {requestService.price}</span>
          </p>
          <label className="block text-sm font-semibold text-ink">
            Cuéntanos qué necesitas
            <textarea
              required
              rows={3}
              placeholder="Ej. Necesito el trabajo listo antes del jueves..."
              className="mt-1.5 w-full resize-none rounded-xl border border-black/10 bg-mist px-4 py-2.5 text-sm font-normal outline-none focus:border-leaf"
            />
          </label>
          <label className="block text-sm font-semibold text-ink">
            Fecha en la que lo necesitas
            <input
              type="date"
              required
              className="mt-1.5 w-full rounded-xl border border-black/10 bg-mist px-4 py-2.5 text-sm font-normal outline-none focus:border-leaf"
            />
          </label>
          <button
            type="submit"
            className="w-full rounded-full bg-lime py-3 text-sm font-bold text-ink transition hover:bg-leaf hover:text-white"
          >
            Enviar solicitud
          </button>
        </form>
      )}
    </Modal>
  );
}
