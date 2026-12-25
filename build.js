// Genera las páginas de la web a partir de public/parches.json
const fs = require('fs');
const WEB = 'https://shinetranslations.pages.dev'; // cámbialo si compras un dominio
const d = JSON.parse(fs.readFileSync('public/parches.json', 'utf8'));
const e = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const urls = [];

function pagina(ruta, titulo, desc, cuerpo, imagen, esquema) {
  const url = WEB + ruta;
  urls.push(url);
  const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(titulo)}</title>
<meta name="description" content="${e(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_ES">
<meta property="og:site_name" content="ShineTranslations">
<meta property="og:title" content="${e(titulo)}">
<meta property="og:description" content="${e(desc)}">
<meta property="og:url" content="${url}">
${imagen ? `<meta property="og:image" content="${new URL(imagen, WEB + '/').href}">
<meta name="twitter:card" content="summary_large_image">` : ''}
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...esquema, name: titulo, url, description: desc, inLanguage: 'es' }).replace(/</g, '\\u003c')}</script>
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Bricolage+Grotesque:wght@800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/estilos.css">
<link rel="stylesheet" href="/efectos.css">
</head>
<body>
<header><a class="marca" href="/">ShineTranslations</a>
<nav aria-label="Principal"><a href="/">Inicio</a> <a href="/proyectos/">Proyectos</a> <a href="/equipo/">Equipo</a></nav></header>
<main>${cuerpo}</main>
<footer>Proyecto de fans sin ánimo de lucro, sin relación con los propietarios de los juegos. Necesitas tu propia copia original.</footer>
</body>
</html>`;
  fs.mkdirSync('public' + ruta, { recursive: true });
  fs.writeFileSync(`public${ruta}index.html`, html);
}

const avance = p => Object.entries(p.progreso)
  .map(([f, n]) => `<label>${e(f)}: ${Number(n)} %<progress max="100" value="${Number(n)}"></progress></label>`).join('');

const rejilla = (h) => `<div class="rejilla">${d.proyectos.map(p => `
<a class="tarjeta" href="/${p.id}/">
${p.portada ? `<img class="portada" src="/${e(p.portada)}" alt="Portada de ${e(p.titulo)}" loading="lazy">` : '<span class="portada"></span>'}
<div><${h}>${e(p.titulo)}</${h}>${avance(p)}</div></a>`).join('')}</div>`;

pagina('/', 'ShineTranslations: traducciones de juegos al español', 'Parches de traducción al español hechos por fans: progreso, noticias y descargas de ShineTranslations.',
  `<h1 class="lema">${e(d.lema)}</h1><h2>Proyectos</h2>${rejilla('h3')}<h2>Noticias</h2>${d.noticias.map(n =>
    `<article><h3>${e(n.titulo)}</h3><p class="suave">${e(n.fecha)}</p><p>${e(n.texto)}</p></article>`).join('')}`,
  '', { '@type': 'WebSite' });

pagina('/proyectos/', 'Proyectos de traducción | ShineTranslations', 'Todos los juegos que ShineTranslations está traduciendo al español.',
  `<h1>Proyectos</h1>${rejilla('h2')}`, '', { '@type': 'CollectionPage' });

pagina('/equipo/', 'Equipo | ShineTranslations', 'Las personas que hacen las traducciones de ShineTranslations.',
  `<h1>Equipo</h1><ul>${d.equipo.map(m => `<li>${e(m.nombre)}: ${e(m.rol)}</li>`).join('')}</ul>`, '', { '@type': 'AboutPage' });

for (const p of d.proyectos) {
  pagina(`/${p.id}/`, `${p.titulo} en español | ShineTranslations`,
    `Parche de traducción al español de ${p.titulo} para ${p.descargas.map(x => x.plataforma).join(' y ')}. Progreso, descarga e instalación.`,
    `<h1>${e(p.titulo)} en español</h1><p>${e(p.descripcion)}</p>${avance(p)}
<h2>Descargas</h2><p>${p.descargas.map(x => x.url
      ? `<a class="boton" href="${e(x.url)}">Descargar para ${e(x.plataforma)}</a>`
      : `<span class="boton pendiente">${e(x.plataforma)}: próximamente</span>`).join('')}</p>
<h2>Cómo instalarlo</h2><ol>${p.instrucciones.map(i => `<li>${e(i)}</li>`).join('')}</ol>`,
    p.portada, { '@type': 'CreativeWork' });
}

fs.writeFileSync('public/404.html', '<!doctype html><meta charset="utf-8"><title>Página no encontrada</title><p>Esta página no existe. <a href="/">Volver al inicio</a></p>');
fs.writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${WEB}/sitemap.xml\n`);
fs.writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(u => `<url><loc>${u}</loc></url>`).join('')}</urlset>`);
