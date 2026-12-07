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

Requisitos: [Node.js](https://nodejs.org) 18 o superior (recomendado: versión LTS) y, opcionalmente, [VS Code](https://code.visualstudio.com).

En VS Code usa **File → Open Folder** y elige la carpeta que contiene `package.json` (no una carpeta superior ni un workspace sin título). Luego abre la terminal integrada (`Ctrl + ñ`) y ejecuta:

```bash
# 1. Instalar dependencias
npm install

# 2. Ejecutar en modo desarrollo
npm run dev

# 3. Abrir en el navegador
# http://localhost:5173
```

Los cambios se actualizan solos al guardar (`Ctrl + S`). Para detener el servidor, pulsa `Ctrl + C`.

Otros comandos disponibles:

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo con recarga automática |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve la build de producción localmente |
| `npm run lint` | Revisa el código con oxlint |

## Despliegue en GitHub Pages

El proyecto ya está configurado para publicarse en GitHub Pages:

- Usa `HashRouter` (rutas tipo `#/servicios`), por lo que recargar la página no genera errores 404.
- `base: './'` en `vite.config.js` hace que funcione con cualquier nombre de repositorio.
- El workflow `.github/workflows/deploy.yml` instala dependencias, compila con Vite y publica la carpeta `dist/`. GitHub Pages no puede servir el código React directamente, por eso la compilación es necesaria.

**Pasos**

1. Sube el proyecto **descomprimido** (no el `.zip`) a la rama `main` de tu repositorio. Asegúrate de incluir `.github/workflows/deploy.yml`; al ser una carpeta oculta, a veces no se sube al arrastrar archivos en la web de GitHub.
2. En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Cada `push` a `main` (o ejecutar el workflow manualmente desde la pestaña **Actions**) publica el sitio en `https://TU_USUARIO.github.io/TU_REPO/`.

Para subir cambios desde tu PC con Git:

```bash
git add .
git commit -m "Descripción del cambio"
git push
```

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

## Identidad visual

El logo está en `src/assets/logo.png` (PNG con fondo transparente) y se usa en el header y el footer. El favicon es `public/favicon.png`. Para cambiarlos, reemplaza esos archivos conservando el nombre.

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
├── assets/          logo.png e imágenes
├── App.jsx          rutas (HashRouter)
├── index.css        estilos base + Tailwind
└── main.jsx         punto de entrada

public/              favicon.png y otros archivos estáticos
.github/workflows/   deploy.yml (despliegue automático)
```

Flujo: la **vista** muestra datos y delega los eventos al **controlador**, que consulta/actualiza el **modelo**.

## ¿Dónde modificar cada cosa?

| Quieres cambiar | Archivo |
|---|---|
| Textos y diseño de una pantalla | `src/views/pages/` |
| Header, footer, tarjetas, modales | `src/views/components/` |
| Servicios, proveedores, categorías | `src/models/` |
| Colores y tipografía | `tailwind.config.js` |
| Logo y favicon | `src/assets/logo.png`, `public/favicon.png` |
| Rutas de la aplicación | `src/App.jsx` |
