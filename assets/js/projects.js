/**
 * ÚNICO arquivo de conteúdo dos cases e trabalhos de design.
 * Novo case: copie um objeto, troque id/título/textos, crie a pasta
 * assets/images/projects/<id>/ e cadastre as imagens em gallery.
 * A primeira imagem é a capa; mobile indica o índice da captura vertical.
 * Links e campos opcionais não preenchidos desaparecem da interface.
 */
(() => {
  const projectList = [
    {
      id: 'marckup',
      title: 'MarckUp',
      category: 'Sistema & dashboard',
      status: 'Protótipo interativo',
      date: 'Dezembro de 2026',
      role: 'Direção visual e desenvolvimento front-end',
      summary: 'Sistema de agendamento com dashboard, landing page e reserva online.',
      context: 'Uma solução autoral para negócios que atendem com hora marcada: centralizar a agenda e simplificar a reserva, tanto para o profissional quanto para o cliente.',
      solutions: [
        'Identidade visual, landing comercial e apresentação dos segmentos.',
        'Dashboard responsivo com calendário e módulos de gestão.',
        'Fluxo demonstrável de reserva com serviço, data e horário.',
        'Hierarquia clara, tipografia e componentes consistentes.'
      ],
      limitation: 'Protótipo interativo com dados fictícios e armazenamento local. Autenticação demonstrativa; sem backend multiempresa, banco compartilhado ou integração real com WhatsApp nesta versão.',
      stack: ['HTML5', 'CSS3', 'JavaScript'],
      color: '#eac2a6',
      mobile: 2,
      gallery: [
        { file: 'dashboard.webp', caption: 'Agenda administrativa', alt: 'Dashboard MarckUp com agenda semanal, horários e compromissos fictícios' },
        { file: 'landing.webp', caption: 'Landing page comercial', alt: 'Landing page MarckUp com a mensagem Você atende. A gente organiza.' },
        { file: 'booking.webp', caption: 'Reserva online no celular', alt: 'Calendário e seleção de horário para reserva online' },
        { file: 'login.webp', caption: 'Login responsivo', alt: 'Entrada demonstrativa MarckUp no celular' },
        { file: 'mobile.webp', caption: 'Landing page mobile', alt: 'Apresentação comercial MarckUp no celular' },
        { file: 'case-01.webp', caption: 'Conceito visual e identidade', alt: 'Material original de apresentação do case MarckUp' },
        { file: 'case-02.webp', caption: 'Apresentação de interface', alt: 'Prancha de apresentação MarckUp em alta resolução' },
        { file: 'case-03.webp', caption: 'Apresentação dos fluxos', alt: 'Prancha de apresentação MarckUp em alta resolução' }
      ],
      imageSource: 'Capturas e materiais originais arquivados do projeto.'
    },
    {
      id: 'atlas',
      title: 'Atlas Soluções Web',
      category: 'Site institucional',
      status: 'Projeto autoral',
      date: 'Dezembro de 2026',
      role: 'Direção visual, comunicação e front-end',
      summary: 'Presença digital própria para apresentar serviços, soluções e projetos.',
      context: 'A Atlas Soluções Web é uma empresa criada por mim. O site foi pensado para apresentar soluções digitais a empresas e tornar uma oferta ampla de serviços fácil de entender.',
      solutions: [
        'Identidade visual em preto, branco e verde-lima.',
        'Hero tipográfica, serviços e cases organizados por prioridade.',
        'Navegação responsiva, menu lateral e alternância de tema.',
        'CTAs voltados ao contato e à exploração das soluções.'
      ],
      limitation: 'As capturas correspondem à versão arquivada v2. A prévia hospedada possui acesso restrito.',
      stack: ['HTML5', 'CSS3', 'JavaScript'],
      color: '#26352a',
      mobile: 1,
      gallery: [
        { file: 'desktop.webp', caption: 'Home desktop', alt: 'Página inicial da Atlas em preto, branco e verde-lima' },
        { file: 'mobile.webp', caption: 'Experiência mobile', alt: 'Site Atlas na versão para celular' },
        { file: 'menu.webp', caption: 'Menu lateral', alt: 'Menu lateral aberto sobre o site Atlas' }
      ],
      links: { preview: 'https://atlas-solucoes-web.grassybeach5.chatgpt.site', social: 'https://www.instagram.com/atlassolucoesweb/' }
    },
    {
      id: 'idee',
      title: 'Idee Store',
      category: 'E-commerce · Moda',
      status: 'Projeto comercial',
      role: 'Desenvolvimento front-end',
      summary: 'Loja virtual personalizada, com vitrine de moda e experiência de compra responsiva.',
      context: 'Projeto de e-commerce de moda apresentado no portfólio da Atlas. A proposta reúne uma vitrine digital, catálogo e uma operação de loja estruturada em torno dos produtos e pedidos.',
      solutions: [
        'Vitrine de lançamento com navegação de categorias e produtos.',
        'Catálogo e apresentação comercial adaptados ao desktop e mobile.',
        'Organização de conteúdo e chamadas para compra.',
        'Escopo de loja com painel administrativo, pagamentos e envios, conforme o material de apresentação original.'
      ],
      limitation: 'As capturas públicas são do acervo original do case. O painel administrativo não é exibido para preservar informações internas.',
      color: '#d9d7ce',
      mobile: 2,
      gallery: [
        { file: 'desktop.webp', caption: 'Vitrine desktop', alt: 'Página inicial real da Idee Store em desktop, com banner de lançamento da loja' },
        { file: 'catalog.webp', caption: 'Catálogo desktop', alt: 'Categorias e produtos da Idee Store em desktop' },
        { file: 'mobile.webp', caption: 'Vitrine no celular', alt: 'Página inicial real da Idee Store no celular' },
        { file: 'mobile-catalog.webp', caption: 'Catálogo no celular', alt: 'Categorias e produtos da Idee Store no celular' }
      ],
      imageSource: 'Capturas reais recuperadas do acervo da Atlas; não são mockups de interfaces fictícias.',
      links: { live: 'https://ideestore.com.br/' }
    }
  ];

  // Trabalhos publicados: cada projeto tem um link e sua seleção de artes.
  // Arquivos WebP nativos e suas versões -thumb.webp ficam em design/behance/.
  const behanceProjects = [
    {
      title: 'Orizon Imobiliária', category: 'Estudo de social media',
      url: 'https://www.behance.net/gallery/258655737/Imobiliaria-Social-Midia-Design',
      artworks: [
        { image: 'orizon-investimento.webp', title: 'Invista onde o futuro valoriza', alt: 'Arte Orizon: casa em uma composição azul e branca com chamada sobre investimento' },
        { image: 'orizon-historia.webp', title: 'Sua história começa aqui', alt: 'Arte Orizon: família em uma casa, com composição fotográfica e contorno azul' }
      ]
    },
    {
      title: 'HostCar', category: 'Estudo de social media',
      url: 'https://www.behance.net/gallery/258510171/Locadora-de-Veiculos-Social-Midia-Design',
      artworks: [
        { image: 'hostcar-byd.webp', title: 'O futuro chegou à nossa frota', alt: 'Arte HostCar: automóvel escuro em composição geométrica vermelha e branca' },
        { image: 'hostcar-feriado.webp', title: 'Feriado chegando?', alt: 'Arte HostCar: tipografia vermelha modular com viagem ao pôr do sol e mala' }
      ]
    },
    {
      title: 'BAD HABIT', category: 'Social media',
      url: 'https://www.behance.net/gallery/257935977/Hamburgueria-BAD-HABIT-Social-Media-Design',
      artworks: [
        { image: 'badhabit-combo.webp', title: 'Combo BAD HABIT', alt: 'Arte BAD HABIT: combo de hambúrguer, fritas e refrigerante sobre ondas orgânicas vinho e branco' },
        { image: 'badhabit-dracula.webp', title: 'Amor à primeira mordida', alt: 'Arte BAD HABIT de Halloween: Drácula comendo um anel de cebola, em composição cinematográfica' }
      ]
    }
  ];

  // Normalização automática: não é necessário repetir caminhos nem textos de imagem.
  const projects = projectList.map(project => {
    const gallery = (project.gallery || []).map(image => ({
      ...image, src: 'assets/images/projects/' + project.id + '/' + image.file
    }));
    return { ...project, gallery, coverImage: gallery[project.cover || 0], mobileImage: gallery[project.mobile], stack: project.stack || [], links: project.links || {} };
  });
  window.PortfolioData = {
    profile: { portrait: 'assets/images/design/behance/daoki-avatar.jpg', behanceAvatar: 'assets/images/design/behance/daoki-avatar.jpg' },
    contact: {
      email: 'daokireserva@hotmail.com',
      whatsapp: 'https://wa.me/5548996129762?text=Ol%C3%A1%2C%20Daoki%21%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20uma%20oportunidade%20ou%20projeto.',
      github: null,
      linkedin: null,
      behance: 'https://www.behance.net/daokidesign',
      resume: null
    },
    projects, behanceProjects
  };
})();
