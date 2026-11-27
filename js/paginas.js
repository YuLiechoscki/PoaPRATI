'use strict';

const catalogUrl = (params = {}) => 'eventos.html' + (Object.keys(params).length ? '?' + new URLSearchParams(params) : '');
const orlaCredit = 'https://commons.wikimedia.org/wiki/File:Orla_Moacyr_Scliar_(EDE9587).jpg';
const cityPhoto = 'assets/images/porto-alegre/orla.webp';
const logo = '<a href="index.html" class="brand"><img src="assets/images/logo.png" width="420" height="273" alt="POA PRA TI"></a>';
const nav = [
  ['index.html', 'Início'], ['eventos.html', 'Explorar'], ['index.html#categorias', 'Categorias'],
  ['mapa.html', 'Mapa'], ['favoritos.html', 'Favoritos'], ['sobre.html', 'Sobre']
];
const link = (url, label, kind = 'primary') => `<a class="button ${kind}" href="${escapeHtml(url)}">${label}</a>`;
const external = (url, label, kind = 'outline') => `<a class="button ${kind}" href="${escapeHtml(url)}" target="_blank" rel="noopener">${label}</a>`;
const searchField = (id = 'search') => `<label class="field" for="${id}"><span>O que você quer fazer?</span><input id="${id}" name="q" type="search" placeholder="Evento, bairro ou atividade"></label>`;

function shell(name, title, description, body, image = cityPhoto, schema = null) {
  const metadata = escapeHtml(description);
  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${escapeHtml(title)} | POA PRA TI</title>
  <meta name="description" content="${metadata}">
  <meta name="theme-color" content="#075b50">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:site_name" content="POA PRA TI">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${metadata}">
  <meta property="og:image" content="${image}">
  <link rel="icon" href="assets/images/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="css/variables.css">
  <link rel="stylesheet" href="css/global.css">
  <link rel="stylesheet" href="css/pages.css">
  ${schema ? `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>` : ''}
  ${['data','icons','utils','filters','calendar','main'].map(script => `<script src="js/${script}.js" defer></script>`).join('\n  ')}
</head>
<body>
<a class="skip" href="#conteudo">Pular ao conteúdo</a>
<header class="site-header">
  <div class="container header-inner">
    ${logo}
    <span class="header-place">${icon('pin')} Porto Alegre, RS</span>
    <button class="icon-button menu-toggle" type="button" aria-controls="primary-nav" aria-expanded="false" aria-label="Abrir menu">${icon('menu')}</button>
    <nav class="nav" id="primary-nav" aria-label="Menu principal">
      ${nav.map(([url,label]) => `<a href="${url}"${name === url ? ' aria-current="page"' : ''}>${label === 'Favoritos' ? icon('heart') + ' ' : ''}${label}${label === 'Favoritos' ? ' <span class="count" data-count>0</span>' : ''}</a>`).join('\n      ')}
    </nav>
  </div>
</header>
<main id="conteudo" tabindex="-1">${body}</main>
<footer class="site-footer">
  <div class="container footer-inner">
    <div>${logo}<p>Projeto acadêmico independente para descobrir eventos e experiências no Rio Grande do Sul.</p></div>
    <nav aria-label="Exploração"><h2>Explore</h2><a href="eventos.html">Todos os eventos</a><a href="eventos.html?price=free">Atividades gratuitas</a><a href="mapa.html">Mapa de eventos</a></nav>
    <nav aria-label="Projeto"><h2>POA PRA TI</h2><a href="sobre.html">Sobre o projeto</a><a href="sobre.html#creditos">Fontes e créditos</a><a href="favoritos.html">Seus favoritos</a></nav>
  </div>
  <div class="footer-end"><div class="container">© 2026 POA PRA TI · Projeto acadêmico</div></div>
</footer>
<div id="toast" class="toast" role="status" aria-live="polite"></div>
<dialog id="calendar-dialog" aria-labelledby="calendar-title">
  <h2 id="calendar-title">Adicionar ao calendário</h2>
  <form>
    <label class="field">Escolha a data<select name="session"></select></label>
    <p class="muted">Importe o arquivo no seu calendário para criar lembretes.</p>
    <div class="actions"><button class="button primary">Baixar arquivo .ics</button><button type="button" class="button ghost" data-action="close">Fechar</button></div>
  </form>
</dialog>
<dialog id="share-dialog" aria-labelledby="share-title">
  <h2 id="share-title">Compartilhar evento</h2>
  <label class="field">Copie o link abaixo<input type="url" readonly></label>
  <button type="button" class="button primary" data-action="close">Fechar</button>
</dialog>
<noscript><p class="container">Ative o JavaScript para usar filtros interativos, favoritos, mapa e calendário. Os eventos e as fontes continuam acessíveis.</p></noscript>
</body>
</html>`;
}

function pageHeading(title, text) {
  return `<header class="page-heading"><h1>${title}</h1><p class="muted">${text}</p></header>`;
}

function sectionHeader(title, text, url, label) {
  return `<div class="section-heading"><div><h2>${title}</h2>${text ? `<p class="muted">${text}</p>` : ''}</div>${url ? `<a class="section-link" href="${escapeHtml(url)}">${label}</a>` : ''}</div>`;
}

function eventSection(id, title, text, items, url, label) {
  return `<section class="container section" data-reveal>${sectionHeader(title, text, url, label)}
    <div class="event-grid" id="${id}">${items.map(event => card(event)).join('')}</div></section>`;
}

const localEvents = events.filter(event => event.city === 'Porto Alegre');
const outside = eventById(8);
const categoryLinks = [
  ['Shows','music'], ['Cultura','culture'], ['Tecnologia','tech'], ['Esportes','sports'],
  ['Cursos e oficinas','study'], ['Gastronomia','food'], ['Lazer','tree'], ['Gratuitos','ticket']
];
const shortcuts = [
  ['Hoje', {date:'today'}, 'calendar'], ['Amanhã',{date:'tomorrow'},'calendar'],
  ['Neste fim de semana',{date:'weekend'},'calendar'], ['Gratuitos',{price:'free'},'ticket'],
  ['Até R$ 50',{price:'50'},'ticket'], ['Janeiro de 2027',{date:'jan'},'calendar']
];
const home = `
<section class="hero hero-shell">
  <img class="hero-photo" src="${cityPhoto}" alt="Orla Moacyr Scliar junto ao Guaíba no fim da tarde" width="1500" height="1000" fetchpriority="high">
  <div class="hero-shade"></div>
  <a class="photo-credit" href="${orlaCredit}">Orla do Guaíba · Ederson Nunes/CMPA</a>
  <div class="container hero-inner">
    <h1>Porto Alegre <span>tem muito pra viver.</span></h1>
    <p>Descubra eventos, experiências e novos lugares para aproveitar a cidade no seu tempo e no seu bolso.</p>
    <div class="actions">${link('eventos.html','Explorar eventos','secondary')}${link('eventos.html?price=free','Ver atividades gratuitas','outline')}</div>
  </div>
</section>
<section class="container home-search" aria-labelledby="home-search-title">
  <div class="search-box">
    <h2 id="home-search-title">Encontre o seu próximo rolê</h2>
    <form action="eventos.html" class="search-form" role="search">
      ${searchField()}${selectField('category','Categoria',{placeholder:'Todas'})}${selectField('date','Quando?',{short:true})}${selectField('region','Localização')}${selectField('price','Quanto gastar?',{placeholder:'Todos'})}
      <button class="button primary">${icon('search')} Buscar eventos</button>
    </form>
    <nav class="chips" aria-label="Atalhos de pesquisa">${shortcuts.map(([name,params,pictogram]) => `<a class="chip" href="${escapeHtml(catalogUrl(params))}">${icon(pictogram)}${name}</a>`).join('')}</nav>
  </div>
</section>
<section class="container categories-section" id="categorias" aria-labelledby="category-title">
  <div class="section-heading"><h2 id="category-title">Encontre a sua próxima experiência.</h2></div>
  <nav class="categories" aria-label="Categorias de eventos">${categoryLinks.map(([name,pictogram]) => `<a class="category" href="${escapeHtml(catalogUrl(name === 'Gratuitos' ? {price:'free'} : {category:name}))}"><span>${icon(pictogram)}</span>${name}</a>`).join('')}</nav>
</section>
${eventSection('home-highlights', 'O que está acontecendo em POA', 'Descubra as próximas experiências e aproveite a cidade.', localEvents.filter(event => event.featured), 'eventos.html', 'Ver todos os eventos')}
${eventSection('home-free', 'Diversão que cabe no seu bolso.', 'Atividades com entrada gratuita em Porto Alegre.', localEvents.filter(event => event.price.isFree).slice(0,3), 'eventos.html?price=free', 'Ver gratuitos')}
${eventSection('home-tech', 'Conecte-se com o futuro.', 'Palestras, oficinas e encontros de tecnologia.', localEvents.filter(event => event.categories.includes('Tecnologia')), catalogUrl({category:'Tecnologia'}), 'Ver tecnologia')}
${eventSection('home-culture', 'Cultura e entretenimento', '', localEvents.filter(event => event.categories.includes('Cultura')).slice(0,3), catalogUrl({category:'Cultura'}), 'Ver cultura')}
<section class="container section home-map"><div><h2>Tem muita coisa acontecendo perto de você.</h2><p>Explore os locais dos eventos e veja como chegar.</p>${link('mapa.html',icon('map') + ' Explorar no mapa','secondary')}</div><img class="home-map-art" src="${cityPhoto}" alt="Passarela da Orla do Guaíba" loading="lazy" width="1500" height="1000"></section>
<section class="container section" data-reveal>${sectionHeader('Além de POA','Grandes experiências também esperam por você além da capital.')}
  <article class="festival-feature">
    <div class="card-media">${eventImage(outside)}${favoriteButton(outside)}</div>
    <div class="card-content"><span class="badge warm">Litoral Norte</span><h3>${outside.title}</h3>
      <p>${icon('calendar')} ${dateRangeLabel(outside)} de 2027 · ${outside.city}, RS</p><p>${priceLabel(outside)}</p>
      <div class="actions">${link(outside.detailPage,'Ver detalhes','secondary')}</div>
    </div>
  </article>
</section>`;
writePage('index.html', shell('index.html','Porto Alegre tem muito pra viver','Descubra eventos, experiências e novos lugares em Porto Alegre no seu tempo e no seu bolso.',home));

const catalog = `<div class="container">
  ${pageHeading('Explore eventos', 'Encontre atividades por data, bairro, categoria e orçamento.')}
  <form id="catalog-form" class="catalog-form" role="search">
    <div class="catalog-search">${searchField('catalog-search')}<button class="button primary">${icon('search')} Buscar</button></div>
    <details open>
      <summary>Filtros e ordenação</summary>
      <div class="filter-grid">${selectField('category','Categoria')}${selectField('date','Data')}${selectField('region','Região')}${selectField('neighborhood','Bairro')}${selectField('price','Preço')}${selectField('order','Ordenar por')}</div>
      <div id="custom-dates" hidden><label class="field">De<input name="from" type="date" disabled></label><label class="field">Até<input name="to" type="date" disabled></label></div>
    </details>
  </form>
  <div class="result-toolbar"><p id="results-count" role="status">${localEvents.length} eventos encontrados</p><button class="button ghost" id="clear-filters" type="button">Limpar filtros</button></div>
  <div id="catalog-results" class="event-grid">${localEvents.map(event => card(event)).join('')}</div>
  <div class="empty" id="catalog-empty" hidden><p>Nenhum evento encontrado com esses filtros.</p><button class="button outline" id="empty-clear" type="button">Limpar filtros</button></div>
</div>`;
writePage('eventos.html', shell('eventos.html','Explorar eventos','Pesquise e filtre eventos em Porto Alegre e no Rio Grande do Sul.',catalog));

const favorites = `<div class="container">
  ${pageHeading('Seus favoritos', 'Volte aos eventos salvos e organize seu calendário.')}
  <label class="field saved-search">Pesquisar nos favoritos<input id="favorites-search" type="search" placeholder="Nome, bairro ou categoria"></label>
  <div class="result-toolbar"><p id="favorites-count" role="status">0 eventos salvos</p></div>
  <div id="favorites-results" class="event-grid"></div>
  <div id="favorites-empty" class="empty"><p>Suas próximas experiências começam aqui. Salve os eventos que deseja aproveitar.</p>${link('eventos.html','Explorar eventos')}</div>
</div>`;
writePage('favoritos.html', shell('favoritos.html','Favoritos','Veja seus eventos salvos e coloque as próximas experiências no calendário.',favorites));

const map = `<div class="container">
  ${pageHeading('Mapa de eventos', 'Escolha um evento para ver onde ele acontece e abrir a rota.')}
  <div class="map-layout">
    <div class="map-canvas">
      <iframe id="map-frame" title="Mapa do local selecionado" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      <section class="map-panel" id="map-panel" aria-live="polite"><h2>Selecione um evento</h2></section>
    </div>
    <aside class="map-listing">
      <label class="field">Região<select id="map-region"><option>Porto Alegre</option><option>Litoral Norte</option><option value="all">Todas as regiões</option></select></label>
      <ul class="map-list" id="map-list">${events.map(event => `<li><a href="${event.detailPage}">${escapeHtml(event.title)}</a></li>`).join('')}</ul>
    </aside>
  </div>
</div>`;
writePage('mapa.html', shell('mapa.html','Mapa de eventos','Explore os locais dos eventos e consulte rotas para Porto Alegre e o Litoral Norte.',map));

const about = `<div class="container">
  ${pageHeading('Sobre o POA PRA TI', 'Um guia acadêmico independente para descobrir o que acontece em Porto Alegre.')}
  <article class="prose">
    <h2>Da busca ao próximo passeio</h2>
    <p>Quem estuda, trabalha e se desloca de transporte público tem pouco tempo para procurar atividades em várias redes sociais. O POA PRA TI reúne opções em um catálogo que dá para filtrar pela agenda, pelo bairro e pelo orçamento.</p>
    <p>O projeto nasceu de uma atividade de desenvolvimento de sistemas. A proposta usa HTML, CSS, JavaScript, SVG e armazenamento local para salvar favoritos sem cadastro.</p>
    <h2>Como a agenda é atualizada</h2>
    <p>A curadoria consulta os organizadores e as plataformas de ingresso. Cada evento tem sua fonte e a data da consulta. Consulte a organização para confirmar horários, valores e acesso antes de sair.</p>
    <h2 id="creditos">Fontes e créditos</h2>
    <p>O logotipo foi fornecido no material acadêmico. A fotografia da Orla Moacyr Scliar é de Ederson Nunes/CMPA, com uso permitido mediante atribuição. As imagens dos eventos são ilustrativas e vêm do Unsplash.</p>
    <p><a href="${orlaCredit}">Fotografia da Orla no Wikimedia Commons</a> · <a href="https://unsplash.com/license">Licença do Unsplash</a> · <a href="SOURCES.md">Referências e créditos completos</a></p>
    <ul>${events.map(event => `<li><a href="${event.detailPage}">${escapeHtml(event.title)}</a></li>`).join('')}</ul>
  </article>
</div>`;
writePage('sobre.html', shell('sobre.html','Sobre o projeto','Conheça a origem acadêmica, a curadoria e os créditos do POA PRA TI.',about));

function scheduleLabel(event) {
  if (event.timeNote) return event.timeNote;
  if (event.weekly) {
    const time = value => value.replace(':', 'h').replace(/h00$/, 'h');
    const { start, end, weekendStart } = event.weekly;
    return weekendStart
      ? `Ter.–sex. ${time(start)} às ${time(end)} · sáb.–dom. ${time(weekendStart)} às ${time(end)}`
      : `Ter.–dom., ${time(start)} às ${time(end)}`;
  }
  if (!event.schedules.length) return 'Consulte a programação oficial';
  return event.schedules.map(({start,end}) => start ? start.replace(':','h') + (end ? ' às ' + end.replace(':','h') : '') : 'Consulte a organização')
    .filter((value,index,list) => list.indexOf(value) === index).join(' · ');
}

function detailSchema(event) {
  const single = event.schedules.length === 1 ? event.schedules[0] : null;
  const timed = (date, time) => time ? date + 'T' + time + ':00-03:00' : date;
  return {
    '@context': 'https://schema.org', '@type': event.id === 4 ? 'ExhibitionEvent' : event.id === 8 ? 'Festival' : 'Event',
    name: event.title, description: event.description,
    startDate: timed(event.startDate, single?.start),
    ...(single?.start && !single.end ? {} : {endDate: timed(event.endDate, single?.end)}),
    eventStatus: 'https://schema.org/EventScheduled',
    location: {'@type':'Place',name:event.venue,address:{'@type':'PostalAddress',streetAddress:event.address ?? undefined,addressLocality:event.city,addressRegion:'RS',addressCountry:'BR'}},
    ...(event.organizer ? {organizer:{'@type':'Organization',name:event.organizer}} : {}),
    ...(event.price.isFree ? {isAccessibleForFree:true} : {})
  };
}

function detail(event) {
  const rows = [
    ['calendar','Data',dateRangeLabel(event)],
    ['clock','Horário',scheduleLabel(event)],
    ['pin','Local',mapQuery(event)],
    ['ticket','Preço',priceLabel(event)],
    ['grid','Categorias',event.categories.join(' · ')],
    ['culture','Organização',event.organizer || 'Consulte a página oficial']
  ];
  const related = events.filter(item => item.id !== event.id && item.city === 'Porto Alegre')
    .map(item => ({item, score: item.categories.filter(category => event.categories.includes(category)).length * 2 + Number(item.price.isFree === event.price.isFree)}))
    .sort((a,b) => b.score - a.score).slice(0,3).map(({item}) => item);
  const sources = [...new Set([event.sourceUrl, ...event.additionalSources, event.registrationUrl].filter(Boolean))];
  return `<div class="container">
    <nav aria-label="Localização nesta página"><ol class="breadcrumb"><li><a href="index.html">Início</a></li><li aria-hidden="true">${icon('chevron')}</li><li><a href="${event.id === 8 ? 'eventos.html?region=Litoral+Norte' : 'eventos.html'}">Eventos</a></li><li aria-hidden="true">${icon('chevron')}</li><li aria-current="page">${escapeHtml(event.title)}</li></ol></nav>
    <figure class="card-media detail-media">${eventImage(event,true)}</figure>
    <div class="detail-grid">
      <article class="detail-main">
        <div class="actions"><span class="badge ${event.id === 8 ? 'warm' : ''}">${event.id === 8 ? 'Festival · Litoral Norte' : event.categories[0]}</span><span class="badge neutral" data-event-status="${event.id}">${state(event)}</span></div>
        <h1>${escapeHtml(event.title)}</h1>
        <div class="actions">${favoriteButton(event)}<button class="button outline" type="button" data-action="share" data-id="${event.id}">${icon('share')} Compartilhar</button><button class="button outline" type="button" data-action="calendar" data-id="${event.id}">${icon('calendar')} Adicionar ao calendário</button></div>
        ${event.id === 8 ? `<section class="countdown" id="countdown" data-event="8"><h2>Contagem regressiva</h2><p>Até o início do dia 29 de janeiro, no horário de Brasília. Consulte a organização para a abertura dos portões.</p><div class="countdown-grid">${['Dias','Horas','Minutos','Segundos'].map(label => `<div><strong data-time>–</strong><span>${label}</span></div>`).join('')}</div></section>` : ''}
        <section><h2>Sobre o evento</h2><p>${escapeHtml(event.description)}</p></section>
        <section><h2>Entrada e inscrições</h2><p>${escapeHtml(event.access)}</p>${event.tickets ? `<p>${escapeHtml(event.tickets)}</p>` : ''}${event.classification ? `<p><strong>Classificação indicativa</strong> · ${escapeHtml(event.classification)}</p>` : ''}</section>
        ${event.program ? `<section><h2>Programação</h2><p>${escapeHtml(event.program)}</p><p><a href="https://planetaatlantida.com.br/line-up">Ver a lista oficial de atrações</a></p></section>` : ''}
        <section><h2>Como chegar</h2><p>${escapeHtml(mapQuery(event))}</p>${event.transport ? `<p>${escapeHtml(event.transport)}</p>` : ''}<p class="actions">${link('mapa.html?evento=' + event.id,icon('map') + ' Ver localização','outline')}${external(mapUrl(event),'Como chegar')}</p></section>
        <section><h2>Fontes</h2><p>Última verificação em ${event.lastVerified.split('-').reverse().join('/')}. Datas, horários e valores podem sofrer alterações. Consulte a organização antes de comparecer.</p>
          <ul class="detail-source">${sources.map(url => `<li><a href="${escapeHtml(url)}" target="_blank" rel="noopener">${new URL(url).hostname.replace(/^www\./,'')}</a></li>`).join('')}</ul>
        </section>
      </article>
      <aside class="detail-info" aria-labelledby="info-title">
        <h2 id="info-title">Informações rápidas</h2>
        <dl>${rows.map(([pictogram,label,value]) => `<div><dt>${icon(pictogram)}${label}</dt><dd>${escapeHtml(value)}</dd></div>`).join('')}</dl>
        ${event.registrationUrl ? external(event.registrationUrl,event.registrationLabel,'primary') : ''}
        ${external(event.sourceUrl,'Consultar página oficial')}
      </aside>
    </div>
  </div>${eventSection('related','Você também pode gostar','',related,'eventos.html','Explorar eventos')}`;
}

for (const event of events) {
  writePage(event.detailPage, shell(event.detailPage,event.title,event.description,detail(event),`assets/images/eventos/${event.image}.webp`,detailSchema(event)));
}

const notFound = `<div class="container">${pageHeading('Página não encontrada', 'O endereço pode ter mudado. Volte ao início ou explore o catálogo.') }<div class="actions">${link('index.html','Voltar ao início')}${link('eventos.html','Explorar eventos','outline')}</div></div>`;
writePage('404.html', shell('404.html','Página não encontrada','Volte à página inicial ou explore a agenda de eventos.',notFound));
