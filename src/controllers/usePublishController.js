import { useState } from "react";
import { categories } from "../models/categories";
import { initialPublishForm } from "../models/publishForm";

export function usePublishController() {
  const [form, setForm] = useState(initialPublishForm);
  const [published, setPublished] = useState(false);

  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const handleImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => update("imagePreview", reader.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setPublished(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const reset = () => {
    setForm(initialPublishForm);
    setPublished(false);
  };

  return {
    form,
    update,
    handleImage,
    handleSubmit,
    reset,
    published,
    categories,
    category: categories.find((c) => c.id === form.category),
  };
}
