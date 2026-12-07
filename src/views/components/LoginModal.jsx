import Modal from "./Modal";
import { useLoginController } from "../../controllers/useLoginController";

export default function LoginModal() {
  const { open, close, role, setRole, sent, handleSubmit } = useLoginController();

  return (
    <Modal open={open} onClose={close} title="Iniciar sesión">
      <div className="mb-5 grid grid-cols-2 rounded-full bg-mist p-1 text-sm font-semibold">
        {["cliente", "proveedor"].map((r) => (
          <button
            key={r}
            onClick={() => setRole(r)}
            className={`rounded-full py-2 capitalize transition ${
              role === r ? "bg-white text-ink shadow-card" : "text-graphite"
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      {sent ? (
        <p className="rounded-xl bg-lime/20 px-4 py-3 text-sm font-semibold text-leaf">
          Sesión de demostración iniciada como {role}. ¡Bienvenido de nuevo!
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <Field label="Correo institucional" type="email" placeholder="tunombre@universidad.edu.pe" />
          <Field label="Contraseña" type="password" placeholder="••••••••" />
          <button
            type="submit"
            className="w-full rounded-full bg-lime py-3 text-sm font-bold text-ink transition hover:bg-leaf hover:text-white"
          >
            Ingresar como {role}
          </button>
          <p className="text-center text-xs text-graphite">
            Este es un prototipo académico: no se envían datos reales.
          </p>
        </form>
      )}
    </Modal>
  );
}

function Field({ label, ...props }) {
  return (
    <label className="block text-sm font-semibold text-ink">
      {label}
      <input
        required
        {...props}
        className="mt-1.5 w-full rounded-xl border border-black/10 bg-mist px-4 py-2.5 text-sm font-normal outline-none focus:border-leaf"
      />
    </label>
  );
}
