// CONTROLADOR: estado global de la interfaz (modal de login y de solicitud).
import { createContext, useContext, useState } from "react";

const UIContext = createContext(null);

export function UIProvider({ children }) {
  const [loginOpen, setLoginOpen] = useState(false);
  const [requestService, setRequestService] = useState(null);

  return (
    <UIContext.Provider
      value={{
        loginOpen,
        openLogin: () => setLoginOpen(true),
        closeLogin: () => setLoginOpen(false),
        requestService,
        openRequest: (service) => setRequestService(service),
        closeRequest: () => setRequestService(null),
      }}
    >
      {children}
    </UIContext.Provider>
  );
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI debe usarse dentro de UIProvider");
  return ctx;
}
