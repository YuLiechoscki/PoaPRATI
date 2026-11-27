# POA PRA TI

Guia acadêmico independente de eventos e experiências em Porto Alegre e no Rio Grande do Sul. O catálogo inicial cobre dezembro de 2026 e janeiro de 2027, incluindo uma exposição iniciada antes desse período.

## Objetivo

A persona do projeto é Gabriel Martins, estudante e estagiário de 19 anos que mora no Partenon, usa transporte público e dispõe de cerca de R$ 150 por mês para lazer. Entre aulas e trabalho, ele precisa de uma forma rápida de encontrar cultura, tecnologia, música e passeios. O POA PRA TI reúne essas informações em um catálogo filtrável, com links para as fontes.

## Recursos

- Busca por nome, descrição, categoria, cidade, bairro, local e organizador, com normalização de acentos.
- Filtros combinados de data, preço, bairro, região e categoria, com ordenação e endereço compartilhável.
- Oito páginas de eventos, fontes verificadas, estados calculados no fuso de São Paulo e sugestões relacionadas.
- Favoritos locais, compartilhamento nativo ou por cópia e exportação de sessões em arquivos .ics. Os lembretes são configurados no calendário do visitante.
- Mapa por lugar, com seleção de região, informações do evento e rota. A listagem funciona independentemente do carregamento do mapa incorporado.
- Seção Além de POA e contagem regressiva para a primeira data do Planeta Atlântida em Xangri-Lá.

## Identidade visual

| Uso | Cor |
| --- | --- |
| Identidade principal | `#075B50` |
| Destaques | `#C2410C` |
| Fundo | `#F5F3EF` |
| Superfícies | `#FFFFFF` |
| Texto | `#172B2A` |

O cabeçalho utiliza o logotipo original fornecido. A tipografia usa Plus Jakarta Sans e Inter, com alternativas locais. A implementação utiliza HTML5, CSS3, CSS Grid, Flexbox, SVG, JavaScript puro, LocalStorage e APIs nativas.

## Estrutura

- `index.html`, `eventos.html`, `mapa.html`, `favoritos.html`, `sobre.html` e `404.html`
- `evento-1.html` a `evento-8.html`
- `assets/images/` com marca, favicon e fotografias otimizadas
- `css/` com variáveis, estilos compartilhados e estilos por página
- `js/` com dados, ícones, utilitários, filtros, calendário e interações
- `SOURCES.md` com o catálogo, fontes, pendências e créditos

## Manutenção e limites

Favoritos ficam no navegador e na origem que foram usados para salvar. Mapa incorporado e páginas de inscrição dependem de conectividade. As fontes tipográficas acompanham o projeto. O preço indica o menor valor verificado, quando disponível. Para atividades com início confirmado e término indefinido, a agenda usa o horário inicial e o indicador de andamento permanece até o fim da data. Quando a organização publica apenas o dia, o calendário exporta um evento de dia inteiro.

O catálogo mantém páginas de eventos encerrados para referência. A página inicial recalcula as próximas atividades com JavaScript. A curadoria é manual e os links oficiais são a referência para alterações de última hora.
