# Landing Demo — Lumba Core

Landing page de prueba con ABM de imágenes, construida con el pipeline de agentes Lumba Core sobre OpenClaw.

## Stack

- **Frontend:** React 18 + Vite + Tailwind CSS
- **Routing:** React Router v6
- **Storage:** localStorage (demo)

## Pipeline usado

1. 🎯 **Product Owner** — definición de scope y user stories
2. 🎨 **Frontend Architect** — diseño de componentes y rutas
3. 🛠️ **Core-Product** — implementación del código
4. 👀 **Code Reviewer** — revisión de estándares
5. 😈 **Devil's Advocate** — auditoría pre-entrega

## Estructura

```
src/
├── components/
│   ├── Header.jsx        # Navegación
│   ├── ImageCard.jsx     # Card de imagen
│   └── ImageModal.jsx    # Modal add/edit
├── hooks/
│   └── useImages.js      # Hook de gestión de imágenes
├── pages/
│   ├── Home.jsx          # Landing page
│   └── Gallery.jsx       # ABM de imágenes
├── App.jsx               # Rutas
└── main.jsx              # Entry point
```

## Instalación

```bash
npm install
npm run dev
```

## Features

- ✅ Landing page responsive con diseño moderno
- ✅ ABM completo: Alta, visualización, edición y eliminación de imágenes
- ✅ Búsqueda por título y descripción
- ✅ Persistencia en localStorage
- ✅ Preview de imagen en tiempo real
- ✅ Dark theme
- ✅ Tailwind CSS para estilos
