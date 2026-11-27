'use strict';

const allCategories = ['Shows', 'Cultura', 'Tecnologia', 'Esportes', 'Cursos e oficinas', 'Gastronomia', 'Lazer', 'Música', 'Arte', 'Ciência', 'Festivais'];
const filterOptions = {
  category: [['', 'Todas as categorias'], ...allCategories.map(name => [name, name])],
  date: [['', 'Qualquer data'], ['today', 'Hoje'], ['tomorrow', 'Amanhã'], ['weekend', 'Neste fim de semana'], ['dec', 'Dezembro de 2026'], ['jan', 'Janeiro de 2027'], ['custom', 'Período personalizado']],
  region: [['Porto Alegre', 'Porto Alegre'], ['all', 'Todas as regiões'], ['Região Metropolitana', 'Região Metropolitana'], ['Litoral Norte', 'Litoral Norte'], ['Outras regiões do RS', 'Outras regiões do RS']],
  price: [['', 'Todos os valores'], ['free', 'Gratuitos'], ['50', 'Até R$ 50'], ['100', 'Até R$ 100'], ['150', 'Até R$ 150'], ['over', 'Acima de R$ 150'], ['unknown', 'Preço a consultar']],
  order: [['', 'Data mais próxima'], ['ascending', 'Menor preço'], ['descending', 'Maior preço'], ['az', 'Ordem alfabética']],
  neighborhood: [['', 'Todos os bairros'], ...[...new Set(events.map(event => event.neighborhood).filter(Boolean))].sort().map(name => [name, name])]
};

function selectField(name, label, { placeholder, short = false } = {}) {
  const values = short ? filterOptions[name].filter(([value]) => value !== 'custom') : filterOptions[name];
  return `<label class="field"><span>${label}</span><select name="${name}">${values.map(([value, text], index) => `<option value="${value}">${index === 0 && placeholder ? placeholder : text}</option>`).join('')}</select></label>`;
}

function dateBounds(params, today = dateToday()) {
  switch (params.get('date')) {
    case 'today': return [today, today];
    case 'tomorrow': return [shift(today, 1), shift(today, 1)];
    case 'weekend': {
      const weekday = dayOfWeek(today);
      return weekday === 0 ? [today, today] : [shift(today, 6 - weekday), shift(today, 7 - weekday)];
    }
    case 'dec': return ['2026-12-01', '2026-12-31'];
    case 'jan': return ['2027-01-01', '2027-01-31'];
    case 'custom': return [params.get('from') || '0000-01-01', params.get('to') || '9999-12-31'];
    default: return null;
  }
}

function matchesPrice(event, price) {
  const { minimum, isFree } = event.price;
  if (!price) return true;
  if (price === 'free') return isFree === true;
  if (price === 'unknown') return minimum === null;
  if (price === 'over') return minimum !== null && minimum > 150;
  return minimum !== null && minimum <= Number(price);
}

function nextDate(event, today) {
  const [, time] = localNow().split(' ');
  return occurrenceList(event).find(item => item.date > today ||
    (item.date === today && (!item.end || item.end > time.slice(0, 5))))?.date || '9999-12-31';
}

function filterEvents(params, source = events, defaultRegion = 'Porto Alegre', today = dateToday()) {
  const bounds = dateBounds(params, today);
  const tokens = normalize(params.get('q')).split(/\s+/).filter(Boolean);
  const region = params.get('region') || defaultRegion;
  const category = params.get('category');
  const neighborhood = params.get('neighborhood');
  const results = source.filter(event => {
    const searchable = normalize([event.title, event.description, event.categories.join(' '), event.city, event.region, event.neighborhood, event.venue, event.organizer, event.price.isFree ? 'gratuito grátis' : ''].join(' '));
    return tokens.every(token => searchable.includes(token)) &&
      (region === 'all' || event.region === region) &&
      (!category || event.categories.includes(category)) &&
      (!neighborhood || event.neighborhood === neighborhood) &&
      matchesPrice(event, params.get('price')) &&
      (!bounds || occurrenceList(event).some(item => item.date >= bounds[0] && item.date <= bounds[1]));
  });
  const order = params.get('order');
  return results.sort((a, b) => {
    if (order === 'az') return a.title.localeCompare(b.title, 'pt-BR');
    if (order === 'ascending' || order === 'descending') {
      const first = a.price.minimum;
      const second = b.price.minimum;
      if (first === null || second === null) return Number(first === null) - Number(second === null);
      if (first !== second) return order === 'ascending' ? first - second : second - first;
    }
    return nextDate(a, today).localeCompare(nextDate(b, today)) ||
      a.startDate.localeCompare(b.startDate) || a.id - b.id;
  });
}
