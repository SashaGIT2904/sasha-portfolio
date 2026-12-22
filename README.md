# Portfolio de Sasha Otero

Web personal en español e inglés. React, TypeScript, Vite, Tailwind CSS y Framer Motion.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # comprueba los tipos y genera dist/
npm run preview   # sirve dist/
```

## Qué editar

| Quiero cambiar | Dónde |
| :-- | :-- |
| Correo, CV y fotos de impresión 3D | `src/config.ts` |
| Textos en español | `src/content/es.ts` |
| Textos en inglés | `src/content/en.ts` |
| Colores y tipografías | `src/index.css`, bloque `@theme` |
| Mi foto | `public/sasha.webp` |
| Capturas de proyectos | `public/projects/` (cada una en 1600 y 800 px de ancho) |

**CV:** la descarga está desactivada. Para activarla, copia los PDF en `public/cv/` y escribe sus rutas en `site.cv`.

**Fotos de impresión 3D:** recórtalas, guárdalas en WebP sin metadatos en `public/maker/` y añádelas a `site.makerPhotos`.

**Idioma:** se detecta por el navegador y se recuerda. Para compartir la web en un idioma concreto, añade `?lang=en` o `?lang=es`.

## Desplegar en Vercel (plan gratuito)

1. Sube esta carpeta a un repositorio de GitHub.
2. En vercel.com, elige *Add New > Project* e importa el repositorio. Vercel detecta Vite y no hace falta configurar nada.
3. Con el dominio definitivo, cambia `/og.png` en `index.html` por la URL completa (`https://tu-dominio/og.png`), porque LinkedIn y otras redes la necesitan así.
