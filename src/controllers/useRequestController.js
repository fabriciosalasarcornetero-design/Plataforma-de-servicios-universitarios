import { useState } from "react";
import { useUI } from "./UIController";

export function useRequestController() {
  const { requestService, closeRequest } = useUI();
  const [sent, setSent] = useState(false);

  const handleClose = () => {
    setSent(false);
    closeRequest();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return { service: requestService, sent, handleClose, handleSubmit };
}
