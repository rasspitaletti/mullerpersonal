/**
 * Conteúdo central do site — edite aqui para atualizar textos, contatos e fotos.
 *
 * Fontes verificadas (Instagram @personalarthurmuller, consultado em 17/12/2026):
 *  - Nome: Arthur Muller · Personal Trainer · CREF 182205-G/SP
 *  - Bio: "LifeStyle bodybuilder", praticante de Jiu-Jitsu (BJJ)
 *  - "Agendamento e consultoria" pelo link wa.me/message/42W4IUA3ONBYD1
 *    (cartão do WhatsApp: "Arthur Muller Personal Trainer", mensagem padrão
 *    sobre "consultoria e aulas")
 *  - Destaques: CT Nation!, Treinos, Alunas!, Evolução!, Clicks c/Alunos, Alunos!
 *
 * Tudo marcado com PENDENTE precisa ser confirmado ou fornecido pelo Arthur.
 */

export type Photo = {
  /** Caminho em /public (ex.: "/images/hero-arthur.webp"). null = mostra moldura de espera. */
  src: string | null;
  alt: string;
  /** Texto exibido na moldura de espera enquanto a foto não é enviada. */
  brief: string;
};

const photo = (brief: string, alt: string, src: string | null = null): Photo => ({ src, alt, brief });

export const site = {
  name: "Arthur Muller",
  role: "Personal Trainer",
  cref: "CREF 182205-G/SP",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://arthurmuller.com.br",
  description:
    "Arthur Muller, Personal Trainer (CREF 182205-G/SP). Treino individualizado presencial e consultoria online para quem busca evolução, disciplina e resultados consistentes.",
  region: "São Paulo", // PENDENTE: cidade/bairro e academia (o CREF é de SP)
  email: null as string | null, // PENDENTE
  instagram: {
    handle: "@personalarthurmuller",
    url: "https://www.instagram.com/personalarthurmuller/",
  },
  whatsapp: {
    /**
     * PENDENTE: número no formato internacional, só dígitos (ex.: "5511999999999").
     * Com o número, os botões abrem o WhatsApp já com a mensagem do serviço escolhido.
     * Sem ele, usamos o link oficial da bio (que tem mensagem fixa definida pelo Arthur)
     * e copiamos a mensagem personalizada para a área de transferência.
     */
    number: "" as string,
    officialLink: "https://wa.me/message/42W4IUA3ONBYD1",
    defaultMessage:
      "Olá, Arthur! Conheci seu trabalho através do site e gostaria de saber mais sobre o acompanhamento personalizado.",
  },
  nav: [
    { id: "inicio", label: "Início" },
    { id: "sobre", label: "Sobre" },
    { id: "metodologia", label: "Metodologia" },
    { id: "consultoria", label: "Consultoria" },
    { id: "resultados", label: "Resultados" },
    { id: "depoimentos", label: "Depoimentos" },
    { id: "contato", label: "Contato" },
  ],
} as const;

export const hero = {
  eyebrow: ["Treino", "Disciplina", "Evolução"],
  title: ["Transforme", "seu corpo.", "Supere"],
  titleAccent: "limites.",
  lead: "Treinamento personalizado para quem busca evolução, disciplina e resultados consistentes — presencial ou com consultoria online.",
  // Fotos do Instagram do Arthur, ampliadas e tratadas (scripts em /public/images/arthur).
  photo: photo("Arthur na academia.", "Arthur Muller na academia", "/images/arthur/hero.webp"),
  facts: [
    { value: "CREF", detail: "182205-G/SP", label: "Registro profissional" },
    { value: "2 formatos", detail: "", label: "Aulas presenciais e consultoria" },
    { value: "Bodybuilding", detail: "+ BJJ", label: "Vivência de quem treina" },
  ],
};

export const about = {
  eyebrow: "Sobre Arthur",
  title: ["Quem orienta", "também"],
  titleAccent: "treina.",
  paragraphs: [
    "Arthur Muller é personal trainer registrado no CREF de São Paulo e vive a musculação como estilo de vida — o lifestyle bodybuilding que ele mostra no dia a dia.",
    "Fora da sala de musculação, pratica Jiu-Jitsu. A disciplina do tatame e a constância do treino de força guiam a forma como ele conduz cada aluno: com método, presença e ajuste fino.",
  ],
  pillars: [
    { title: "Individual", text: "Cada treino parte da sua rotina, do seu histórico e do seu objetivo." },
    { title: "Constância", text: "Resultado vem da regularidade — o acompanhamento existe para mantê-la." },
    { title: "Técnica", text: "Execução correta antes de carga. Evolução segura e sustentável." },
  ],
  // PENDENTE: formação acadêmica, tempo de atuação, especializações e certificações.
  credentials: ["Personal Trainer · CREF 182205-G/SP", "Atleta de fisiculturismo", "Lifestyle bodybuilder", "Praticante de Jiu-Jitsu"],
  photo: photo("Arthur no palco de fisiculturismo.", "Arthur Muller no palco de um campeonato de fisiculturismo", "/images/arthur/sobre-palco.webp"),
  photoSecondary: photo("Arthur na academia.", "Arthur Muller na academia", "/images/arthur/sobre-academia.webp"),
};

export const method = {
  eyebrow: "Metodologia",
  title: ["Um processo claro.", "Do primeiro dia à"],
  titleAccent: "evolução.",
  // PENDENTE: Arthur deve validar a descrição de cada etapa.
  steps: [
    { title: "Avaliação individual", text: "Conversa sobre objetivo, rotina, histórico de treino e limitações. O ponto de partida é você.", photo: photo("Arthur conversando com aluno / avaliação.", "Avaliação individual", "/images/arthur/metodo-1.webp") },
    { title: "Planejamento personalizado", text: "Divisão de treino, volume e progressão definidos para o seu objetivo e a sua disponibilidade.", photo: photo("Planilha ou app de treino em uso.", "Planejamento do treino", "/images/arthur/metodo-2.webp") },
    { title: "Treinamento direcionado", text: "Cada sessão com foco em técnica, intensidade certa e execução segura.", photo: photo("Arthur corrigindo a execução de um exercício.", "Treino direcionado", "/images/arthur/metodo-3.webp") },
    { title: "Acompanhamento contínuo", text: "Contato próximo para tirar dúvidas, ajustar a rotina e manter a constância.", photo: photo("Arthur acompanhando aluno na academia.", "Acompanhamento", "/images/arthur/metodo-4.webp") },
    { title: "Análise de evolução", text: "Comparação de cargas, medidas e fotos para enxergar o progresso com clareza.", photo: photo("Registro de evolução (fotos autorizadas).", "Análise de evolução", "/images/arthur/metodo-5.webp") },
    { title: "Ajustes estratégicos", text: "O plano muda conforme você evolui. Nada fica parado no tempo.", photo: photo("Arthur ajustando o plano com aluno.", "Ajustes do plano", "/images/arthur/metodo-6.webp") },
  ],
};

export type Service = {
  id: string;
  name: string;
  cta: string;
  tag: string;
  description: string;
  forWho: string;
  benefits: string[];
  whatsappMessage: string;
  photo: Photo;
};

export const services: { eyebrow: string; title: string[]; titleAccent: string; lead: string; items: Service[] } = {
  eyebrow: "Consultoria e aulas",
  title: ["Escolha como", "quer"],
  titleAccent: "evoluir.",
  lead: "Dois formatos. Mesmo método, mesma atenção — o que muda é onde o treino acontece.",
  items: [
    {
      id: "presencial",
      name: "Personal presencial",
      cta: "Quero aulas presenciais",
      tag: "Aulas",
      description: "Treino conduzido lado a lado, com correção de movimento em tempo real e intensidade ajustada a cada sessão.",
      forWho: "Para quem quer orientação próxima, aprender a técnica certa e ter alguém cobrando a constância.",
      benefits: ["Correção de execução ao vivo", "Sessões planejadas para o seu objetivo", "Progressão acompanhada de perto"],
      whatsappMessage:
        "Olá, Arthur! Conheci seu trabalho através do site e gostaria de saber mais sobre as aulas de personal presencial.",
      photo: photo("Arthur orientando aluno presencialmente.", "Arthur orientando aluna na aula presencial", "/images/arthur/servico-presencial.webp"),
    },
    {
      id: "online",
      name: "Consultoria online",
      cta: "Quero a consultoria",
      tag: "Consultoria",
      description: "Planejamento de treino individualizado para você executar onde estiver, com acompanhamento e ajustes à distância.",
      forWho: "Para quem já tem rotina de academia — ou mora longe — e quer um plano feito sob medida.",
      benefits: ["Treino individualizado", "Acompanhamento e ajustes periódicos", "Flexibilidade de horário e local"],
      whatsappMessage:
        "Olá, Arthur! Conheci seu trabalho através do site e gostaria de saber mais sobre a consultoria online.",
      photo: photo("Arthur gravando orientação / aluno treinando sozinho.", "Arthur treinando na academia", "/images/arthur/servico-online.webp"),
    },
  ],
};

export type Result = { name: string; period?: string; note?: string; before: Photo; after: Photo };

export const results = {
  eyebrow: "Evolução",
  title: ["Evolução que", "se"],
  titleAccent: "vê.",
  lead: "A preparação do próprio Arthur para o palco, registrada nos stories do destaque \"Evolução!\". Transformações de alunos entram aqui só com autorização por escrito.",
  // Fotos reais do destaque "Evolução!" (Arthur). PENDENTE: antes/depois de alunos, com autorização.
  items: [
    {
      name: "Off-season → seco",
      period: "Preparação para campeonato",
      note: "Do \"cheio\" ao corpo seco da reta final.",
      before: photo("", "Arthur no off-season, de regata, na academia", "/images/arthur/evo-offseason.webp"),
      after: photo("", "Arthur na reta final da preparação, seco", "/images/arthur/evo-seco.webp"),
    },
    {
      name: "3 semanas → 2 semanas",
      period: "Contagem para o palco",
      note: "Duplo bíceps de frente, uma semana de diferença.",
      before: photo("", "Arthur a 3 semanas do campeonato", "/images/arthur/evo-3semanas.webp"),
      after: photo("", "Arthur a 2 semanas do campeonato", "/images/arthur/evo-2semanas.webp"),
    },
    {
      name: "Checkup → palco",
      period: "Dia do campeonato",
      note: "Do último ajuste à apresentação no palco.",
      before: photo("", "Arthur no checkup da preparação", "/images/arthur/evo-checkup.webp"),
      after: photo("", "Arthur no palco de fisiculturismo", "/images/arthur/sobre-palco.webp"),
    },
  ] as Result[],
};

export const gallery = {
  eyebrow: "Bastidores",
  title: ["Rotina de", "quem"],
  titleAccent: "treina junto.",
  // PENDENTE: fotos dos destaques "Treinos", "Clicks c/Alunos", "Alunos!" e "CT Nation!".
  items: [
    photo("Arthur orientando exercício — vertical.", "Arthur orientando exercício", "/images/arthur/galeria-1.webp"),
    photo("Aluno executando treino — horizontal.", "Aluna em treino acompanhado", "/images/arthur/galeria-2.webp"),
    photo("Correção de movimento — detalhe.", "Arthur a caminho do treino", "/images/arthur/galeria-3.webp"),
    photo("Ambiente da academia / CT Nation.", "Centro de treinamento CT Nation", "/images/arthur/galeria-4.webp"),
    photo("Foto com alunos (Clicks c/Alunos).", "Arthur no Jiu-Jitsu", "/images/arthur/galeria-5.webp"),
    photo("Bastidores — Arthur treinando.", "Arthur no palco, com troféu", "/images/arthur/galeria-6.webp"),
  ],
};

export type Testimonial = { quote: string; name: string; detail?: string; photo?: Photo };

export const testimonials = {
  eyebrow: "Depoimentos",
  title: ["Quem treina", "com o Arthur"],
  titleAccent: "conta.",
  // PENDENTE: relatos reais e autorizados (destaques "Alunos!" e "Alunas!").
  items: [] as Testimonial[],
};

export const instagram = {
  eyebrow: "Instagram",
  title: ["Treino, rotina e", "alunos"],
  titleAccent: "no dia a dia.",
  // Destaques reais do perfil. Adicione fotos em `photo` para exibir capas próprias.
  highlights: [
    { label: "Treinos", photo: photo("Capa: Treinos", "Destaque Treinos", "/images/arthur/ig-treinos.webp") },
    { label: "Evolução", photo: photo("Capa: Evolução", "Destaque Evolução", "/images/arthur/ig-evolucao.webp") },
    { label: "Alunos", photo: photo("Capa: Alunos", "Destaque Alunos", "/images/arthur/ig-alunos.webp") },
    { label: "Alunas", photo: photo("Capa: Alunas", "Destaque Alunas", "/images/arthur/ig-alunas.webp") },
    { label: "Clicks c/ alunos", photo: photo("Capa: Clicks c/ alunos", "Destaque Clicks com alunos", "/images/arthur/ig-clicks.webp") },
    { label: "CT Nation", photo: photo("Capa: CT Nation", "Destaque CT Nation", "/images/arthur/ig-ctnation.webp") },
  ],
};

export const faq = {
  eyebrow: "Dúvidas",
  title: ["Perguntas", "frequentes"],
  items: [
    {
      q: "Como funciona o acompanhamento?",
      a: "Começa com uma conversa sobre seu objetivo, rotina e histórico. A partir disso o Arthur monta o plano e acompanha sua evolução, ajustando o treino ao longo do caminho.",
    },
    {
      q: "O treinamento é personalizado?",
      a: "Sim. O treino é individualizado: parte do seu objetivo, da sua disponibilidade e do seu nível atual — nada de planilha pronta.",
    },
    {
      q: "Posso começar sendo iniciante?",
      a: "Pode. O plano respeita o seu ponto de partida, com prioridade para aprender a execução correta antes de aumentar a carga.",
    },
    {
      q: "Como funciona a consultoria online?",
      a: "Você recebe um planejamento individualizado para executar onde treina e mantém contato com o Arthur para tirar dúvidas e fazer ajustes à distância.",
    },
    {
      q: "Como são realizados os ajustes do treino?",
      a: "Conforme você evolui — cargas, resposta do corpo, rotina e objetivo — o plano é revisto. Os detalhes de frequência são combinados no início do acompanhamento.",
    },
    {
      q: "Como posso contratar o acompanhamento?",
      a: "Envie o formulário desta página ou chame o Arthur no WhatsApp. Valores e horários são informados diretamente por ele.",
    },
  ],
};

export const leadOptions = {
  goals: ["Emagrecimento", "Hipertrofia", "Definição muscular", "Condicionamento físico", "Qualidade de vida", "Outro"],
  levels: ["Iniciante", "Intermediário", "Avançado"],
  modes: ["Personal presencial", "Consultoria online", "Ainda não sei"],
} as const;
