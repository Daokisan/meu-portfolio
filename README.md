# daoki. — Portfólio pessoal v10

HTML, CSS e JavaScript puro, sem build obrigatório. Abra index.html em um navegador
ou sirva o diretório inteiro localmente. A publicação estática usa caminhos relativos.

## Adicionar um case (sem mexer no HTML)

1. Crie `assets/images/projects/meu-projeto/` e salve as capturas originais.
2. Abra `assets/js/projects.js` e acrescente um objeto em `projectList`:

```js
{
  id: 'meu-projeto',
  title: 'Meu projeto',
  category: 'Site institucional',
  status: 'Projeto autoral',
  role: 'Desenvolvimento front-end',
  summary: 'Uma descrição curta para o card.',
  context: 'Problema e contexto.',
  solutions: ['Decisão de UI', 'Decisão de UX'],
  stack: ['HTML5', 'CSS3', 'JavaScript'],
  color: '#26352a',
  mobile: 1,
  gallery: [
    { file: 'desktop.webp', caption: 'Home', alt: 'Página inicial desktop' },
    { file: 'mobile.webp', caption: 'Mobile', alt: 'Página inicial no celular' }
  ],
  links: { live: 'https://seu-site.com.br/' }
}
```

A primeira imagem vira a capa (opcionalmente defina `cover` com outro índice).
`mobile` é o índice da imagem vertical no array, começando em zero; pode ser omitido.
`date`, `role`, `stack`, `links`, `context`, `solutions`, `limitation` e
`imageSource` podem ser omitidos. Links aceitos: live, preview, social, demo, repository.
O card, modal, galeria, CTA de visita e link do case são automáticos. Não adicione
datas, responsabilidades ou tecnologias que não estejam confirmadas.

Para garantir nitidez: salve capturas originais sem ampliar artificialmente
(desktop idealmente 1440 px ou mais, mobile na resolução nativa).
WebP de alta qualidade ou PNG são boas opções. A galeria não força ampliação.
Use nomes sem espaços e descreva cada tela em alt.

## Behance e design visual

A seleção mostra duas artes de cada um dos três projetos publicados pelo
usuário: Orizon Imobiliária, HostCar e BAD HABIT. As seis imagens foram
baixadas diretamente dos projetos no Behance, em 1080 × 1350; o grid usa
miniaturas de 540 × 675 para não pesar no carregamento.

Para adicionar outro trabalho, acrescente ao array `behanceProjects`:

```js
{
  title: 'Nome do projeto', category: 'Social media',
  url: 'https://www.behance.net/gallery/ID/Nome',
  artworks: [
    { image: 'arte-01.webp', title: 'Título da arte', alt: 'Descrição visual' },
    { image: 'arte-02.webp', title: 'Título da arte', alt: 'Descrição visual' }
  ]
}
```

Salve a imagem original e uma miniatura com sufixo `-thumb.webp` na pasta
`assets/images/design/behance/`. As imagens abrem em ampliação com um link
individual para o projeto; o título também abre a publicação. A foto real
do perfil está em `daoki-avatar.png`, com o caminho em `profile.behanceAvatar`.
Não use artes sem autorização. Identifique estudos e projetos comerciais corretamente.

## Manutenção

- `index.html`: estrutura de seções, apresentação e navegação.
- `assets/js/projects.js`: conteúdo dos cases, materiais, contato e retrato.
- `assets/js/render-projects.js`: montagem dos cards e da seleção visual.
- `assets/js/gallery.js`: modal, navegação, imagens ampliadas e links.
- `assets/js/main.js`: menu, contato, scroll reveal e barra de leitura.
- `assets/js/theme.js`: tema persistente.
- `assets/js/flow.js`: ondas interativas do rodapé, com autoplay ao entrar em tela.
- `assets/css/waves.css`: composição estática da abertura e painel animado final.
- `assets/css/studio.css`: hero aberta e cards de projeto responsivos.
- `assets/css/signature.css`: composição editorial, previews reais, Playground e refinamentos de layout.
- `assets/js/playground.js`: desfoque ajustável e demonstração com container queries.
- `assets/images/identity/organic-wave.png`: arte transparente original gerada a partir da referência de linhas orgânicas; WebP equivalente otimizado para navegação.
- `assets/css/showcase.css`: grade, modal e seleção de design.
- `assets/css/brutal.css`: direção visual atual.
- Retrato: indique `PortfolioData.profile.portrait` em projects.js, com um arquivo local.
- Mona Sans é preferida, com Manrope local como fallback. Fonte local licenciada.
- Contato: WhatsApp e e-mail profissional autorizado; Behance. Links GitHub, LinkedIn e currículo aparecem automaticamente quando informados em projects.js.
- MarckUp é um protótipo demonstrativo. Atlas: prévia hospedada restrita;
  substituir por domínio público quando confirmado. Idee: link recuperado do case
  original; o estado atual do site externo não pôde ser validado nesta edição.
- As imagens da Idee foram extraídas diretamente do acervo da Atlas; não foi incluído
  o painel administrativo. As pranchas MarckUp têm 1920×1080 e são materiais originais.

## Responsividade

Grade com dois projetos por linha em desktop e tablet amplo e um em celular. A animação no rodapé inicia automaticamente ao entrar em tela, sem clique, e respeita a preferência de movimento reduzido. A hero usa arte orgânica livre no fundo (PNG e WebP), com um bento de capturas reais de projetos, trabalhos visuais e Playground.
Galerias e menus usam diálogos nativos, teclado e foco. Validar em dispositivo físico
antes da publicação para recrutadores.
