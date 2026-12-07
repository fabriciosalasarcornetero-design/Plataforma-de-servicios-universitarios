import { useState } from "react";
import { useUI } from "./UIController";

export function useLoginController() {
  const { loginOpen, closeLogin } = useUI();
  const [role, setRole] = useState("cliente");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      closeLogin();
    }, 1400);
  };

  return { open: loginOpen, close: closeLogin, role, setRole, sent, handleSubmit };
}
