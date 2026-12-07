import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUI } from "./UIController";

export function useHeaderController() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { openLogin } = useUI();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/servicios${query ? `?q=${encodeURIComponent(query)}` : ""}`);
    setMenuOpen(false);
  };

  return {
    query,
    setQuery,
    menuOpen,
    toggleMenu: () => setMenuOpen((o) => !o),
    closeMenu: () => setMenuOpen(false),
    handleSearch,
    openLogin,
  };
}
