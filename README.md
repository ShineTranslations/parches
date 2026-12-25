# Catálogo de parches

## Publicar la web (una sola vez)
1. Sube el contenido de esta carpeta a un repositorio de GitHub.
2. En Cloudflare: Workers & Pages > Create > Pages > Connect to Git.
3. Framework preset: **None**. Build command: vacío. Output directory: **public**.

## Añadir un parche
1. En un repositorio **público**: Releases > Draft a new release (ej. etiqueta `parches`).
2. Arrastra el ZIP (menos de 2 GiB) y publica.
3. Clic derecho sobre el archivo > Copiar dirección del enlace.
4. Pega ese enlace en `"url"` dentro de `public/parches.json` y haz commit.

Las portadas van en `public/` (ej. `"portada": "juego.jpg"`).
.
