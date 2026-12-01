# Portfolio · Guido Alvarez Varone

Sitio personal estático, bilingüe (ES en `/`, EN en `/en/`), hecho con Astro y Tailwind CSS.

## Comandos

| Comando           | Qué hace                                    |
| ----------------- | ------------------------------------------- |
| `npm install`     | Instala dependencias                        |
| `npm run dev`     | Servidor local en http://localhost:4321     |
| `npm run build`   | Genera el sitio en `dist/`                  |
| `npm run preview` | Sirve `dist/` para revisarlo antes de subir |
| `npm run check`   | Chequeo de tipos                            |

## Dónde editar

- **Contenido** (textos, proyectos, experiencia, stack, formación): `src/data/content.ts`
- **Textos de la interfaz** (botones, títulos de sección): `src/i18n/ui.ts`
- **Colores y tipografías**: `src/styles/global.css`
- **CVs y certificados**: `public/cv/` y `public/certificados/`

## Publicación

`.github/workflows/deploy.yml` publica en GitHub Pages en cada push a `main`.
Con el repositorio llamado `gvarone.github.io`, el sitio queda en https://gvarone.github.io.
Para usar un dominio propio, cambiar `site` en `astro.config.mjs` y configurarlo en
Settings → Pages del repositorio.

> Astro está fijado en 7.4.1 porque las versiones posteriores piden Node ≥ 22.23.4.
> Al actualizar Node, se puede subir con `npm i astro@latest`.
