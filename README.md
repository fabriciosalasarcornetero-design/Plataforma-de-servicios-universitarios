# Campus Servicios

Marketplace de servicios para estudiantes universitarios — **proyecto académico, propuesta hipotética**. No pertenece a ninguna universidad ni representa una plataforma oficial.

## ¿Qué es?

Campus Servicios conecta a estudiantes que necesitan servicios rápidos y accesibles (tutorías, diseño, impresiones, soporte técnico, edición, fotografía, traducción, etc.) con estudiantes que pueden ofrecerlos.

## Tecnologías

- **React** + **Vite** — SPA rápida y con estructura moderna
- **React Router** — navegación entre páginas
- **Tailwind CSS** — estilos utilitarios con paleta personalizada
- **lucide-react** — iconografía

No requiere backend: todos los datos son ficticios (`src/models`) y las interacciones (favoritos, login, solicitudes, publicación) están simuladas con estado local y `localStorage`.

## Cómo ejecutar el proyecto

Requisitos: Node.js 18 o superior.

```bash
# 1. Instalar dependencias
npm install

# 2. Ejecutar en modo desarrollo
npm run dev

# 3. Abrir en el navegador
# http://localhost:5173
```

Para generar la build de producción:

```bash
npm run build
npm run preview
```

## Despliegue en GitHub Pages

El proyecto ya está configurado: usa `HashRouter` (rutas tipo `#/servicios`, sin 404 al recargar) y `base: './'` en Vite, por lo que funciona con cualquier nombre de repositorio. El workflow `.github/workflows/deploy.yml` compila y publica automáticamente.

1. Crea un repositorio en GitHub y sube el código a la rama `main`:
   ```bash
   git init
   git add .
   git commit -m "Campus Servicios"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
   git push -u origin main
   ```
2. En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Cada `push` a `main` (o ejecutar el workflow manualmente desde la pestaña **Actions**) publica el sitio en `https://TU_USUARIO.github.io/TU_REPO/`.

## Funcionalidades incluidas

- Búsqueda funcional de servicios (desde el header, el hero o la página de servicios)
- Filtros por categoría, modalidad, precio y valoración, con distintos criterios de orden
- Página de detalle de servicio con información del proveedor y reseñas
- Perfil de proveedor con sus servicios publicados
- Formulario de publicación de servicio con vista previa en vivo
- Favoritos (guardados en `localStorage`)
- Modal de inicio de sesión (cliente / proveedor) y modal de solicitud de servicio
- Navegación responsive con menú móvil (hamburguesa)
- Página "Cómo funciona" con el modelo de negocio propuesto (comisión, destacados, publicación premium)
- Página "Nosotros" con el contexto académico del proyecto

## Paleta de colores

| Color | Hex | Uso |
|---|---|---|
| Verde lima | `#A3F42A` | Botones principales y CTA |
| Verde | `#5EBB20` | Énfasis, estados activos |
| Morado | `#6C35D9` | Categorías, acentos secundarios |
| Negro azulado | `#17232D` | Títulos, navegación, footer |
| Gris oscuro | `#4B5563` | Texto secundario |
| Gris claro | `#F3F5F7` | Fondos secundarios |
| Blanco | `#FFFFFF` | Fondo principal |

## Nota

Este prototipo fue creado con fines académicos como parte de una propuesta de E-commerce. Las imágenes de servicios usan un servicio de imágenes de marcador de posición (picsum.photos) y los avatares usan pravatar.cc; en una versión real deberían reemplazarse por contenido propio subido por los usuarios.

## Arquitectura Modelo – Vista – Controlador

```
src/
├── models/          MODELO: datos y reglas de negocio (sin React)
│   ├── categories.js, providers.js, services.js     datos
│   ├── serviceQueries.js                            filtrar, ordenar, relacionar, contar
│   ├── favoritesStorage.js                          persistencia (localStorage)
│   └── publishForm.js                               estructura del formulario
├── controllers/     CONTROLADOR: estado y acciones (hooks y contextos)
│   ├── FavoritesController.jsx, UIController.jsx    estado global
│   └── use*Controller.js                            un controlador por pantalla/componente
├── views/           VISTA: solo JSX y estilos, sin lógica de negocio
│   ├── components/  Header, Hero, ServiceCard, modales, etc.
│   ├── pages/       Home, Services, Categories, ServiceDetail, ...
│   └── icons.js     traduce nombres de icono del modelo a componentes
├── App.jsx          rutas
└── main.jsx         punto de entrada
```

Flujo: la **vista** muestra datos y delega los eventos al **controlador**, que consulta/actualiza el **modelo**.
