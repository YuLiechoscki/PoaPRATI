'use strict';

const zone = 'America/Sao_Paulo';
const dateFormat = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const localFormat = new Intl.DateTimeFormat('sv-SE', { dateStyle: 'short', timeStyle: 'medium', timeZone: zone });
const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const dayMs = 86400000;
const eventById = id => events.find(event => event.id === Number(id));
const normalize = value => String(value ?? '').normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
const dateAtUtc = value => new Date(value + 'T00:00:00Z');
const dateLabel = value => dateFormat.format(dateAtUtc(value)).replace('.', '');
const shift = (value, days) => new Date(dateAtUtc(value).getTime() + days * dayMs).toISOString().slice(0, 10);
const dayOfWeek = date => dateAtUtc(date).getUTCDay();
const localNow = (now = new Date()) => localFormat.format(now);
const dateToday = () => localNow().slice(0, 10);

function occurrenceList(event) {
  if (event.schedules.length) return event.schedules;
  const dates = [];
  for (let date = event.startDate; date <= event.endDate; date = shift(date, 1)) {
    const weekday = dayOfWeek(date);
    if (event.weekly && !event.weekly.days.includes(weekday)) continue;
    const weekend = weekday === 0 || weekday === 6;
    dates.push({
      date,
      start: (weekend && event.weekly?.weekendStart) || event.weekly?.start || null,
      end: event.weekly?.end || null
    });
  }
  return dates;
}

function state(event, date = new Date()) {
  if (event.status === 'cancelled') return 'Cancelado';
  if (event.status === 'postponed') return 'Adiado';
  const [today, time] = localNow(date).split(' ');
  const timeOfDay = time.slice(0, 5);
  const sessions = occurrenceList(event);
  const hasFuture = sessions.some(session => session.date > today || (session.date === today && session.start > timeOfDay));
  const active = sessions.some(session => session.date === today && (!session.start || session.start <= timeOfDay) && (!session.end || session.end > timeOfDay));
  if (active) return 'Em andamento';
  return hasFuture ? 'Próximo' : 'Encerrado';
}

function dateRangeLabel(event) {
  if (event.startDate === event.endDate) return dateLabel(event.startDate);
  const from = dateLabel(event.startDate);
  const to = dateLabel(event.endDate);
  if (event.schedules.length > 1 && event.startDate.slice(0, 7) === event.endDate.slice(0, 7)) {
    return event.schedules.map(item => Number(item.date.slice(-2))).join(' e ') + ' de ' + to.split(' de ').at(-1);
  }
  return from + ' – ' + to;
}

function priceLabel(event) {
  if (event.price.isFree) return 'Gratuito';
  if (event.price.minimum !== null) return 'A partir de ' + currency.format(event.price.minimum) + (event.price.feesIncluded === false ? ' + taxas' : '');
  return event.price.isFree === false ? 'Pago · consulte o lote' : 'Consulte o valor';
}

function mapQuery(event) {
  return [event.venue, event.address, event.city, 'RS'].filter(Boolean).join(', ');
}

function mapUrl(event) {
  return 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(mapQuery(event));
}

function favoriteButton(event) {
  return `<button type="button" class="favorite icon-button" data-action="favorite" data-id="${event.id}" aria-label="Salvar ${escapeHtml(event.title)}" aria-pressed="false">${icon('heart')}</button>`;
}

function eventImage(event, eager = false) {
  return `<img src="assets/images/eventos/${event.image}.webp" width="1200" height="800" alt="" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"><span class="card-illustration">Imagem ilustrativa</span>`;
}

function card(event, savedActions = false) {
  const status = state(event);
  const tag = event.region === 'Litoral Norte' ? event.region : event.categories[0];
  return `<article class="card">
    <div class="card-media">${eventImage(event)}<span class="badge">${tag}</span>${favoriteButton(event)}</div>
    <div class="card-content">
      <p class="card-meta date">${icon('calendar')} ${dateRangeLabel(event)}</p>
      <h3><a href="${event.detailPage}">${escapeHtml(event.title)}</a></h3>
      <p class="card-meta">${icon('pin')} <span>${escapeHtml(event.venue)} · ${event.city}</span></p>
      ${status !== 'Próximo' ? `<span class="badge neutral">${status}</span>` : ''}
    </div>
    <div class="card-foot"><strong>${priceLabel(event)}</strong><a href="${event.detailPage}" aria-label="Ver detalhes de ${escapeHtml(event.title)}">Ver detalhes</a></div>
    ${savedActions ? `<div class="card-foot"><button class="button ghost" type="button" data-action="calendar" data-id="${event.id}">${icon('calendar')} Calendário</button><button class="button ghost" type="button" data-action="share" data-id="${event.id}">${icon('share')} Compartilhar</button></div>` : ''}
  </article>`;
}
