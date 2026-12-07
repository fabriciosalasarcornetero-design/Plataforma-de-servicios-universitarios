import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { categories } from "../models/categories";
import { getHeroCollage } from "../models/serviceQueries";

export function useHeroController() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (category) params.set("categoria", category);
    const qs = params.toString();
    navigate(`/servicios${qs ? `?${qs}` : ""}`);
  };

  return { query, setQuery, category, setCategory, handleSearch, categories, collage: getHeroCollage() };
}
