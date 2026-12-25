const vista = document.getElementById('vista');
let datos;

const el = (tag, props = {}, ...hijos) => {
  const nodo = Object.assign(document.createElement(tag), props);
  nodo.append(...hijos);
  return nodo;
};

const portada = p => p.portada
  ? el('img', { className: 'portada', src: p.portada, alt: '' })
  : el('span', { className: 'portada' });

const avance = p => Object.entries(p.progreso).map(([fase, n]) =>
  el('label', {}, `${fase}: ${n} %`, el('progress', { max: 100, value: n })));

const rejilla = () => el('div', { className: 'rejilla' }, ...datos.proyectos.map(p =>
  el('a', { className: 'tarjeta', href: `#${p.id}` }, portada(p),
    el('div', {}, el('h3', {}, p.titulo), ...avance(p)))));

const ficha = p => [
  el('h1', {}, p.titulo),
  el('p', {}, p.descripcion),
  ...avance(p),
  el('h2', {}, 'Descargas'),
  el('p', {}, ...p.descargas.map(d => d.url
    ? el('a', { className: 'boton', href: d.url }, `Descargar para ${d.plataforma}`)
    : el('span', { className: 'boton suave', style: 'background:var(--panel)' }, `${d.plataforma}: próximamente`))),
  el('h2', {}, 'Cómo instalarlo'),
  el('ol', {}, ...p.instrucciones.map(i => el('li', {}, i)))
];

function pintar() {
  const ruta = location.hash.slice(1);
  const proyecto = datos.proyectos.find(p => p.id === ruta);
  let contenido;
  if (proyecto) contenido = ficha(proyecto);
  else if (ruta === 'proyectos') contenido = [el('h1', {}, 'Proyectos'), rejilla()];
  else if (ruta === 'equipo') contenido = [el('h1', {}, 'Equipo'),
    el('ul', {}, ...datos.equipo.map(m => el('li', {}, `${m.nombre}: ${m.rol}`)))];
  else contenido = [
    el('h1', { className: 'lema' }, datos.lema),
    el('h2', {}, 'Proyectos'), rejilla(),
    el('h2', {}, 'Noticias'),
    ...datos.noticias.map(n => el('article', {}, el('h3', {}, n.titulo),
      el('p', { className: 'suave' }, n.fecha), el('p', {}, n.texto)))
  ];
  vista.replaceChildren(...contenido);
  scrollTo(0, 0);
}

fetch('parches.json')
  .then(r => r.json())
  .then(d => { datos = d; addEventListener('hashchange', pintar); pintar(); })
  .catch(() => { vista.textContent = 'No se ha podido cargar la web. Revisa las comas y comillas de parches.json.'; });
