'use strict';

const municipal = 'https://www.prefeitura.poa.br/smc/noticias/confira-programacao-gratuita-completa-da-banda-municipal-para-o-fim-de-ano';
const planetario = 'https://www.sympla.com.br/evento/lgc/3657953';
const ai = 'https://aiday.institutocaldeira.org.br/';
const harmoniaAddress = 'Av. José Loureiro da Silva, 255';
const harmoniaSource = 'https://prefeitura.poa.br/smamus/parque-mauricio-sirotsky-sobrinho-harmonia';
const festival = 'https://uhuu.com/evento/rs/xangri-la/planeta-atlantida-2027-17025';
const events = [
  {
    id: 1, slug: 'piquenique-no-planetario', title: '5º Piquenique no Planetário da UFRGS',
    categories: ['Ciência', 'Cultura', 'Lazer', 'Cursos e oficinas'],
    startDate: '2026-12-06', schedules: [{ date: '2026-12-06', start: '14:00', end: '19:00' }],
    venue: 'Planetário da UFRGS', address: 'Av. Ipiranga, 2000', neighborhood: 'Santana',
    organizer: 'Planetário da UFRGS', minimum: 0, image: 'planetario',
    description: 'Uma tarde no gramado do Planetário, com oficinas, feira de expositores e atividades que aproximam o público da astronomia. Leve uma toalha para aproveitar o espaço ao ar livre.',
    access: 'A entrada no piquenique é gratuita. A sessão na cúpula das 14h30 tem inscrição própria. Consulte o Planetário para outros horários e disponibilidade.',
    registrationUrl: planetario, registrationLabel: 'Ver inscrição da sessão das 14h30',
    sourceUrl: 'https://destinopoa.com.br/evento/5o-piquenique-no-planetario/', featured: true
  },
  {
    id: 2, slug: 'encantos-de-natal', title: 'Porto Alegre Encantada: Encantos de Natal',
    categories: ['Cultura', 'Música', 'Lazer'],
    startDate: '2026-12-03', endDate: '2026-12-23', weekly: { days: [2,3,4,5,6,0], start: '17:00', end: '23:00' },
    venue: 'Parque Harmonia', address: harmoniaAddress, neighborhood: 'Praia de Belas', additionalSources: [harmoniaSource], organizer: 'Porto Alegre Encantada', minimum: 0, image: 'natal',
    description: 'Corais, feira natalina e o acendimento diário da árvore de luzes fazem parte da programação da área Encantos de Natal no Parque Harmonia.',
    access: 'A área Encantos de Natal tem acesso gratuito. As atrações da Vila da Harmonia ficam em uma área com ingresso pago.',
    sourceUrl: 'https://prefeitura.poa.br/gp/noticias/porto-alegre-encantada-tera-atracoes-ineditas-de-natal-e-festa-de-reveillon-no-harmonia', featured: true
  },
  {
    id: 3, slug: 'tdc-experience-2026', title: 'TDC Experience Porto Alegre 2026',
    categories: ['Tecnologia', 'Cursos e oficinas'],
    startDate: '2026-12-09', endDate: '2026-12-10',
    venue: 'Centro de Eventos BarraShoppingSul', address: 'Av. Diário de Notícias, 300', neighborhood: 'Cristal',
    additionalSources: ['https://www.barrashoppingsul.com.br/centro-de-eventos/'], organizer: 'The Developer’s Conference', image: 'tecnologia',
    description: 'Dois dias de palestras, trilhas e workshops sobre desenvolvimento de software, inteligência artificial, dados, qualidade e produto. A organização publica a agenda por trilha.',
    timeNote: 'Abertura em 09/12 às 9h e término em 10/12 às 20h, segundo a Sympla. Confira os horários de cada trilha.',
    access: 'A edição presencial oferece ingresso de um dia e passaporte, entre outras modalidades. O lote com desconto informado pela organização tinha prazo até 19/11. Consulte a Sympla para conferir valores e vagas atuais.',
    registrationUrl: 'https://www.sympla.com.br/evento/tdc-experience-porto-alegre-2026/3531744',
    registrationLabel: 'Ver modalidades e ingressos', sourceUrl: 'https://tdcxpoa.com.br/', featured: true
  },
  {
    id: 4, slug: 'rochelle-costi-tudo-e-rua', title: 'Rochelle Costi: Tudo é rua',
    categories: ['Arte', 'Cultura', 'Lazer'],
    startDate: '2026-09-12', endDate: '2027-01-31',
    weekly: { days: [2,3,4,5,6,0], start: '12:00', weekendStart: '10:00', end: '18:00' },
    venue: 'MAC RS · Sede 4º Distrito', address: 'Rua Comendador Azevedo, 256', neighborhood: 'Floresta',
    organizer: 'Museu de Arte Contemporânea do Rio Grande do Sul', minimum: 0, image: 'arte',
    description: 'A exposição reúne trabalhos em que a fotógrafa Rochelle Costi observa objetos, espaços e gestos do cotidiano. O recorte propõe rever detalhes urbanos que muitas vezes passam despercebidos.',
    access: 'Entrada gratuita. A visitação regular é de terça a sexta, das 12h às 18h, e de sábado a domingo, das 10h às 18h. Confirme a abertura em datas festivas antes de sair.',
    sourceUrl: 'https://acervo.macrs.rs.gov.br/exposicoes-macrs/rochelle-costi-tudo-e-rua/'
  },
  {
    id: 5, slug: 'ai-day-caldeira-2026', title: 'AI Day Caldeira 2026',
    categories: ['Tecnologia', 'Cursos e oficinas'],
    startDate: '2026-12-01', schedules: [{date:'2026-12-01', start:'18:00', end:null}],
    venue: 'Instituto Caldeira', address: 'Rua Frederico Mentz, 1606', neighborhood: 'Navegantes', organizer: 'Instituto Caldeira', image: 'ia',
    description: 'A terceira edição propõe colocar inteligência artificial em prática. A programação de workshops inclui agentes, criação e avaliação de assistentes e prototipagem.',
    access: 'Os workshops começam às 18h, segundo a Educação Executiva Caldeira. A inscrição em um workshop dá acesso ao evento. A página oficial anuncia R$ 390 para o workshop de Microsoft Copilot. Consulte valores das demais oficinas, pré-requisitos e vagas no portal de inscrição.',
    sourceUrl: ai, registrationUrl: 'https://app.aidaycaldeira.com.br/workshops', registrationLabel: 'Consultar inscrições dos workshops',
    transport: 'O guia do Instituto indica desembarque na estação Farrapos e caminhada até a Rua Frederico Mentz. Confirme o acesso específico do evento com a organização.',
    additionalSources: ['https://educacaoexecutiva.institutocaldeira.org/', 'https://guiadacomunidade.institutocaldeira.org.br/espacos']
  },
  {
    id: 6, slug: 'concerto-porto-alegre-encantada', title: 'Concerto Porto Alegre Encantada',
    categories: ['Música', 'Cultura', 'Shows'],
    startDate: '2026-12-12', endDate: '2026-12-20',
    schedules: [{date:'2026-12-12',start:'19:30',end:null},{date:'2026-12-20',start:'19:30',end:null}],
    venue: 'Parque Harmonia', address: harmoniaAddress, neighborhood: 'Praia de Belas', additionalSources: [harmoniaSource], organizer: 'Banda Municipal de Porto Alegre', minimum: 0, image: 'concerto',
    description: 'A Banda Municipal leva o repertório de fim de ano ao Harmonia em duas apresentações. A programação informa regência de Renato Dall Ago e participação da cantora Valentina Corrêa nos espetáculos natalinos.',
    access: 'Concerto gratuito. Consulte a Prefeitura para orientações de acesso ao parque.',
    sourceUrl: municipal
  },
  {
    id: 7, slug: 'concerto-premio-acorianos-2026', title: 'Concerto Prêmio Açorianos de Música 2026',
    categories: ['Música', 'Arte', 'Cultura', 'Shows'],
    startDate: '2026-12-29', schedules: [{date:'2026-12-29',start:'19:00',end:null}],
    venue: 'Centro Municipal de Cultura', address: 'Av. Érico Veríssimo, 307', neighborhood: 'Menino Deus', organizer: 'Banda Municipal de Porto Alegre', minimum: 0, image: 'acorianos',
    description: 'A apresentação gratuita da Banda Municipal integra a agenda do Prêmio Açorianos de Música, que valoriza a produção musical local. A regência do concerto é de Diego Ramires.',
    access: 'A agenda da Banda anuncia o concerto no Centro Municipal de Cultura às 19h. A cerimônia de premiação tem anúncio separado, às 20h no Teatro Renascença. Consulte a Prefeitura sobre a sala do concerto e o acesso.',
    sourceUrl: municipal,
    additionalSources: ['https://prefeitura.poa.br/smc/coordenacoes', 'https://prefeitura.poa.br/smc/noticias/abertas-inscricoes-para-o-premio-acorianos-de-musica-2026']
  },
  {
    id: 8, slug: 'planeta-atlantida-2027', title: 'Planeta Atlântida 2027',
    categories: ['Festivais', 'Música', 'Shows'],
    startDate: '2027-01-29', endDate: '2027-01-30', city: 'Xangri-Lá', region: 'Litoral Norte',
    venue: 'Sede Campestre da SABA', address: 'Av. Interbalneários, 413, Atlântida',
    image: 'festival', minimum: 365, feesIncluded: false, isFree: false, organizer: 'Grupo RBS e DC Set Group',
    description: 'O festival volta à sede campestre da SABA para dois dias de música no litoral gaúcho. A edição de 2027 é uma opção de viagem para quem quer aproveitar shows com amigos.',
    access: 'Em 27/11/2026, a Uhuu anunciava ingressos a partir de R$ 365, além de taxas. Esse valor excede o orçamento mensal de referência de R$ 150. Confirme o total e a disponibilidade antes de comprar e considere transporte e alimentação.',
    classification: 'Sujeita à autorização judicial, conforme a organização.',
    program: 'Anitta, Luan Santana, Pedro Sampaio, Jorge & Mateus, Thiaguinho, Marina Sena e Armandinho estão entre os artistas anunciados. Consulte a lista completa no festival. Os horários dos shows e da abertura dos portões ficaram pendentes na consulta.',
    tickets: 'A Uhuu informa reserva de 40% dos ingressos para meia-entrada, sujeita às regras de comprovação. A opção de entrega domiciliar da pulseira tem taxa própria de R$ 39,90, segundo a organização.',
    transport: 'Use o endereço da sede campestre para traçar o percurso até Atlântida. A consulta não confirmou um serviço oficial de traslado.',
    registrationUrl: festival, registrationLabel: 'Consultar ingressos na Uhuu',
    sourceUrl: 'https://planetaatlantida.com.br/informacoes',
    additionalSources: ['https://planetaatlantida.com.br/line-up', 'https://planetaatlantida.com.br/ingressos']
  }
].map(event => ({
  city: 'Porto Alegre', region: 'Porto Alegre', neighborhood: null, address: null,
  coordinates: null, schedules: [], registrationUrl: null, organizer: null,
  additionalSources: [], featured: false, lastVerified: '2026-11-27',
  ...event,
  endDate: event.endDate ?? event.startDate,
  price: { minimum: event.minimum ?? null, maximum: null, isFree: event.minimum === 0 ? true : event.isFree ?? null, feesIncluded: event.feesIncluded ?? null },
  detailPage: `evento-${event.id}.html`
}));
