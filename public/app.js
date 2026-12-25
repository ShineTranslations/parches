const lista = document.getElementById('lista');
const buscar = document.getElementById('buscar');

const el = (tag, props = {}, ...hijos) => {
  const nodo = Object.assign(document.createElement(tag), props);
  nodo.append(...hijos);
  return nodo;
};

const ficha = p => el('article', {},
  p.portada
    ? el('img', { className: 'portada', src: p.portada, alt: `Portada de ${p.titulo}`, loading: 'lazy' })
    : el('div', { className: 'portada', ariaHidden: 'true' }, p.titulo[0]),
  el('div', {},
    el('h2', {}, p.titulo),
    el('p', {}, p.descripcion),
    el('p', { className: 'datos' }, `Versión ${p.version}, ${p.peso}`),
    el('a', { className: 'boton', href: p.url }, 'Descargar parche'),
    el('details', {}, el('summary', {}, 'Cómo instalarlo'),
      el('ol', {}, ...p.instrucciones.map(i => el('li', {}, i))))));

fetch('parches.json')
  .then(r => r.json())
  .then(parches => {
    const pintar = () => {
      const q = buscar.value.trim().toLowerCase();
      const vistos = parches.filter(p => p.titulo.toLowerCase().includes(q));
      lista.replaceChildren(...(vistos.length ? vistos.map(ficha) : [el('p', {}, 'No hay parches con ese nombre.')]));
    };
    buscar.addEventListener('input', pintar);
    pintar();
  })
  .catch(() => { lista.textContent = 'No se ha podido cargar el catálogo. Recarga la página.'; });
