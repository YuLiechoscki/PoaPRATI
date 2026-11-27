'use strict';

const favoritesKey = 'poa-pra-ti:favorites:v1';
let sessionFavorites;
let toastTimeout;

function getFavorites() {
  if (sessionFavorites) return sessionFavorites;
  try {
    const parsed = JSON.parse(localStorage.getItem(favoritesKey) || '[]');
    return new Set(Array.isArray(parsed) ? parsed.map(Number).filter(id => eventById(id)) : []);
  } catch {
    return new Set();
  }
}

function syncFavorites() {
  const saved = getFavorites();
  document.querySelectorAll('[data-count]').forEach(count => { count.textContent = saved.size; });
  document.querySelectorAll('[data-action="favorite"]').forEach(button => {
    const event = eventById(button.dataset.id);
    const selected = saved.has(event.id);
    button.setAttribute('aria-pressed', selected);
    button.setAttribute('aria-label', (selected ? 'Remover dos favoritos: ' : 'Salvar: ') + event.title);
  });
}

function toast(message) {
  const node = document.querySelector('#toast');
  clearTimeout(toastTimeout);
  node.textContent = message;
  toastTimeout = setTimeout(() => { node.textContent = ''; }, 3500);
}

function toggleFavorite(id) {
  const saved = getFavorites();
  const wasSaved = saved.delete(id);
  if (!wasSaved) saved.add(id);
  try {
    localStorage.setItem(favoritesKey, JSON.stringify([...saved]));
  } catch {
    sessionFavorites = saved;
  }
  syncFavorites();
  document.dispatchEvent(new Event('favorites-change'));
  toast(sessionFavorites ? 'Favoritos atualizados nesta página. O armazenamento local está indisponível.' : wasSaved ? 'Evento removido dos favoritos.' : 'Evento adicionado aos favoritos.');
}

async function share(event) {
  const url = new URL(event.detailPage, location.href).href;
  if (navigator.share) {
    try {
      await navigator.share({ title: event.title, url });
      return;
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    toast('Link copiado.');
  } catch {
    const dialog = document.querySelector('#share-dialog');
    const field = dialog.querySelector('input');
    field.value = url;
    dialog.showModal();
    field.select();
  }
}

function openCalendar(event) {
  const dialog = document.querySelector('#calendar-dialog');
  const list = dialog.querySelector('select');
  const sessions = occurrenceList(event);
  const today = dateToday();
  const future = sessions.filter(item => item.date >= today);
  const available = future.length ? future : sessions;
  list.replaceChildren();
  if (available.length > 1 && !event.weekly) list.add(new Option('Todas as datas', 'all'));
  available.forEach((session, index) => list.add(new Option(
    dateLabel(session.date) + ' · ' + (session.start ? session.start.replace(':', 'h') : 'dia inteiro, horário a consultar'),
    index
  )));
  dialog.querySelector('form').onsubmit = submit => {
    submit.preventDefault();
    const selection = list.value === 'all' ? available : [available[Number(list.value)]];
    downloadCalendar(event, selection);
    dialog.close();
    toast('Calendário preparado.');
  };
  dialog.showModal();
}

const navToggle = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('#primary-nav');

function setMenu(open) {
  primaryNav.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', open);
  navToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  navToggle.innerHTML = icon(open ? 'close' : 'menu');
}

navToggle.addEventListener('click', () => setMenu(navToggle.getAttribute('aria-expanded') !== 'true'));
primaryNav.addEventListener('click', click => {
  if (click.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', key => {
  if (key.key === 'Escape' && primaryNav.classList.contains('open')) {
    setMenu(false);
    navToggle.focus();
  }
});

document.addEventListener('click', click => {
  const button = click.target.closest('[data-action]');
  if (!button) return;
  const event = eventById(button.dataset.id);
  if (button.dataset.action === 'close') button.closest('dialog').close();
  if (!event) return;
  switch (button.dataset.action) {
    case 'favorite': toggleFavorite(event.id); break;
    case 'share': void share(event); break;
    case 'calendar': openCalendar(event); break;
  }
});

window.addEventListener('storage', change => {
  if (change.key === favoritesKey || change.key === null) {
    sessionFavorites = undefined;
    syncFavorites();
    document.dispatchEvent(new Event('favorites-change'));
  }
});

function setupCatalog() {
  const form = document.querySelector('#catalog-form');
  if (!form) return;
  const grid = document.querySelector('#catalog-results');
  const count = document.querySelector('#results-count');
  const custom = document.querySelector('#custom-dates');
  const clean = document.querySelector('#clear-filters');
  let debounce;
  const filterPanel = form.querySelector('details');
  const active = new URLSearchParams(location.search);
  filterPanel.open = matchMedia('(min-width: 760px)').matches ||
    [...active].some(([name, value]) => name !== 'q' && value && !(name === 'region' && value === 'Porto Alegre'));

  function restore() {
    const params = new URLSearchParams(location.search);
    for (const input of form.elements) {
      if (!input.name) continue;
      const value = params.get(input.name) ?? (input.name === 'region' ? 'Porto Alegre' : '');
      input.value = input instanceof HTMLSelectElement && ![...input.options].some(option => option.value === value)
        ? input.options[0].value : value;
    }
    render(false);
  }

  function render(updateUrl) {
    const isCustom = form.elements.date.value === 'custom';
    custom.hidden = !isCustom;
    custom.querySelectorAll('input').forEach(input => { input.disabled = !isCustom; });
    const params = new URLSearchParams();
    for (const [name, value] of new FormData(form)) {
      if (value.trim() && (name !== 'region' || value !== 'Porto Alegre')) params.set(name, value.trim());
    }
    const list = filterEvents(params);
    if (updateUrl) {
      const query = params.toString();
      history.replaceState(null, '', location.pathname + (query ? '?' + query : '') + location.hash);
    }
    count.textContent = list.length + (list.length === 1 ? ' evento encontrado' : ' eventos encontrados');
    grid.innerHTML = list.map(event => card(event)).join('');
    document.querySelector('#catalog-empty').hidden = list.length !== 0;
    syncFavorites();
  }

  function clearFilters() {
    clearTimeout(debounce);
    form.reset();
    render(true);
    toast('Filtros limpos.');
    form.elements.q.focus();
  }

  form.addEventListener('submit', submit => {
    submit.preventDefault();
    clearTimeout(debounce);
    render(true);
  });
  form.addEventListener('change', () => render(true));
  form.elements.q.addEventListener('input', () => {
    clearTimeout(debounce);
    debounce = setTimeout(() => render(true), 150);
  });
  clean.addEventListener('click', clearFilters);
  document.querySelector('#empty-clear').addEventListener('click', clearFilters);
  window.addEventListener('popstate', restore);
  restore();
}

function setupFavorites() {
  const grid = document.querySelector('#favorites-results');
  if (!grid) return;
  const input = document.querySelector('#favorites-search');
  const empty = document.querySelector('#favorites-empty');
  const count = document.querySelector('#favorites-count');
  function render() {
    const saved = getFavorites();
    const focused = grid.contains(document.activeElement);
    const list = filterEvents(new URLSearchParams({ q: input.value }), events.filter(event => saved.has(event.id)), 'all');
    grid.innerHTML = list.map(event => card(event, true)).join('');
    empty.hidden = list.length > 0;
    empty.querySelector('p').textContent = saved.size
      ? 'Nenhum favorito corresponde à pesquisa.'
      : 'Suas próximas experiências começam aqui. Salve os eventos que deseja aproveitar.';
    count.textContent = list.length + (list.length === 1 ? ' evento salvo' : ' eventos salvos');
    syncFavorites();
    if (focused) (grid.querySelector('.favorite') || input).focus();
  }
  input.addEventListener('input', render);
  document.addEventListener('favorites-change', render);
  render();
}

function setupMap() {
  const picker = document.querySelector('#map-region');
  if (!picker) return;
  const list = document.querySelector('#map-list');
  const panel = document.querySelector('#map-panel');
  const frame = document.querySelector('#map-frame');
  const starting = eventById(new URLSearchParams(location.search).get('evento'));
  if (starting) picker.value = starting.region;

  function select(event) {
    list.querySelectorAll('button').forEach(button => {
      button.setAttribute('aria-pressed', Number(button.dataset.mapId) === event.id);
    });
    frame.title = 'Mapa de ' + event.venue;
    frame.src = 'https://maps.google.com/maps?hl=pt-BR&output=embed&q=' + encodeURIComponent(mapQuery(event));
    history.replaceState(null, '', '?evento=' + event.id);
    panel.innerHTML = `<span class="badge">${event.region}</span><h2>${escapeHtml(event.title)}</h2>
      <p>${event.categories.join(' · ')}</p><p>${dateRangeLabel(event)} · ${priceLabel(event)}</p>
      <p class="muted">${escapeHtml(mapQuery(event))}</p>
      <div class="actions"><a class="button primary" href="${event.detailPage}">Ver detalhes</a>
      <a class="button outline" href="${mapUrl(event)}" target="_blank" rel="noopener">Como chegar</a></div>`;
  }

  function render(preferred) {
    const items = filterEvents(new URLSearchParams({region: picker.value}));
    list.innerHTML = items.map(event => `<li><button type="button" data-map-id="${event.id}" aria-pressed="false">${icon('pin')}<span><strong>${escapeHtml(event.title)}</strong><small>${escapeHtml(event.venue)} · ${event.region}</small></span></button></li>`).join('');
    select(preferred || items[0]);
  }
  list.addEventListener('click', click => {
    const button = click.target.closest('[data-map-id]');
    if (button) select(eventById(button.dataset.mapId));
  });
  picker.addEventListener('change', () => render());
  render(starting);
}

function setupCountdown() {
  const clock = document.querySelector('#countdown');
  if (!clock) return;
  const event = eventById(clock.dataset.event);
  const target = new Date(event.startDate + 'T00:00:00-03:00').getTime();
  const values = clock.querySelectorAll('[data-time]');
  const note = clock.querySelector('p');
  function update() {
    const seconds = Math.max(0, Math.ceil((target - Date.now()) / 1000));
    const remaining = [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];
    values.forEach((node, index) => { node.textContent = String(remaining[index]).padStart(2, '0'); });
    if (!seconds) {
      note.textContent = state(event) === 'Encerrado' ? 'O festival terminou.' : 'A primeira data do festival chegou. Consulte a programação para saber os horários.';
    }
    return seconds > 0;
  }
  if (update()) {
    const timer = setInterval(() => { if (!update()) clearInterval(timer); }, 1000);
  }
}

function setupHome() {
  const highlights = document.querySelector('#home-highlights');
  if (!highlights) return;
  const list = filterEvents(new URLSearchParams(), events).filter(event => ['Próximo', 'Em andamento'].includes(state(event)));
  const featured = list.filter(event => event.featured).slice(0, 3);
  const sections = [
    [highlights, featured.length ? featured : list.slice(0, 3)],
    [document.querySelector('#home-free'), list.filter(event => event.price.isFree).slice(0, 3)],
    [document.querySelector('#home-tech'), list.filter(event => event.categories.includes('Tecnologia')).slice(0, 3)],
    [document.querySelector('#home-culture'), list.filter(event => event.categories.includes('Cultura')).slice(0, 3)]
  ];
  for (const [node, items] of sections) {
    node.innerHTML = items.length ? items.map(event => card(event)).join('') : '<p class="empty">Sem eventos futuros nesta seleção. O catálogo preserva as edições anteriores.</p>';
  }
}

document.querySelectorAll('[data-event-status]').forEach(node => {
  node.textContent = state(eventById(node.dataset.eventStatus));
});
setupHome();
setupCatalog();
setupFavorites();
setupMap();
setupCountdown();
syncFavorites();

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.filter(entry => entry.isIntersecting).forEach(entry => {
      entry.target.classList.add('entered');
      observer.unobserve(entry.target);
    });
  });
  document.querySelectorAll('[data-reveal]').forEach(section => observer.observe(section));
}
