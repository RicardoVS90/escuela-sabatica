# Escuela Sabática — estudio interactivo

App web para estudiar la lección trimestral de Escuela Sabática: versículos desplegables (Reina-Valera 1960), resúmenes por pregunta, espacio para responder, subrayado, Biblia completa con favoritos y progreso semanal. Funciona sin internet y se puede instalar en el teléfono como una app.

Desarrollada por **Ricardo Vera · Rickelisoft**.

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub, por ejemplo `escuela-sabatica`.
2. Sube **todo el contenido de esta carpeta** a la raíz del repositorio (incluido el archivo oculto `.nojekyll`):
   ```bash
   cd escuela-sabatica
   git init
   git add .
   git commit -m "Escuela Sabática: lecciones 11-13"
   git branch -M main
   git remote add origin https://github.com/RicardoVS90/escuela-sabatica.git
   git push -u origin main
   ```
3. En GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, rama `main`, carpeta `/ (root)` → **Save**.
4. En uno o dos minutos la app queda en:
   `https://ricardovs90.github.io/escuela-sabatica/`

## Instalar en el teléfono

Abre la dirección en Chrome → menú ⋮ → **Agregar a la pantalla principal** (o «Instalar app»). Queda con su ícono y funciona sin conexión.

## Agregar o corregir lecciones

1. Edita las lecciones en `data/L11.json`, `data/L12.json`, etc. (o genéralas con el script `tools/contenido.py` del proyecto de la APK).
2. Para una lección nueva, agrégala también en `data/catalogo.json` y su portada en `img/`.
3. **Importante:** en `sw.js`, cambia `const CACHE="esab-v1"` por `esab-v2`, `esab-v3`… cada vez que publiques cambios, y agrega los archivos nuevos a la lista `FILES`. Así los teléfonos que ya tienen la app instalada reciben la actualización.
4. No cambies los `id` de los bloques (por ejemplo `L11-dom-q1`): las respuestas y subrayados de los usuarios están ligados a ellos.

## Dónde se guardan las notas

Las respuestas, subrayados, favoritos y el progreso se guardan **en el navegador de cada persona** (localStorage). No pasan por ningún servidor. Desde la pestaña **Notas → Copia de seguridad** cada usuario puede descargar un archivo `.json` con todo y restaurarlo en otro dispositivo.

## Estructura

```
index.html              la app completa (HTML, CSS y JS)
manifest.webmanifest    datos para instalarla como app
sw.js                   funcionamiento sin conexión
data/catalogo.json      lista de lecciones del trimestre
data/L11.json …         contenido de cada lección
data/bible.json         Reina-Valera 1960
img/                    portadas de las lecciones
fonts/                  tipografías (Source Serif 4 y Fira Sans, licencia OFL)
icons/                  íconos de la app
```

Texto bíblico: Reina-Valera 1960® © Sociedades Bíblicas en América Latina, 1960. Renovado © Sociedades Bíblicas Unidas, 1988. Utilizado con permiso.
