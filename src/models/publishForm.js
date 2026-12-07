// MODELO: estructura inicial del formulario de publicación.
import { categories } from "./categories";

export const initialPublishForm = {
  title: "",
  category: categories[0].id,
  description: "",
  price: "",
  modality: "Virtual",
  deliveryTime: "",
  availability: "",
  imagePreview: "",
  extra: "",
};
