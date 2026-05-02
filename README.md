# La Fábrica Fitness

Landing page para el gimnasio **La Fábrica Fitness**, ubicado en Ramos Mejía, Buenos Aires. Diseñada para generar leads vía WhatsApp y mostrar servicios, horarios, planes y testimonios.

## Tech Stack

- **React 19** + **Vite 8**
- CSS modular con sistema de design tokens (variables CSS)
- Sin TypeScript, sin librerías de UI externas
- Font Awesome 6.5 (CDN) · Google Fonts: Barlow Condensed + DM Sans

## Estructura del Proyecto

```
src/
├── components/
│   ├── layout/        # Navbar, Footer
│   ├── sections/      # Hero, Features, Services, Schedule, Pricing, Testimonials,
│   │                  # Supplements, FAQ, Contact, Stats, FloatingBadge…
│   └── ui/            # FloatingElements
├── data/              # Contenido editable: services, pricing, schedule, features,
│                      # testimonials, faqs
├── hooks/
│   ├── useRevealAnimation.js   # Scroll reveal con IntersectionObserver
│   └── useMediaQuery.js        # Helpers responsivos
├── constants/
│   └── links.js       # URLs de WhatsApp con mensajes pre-cargados
└── styles/
    ├── variables.css  # Design tokens (colores, spacing, sombras, z-indices)
    ├── main.css       # Entry point de estilos
    └── sections/      # CSS por sección
```

## Comandos

```bash
npm install       # Instalar dependencias
npm run dev       # Servidor de desarrollo (Vite)
npm run build     # Build de producción
npm run preview   # Preview del build
npm run lint      # ESLint
```

## Secciones

| Sección | Descripción |
|---|---|
| Hero | Portada principal con CTA |
| Features | 4 diferenciadores del gimnasio |
| Services | 6 disciplinas (Funcional, Bodylocal, Stretching, etc.) |
| Schedule | Grilla semanal de clases (Lun–Sáb, 8am–9pm) |
| Pricing | 2 planes: tarjeta/transferencia ($60.500) y efectivo ($55.000) |
| Testimonials | Reseñas de socios |
| Supplements | Productos y suplementos |
| FAQ | Preguntas frecuentes |
| Contact | Información de contacto + WhatsApp |

## Patrones Clave

- **Data-driven**: todo el contenido vive en `/src/data/` como objetos JS, sin necesidad de un CMS.
- **Lazy loading**: las secciones se cargan con `React.lazy()` para reducir el bundle inicial.
- **Scroll reveal**: animaciones de entrada disparadas por `IntersectionObserver`.
- **WhatsApp como CTA principal**: todos los botones abren un chat con mensaje pre-cargado según contexto (definidos en `constants/links.js`).
- **SEO**: Schema.org `HealthClub`, Open Graph, preload de fuentes e imágenes críticas.

## Paleta de Colores

| Token | Valor | Uso |
|---|---|---|
| `--color-primary` | `#7B2FFF` | Acento principal (púrpura) |
| `--color-secondary` | `#00C2FF` | Acento secundario (cyan) |
| `--color-bg` | `#0A0A0A` | Fondo oscuro |
| `--color-surface` | `#141414` | Tarjetas y superficies |

## Editar Contenido

Para actualizar precios, horarios o servicios sin tocar componentes:

- **Precios** → [src/data/pricing.js](src/data/pricing.js)
- **Horarios** → [src/data/schedule.js](src/data/schedule.js)
- **Servicios** → [src/data/services.js](src/data/services.js)
- **FAQ** → [src/data/faqs.js](src/data/faqs.js)
- **Testimonios** → [src/data/testimonials.js](src/data/testimonials.js)
- **Links de WhatsApp** → [src/constants/links.js](src/constants/links.js)
