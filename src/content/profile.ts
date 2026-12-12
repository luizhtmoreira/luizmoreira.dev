// Fonte única de conteúdo do portfólio. Veja CONTEUDO.md para a procedência
// (currículo do Sicoob de 03/dez/2026 + github.com/luizhtmoreira).
// Todo texto visível é bilíngue: { pt, en }.

export type Lang = "pt" | "en";
export type L = Record<Lang, string>;

const t = (pt: string, en: string): L => ({ pt, en });

export const identity = {
  name: "Luiz Henrique Tomaz Moreira",
  short: "Luiz Moreira",
  initials: "LM",
  role: t(
    "AI Engineer",
    "AI Engineer",
  ),
  roleLong: t(
    "AI Engineer · Estagiário em Projetos e Inovação no Sicoob",
    "AI Engineer · Innovation & Projects Intern at Sicoob",
  ),
  location: t("Brasília — DF, Brasil", "Brasília — DF, Brazil"),
  email: "lhtmoreira@gmail.com",
  github: "https://github.com/luizhtmoreira",
  githubHandle: "luizhtmoreira",
  linkedin: "https://www.linkedin.com/in/luiz-henrique-tomaz-moreira",
  linkedinHandle: "luiz-henrique-tomaz-moreira",
  certificate: "https://cert.efset.org/pt/rJ47g5",
  languages: t(
    "Português nativo · Inglês fluente (C2)",
    "Native Portuguese · Fluent English (C2)",
  ),
};

export const hero = {
  tagline: t(
    "Construo e avalio sistemas de LLM em produção.",
    "I build and evaluate LLM systems in production.",
  ),
  blurb: t(
    "Hoje na Alice, assistente virtual do Sicoob com cerca de 3 milhões de mensagens por mês. RAG, avaliação automatizada de agentes e modelos preditivos — do pipeline de dados ao deploy.",
    "Currently on Alice, Sicoob's virtual assistant handling around 3 million messages a month. RAG, automated agent evaluation and predictive models — from data pipeline to deploy.",
  ),
};

export const about = {
  heading: t("Sobre", "About"),
  paragraphs: [
    t(
      "Trabalho com IA onde ela encosta em produto de verdade. No Sicoob, avalio e evoluo a Alice — assistente virtual com cerca de 3 milhões de mensagens por mês — construindo ambientes de avaliação automatizada com LLM-as-a-judge, simulação de usuário via Playwright e protocolos offline calibrados contra anotação humana.",
      "I work on AI where it actually touches product. At Sicoob I evaluate and improve Alice — a virtual assistant handling around 3 million messages a month — building automated evaluation environments with LLM-as-a-judge, Playwright-driven user simulation and offline protocols calibrated against human annotation.",
    ),
    t(
      "Antes disso, projetei do zero o motor de RAG do ContraDito, indexando 53 mil discursos parlamentares, e construí o Vetor PAS inteiro — do ETL sobre 77 editais em PDF ao modelo em produção.",
      "Before that I designed ContraDito's RAG engine from scratch, indexing 53k parliamentary speeches, and built Vetor PAS end to end — from an ETL over 77 official PDFs to a model in production.",
    ),
    t(
      "O que me interessa não é só a acurácia: é o trade-off que vem junto. Quando um ensemble de 4 modelos não paga a complexidade que adiciona. Se o erro do modelo aparece antes ou depois da decisão do usuário. Quantas respostas marcadas como resolvidas estão, na verdade, inventadas. São essas perguntas que decidem se o sistema serve pra alguma coisa.",
      "What interests me isn't accuracy alone — it's the trade-off that comes with it. When a 4-model ensemble doesn't pay for the complexity it adds. Whether a model's error lands before or after the user's decision. How many answers marked as resolved are in fact hallucinated. Those are the questions that decide whether the system is good for anything.",
    ),
  ],
};

/** Números que carregam o portfólio. Usados como destaque em todas as versões. */
export const metrics = [
  {
    value: "1.870",
    label: t("Casos reais simulados de ponta a ponta", "Real cases simulated end to end"),
    note: t("conversas de cooperados reproduzidas automaticamente a cada avaliação", "member conversations replayed automatically on every evaluation run"),
  },
  {
    value: "~3M",
    label: t("Mensagens por mês na Alice", "Messages per month on Alice"),
    note: t("escala do assistente que avalio no Sicoob", "scale of the assistant I evaluate at Sicoob"),
  },
  {
    value: "53.329",
    label: t("Discursos indexados no ContraDito", "Speeches indexed in ContraDito"),
    note: t("de 887 parlamentares, com ingestão idempotente", "from 887 legislators, with idempotent ingestion"),
  },
  {
    value: "94,6%",
    label: t("Decisões corretas no Vetor PAS", "Correct decisions on Vetor PAS"),
    note: t("holdout temporal lacrado de 7.449 alunos", "sealed temporal holdout of 7,449 students"),
  },
  {
    value: "46h",
    label: t("Horas de avaliação manual economizadas", "Hours of manual evaluation saved"),
    note: t(
      "simulando e julgando as conversas automaticamente, em vez de revisar uma a uma",
      "by simulating and judging conversations automatically instead of reviewing them one by one",
    ),
  },
];

export type Experience = {
  org: string;
  role: L;
  period: L;
  current: boolean;
  summary: L;
  bullets: L[];
};

export const experience: Experience[] = [
  {
    org: "Sicoob",
    role: t("Estagiário em Projetos e Inovação", "Innovation & Projects Intern"),
    period: t("set 2026 — atual", "Sep 2026 — present"),
    current: true,
    summary: t(
      "Avaliação e evolução da Alice, assistente virtual do Sicoob (~3 milhões de mensagens/mês).",
      "Evaluation and improvement of Alice, Sicoob's virtual assistant (~3M messages/month).",
    ),
    // Os detalhes técnicos vivem no case "Alice" em projetos; aqui fica só o
    // vínculo, o período e o escopo, para não repetir a mesma lista duas vezes.
    bullets: [
      t(
        "Avaliação automatizada do agente, qualidade do classificador de intenções e o indicador de qualidade da Alice em produção.",
        "Automated agent evaluation, intent-classifier quality, and Alice's production quality indicator.",
      ),
    ],
  },
  {
    org: "UnB",
    role: t("Tutor de Cálculo 3 (remunerado)", "Calculus III Tutor (paid)"),
    period: t("abr 2026 — atual", "Apr 2026 — present"),
    current: true,
    summary: t(
      "80 alunos por semestre.",
      "80 students per term.",
    ),
    bullets: [
      t(
        "Ligo gradientes e derivadas parciais a backpropagation e otimização de redes neurais — o cálculo que os alunos vão reencontrar em machine learning.",
        "I connect gradients and partial derivatives to backpropagation and neural-network optimization — the calculus students will meet again in machine learning.",
      ),
    ],
  },
  {
    org: "UnB",
    role: t("Monitor de Orientação a Objetos", "Object-Oriented Programming Teaching Assistant"),
    period: t("ago — dez 2025", "Aug — Dec 2025"),
    current: false,
    summary: t("80 alunos em Java.", "80 students in Java."),
    bullets: [
      t(
        "Revisão de código e boas práticas de design (SOLID).",
        "Code review and design best practices (SOLID).",
      ),
    ],
  },
];

export type Project = {
  slug: string;
  /** Nomes próprios ficam iguais nos dois idiomas; os descritivos variam. */
  name: string | L;
  kicker: L;
  role?: L;
  year: string;
  featured: boolean;
  summary: L;
  /** O ponto não óbvio — a decisão de engenharia que vale contar. */
  insight: L;
  bullets: L[];
  stack: string[];
  links: { label: L; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "alice",
    name: t("Alice — avaliação do agente", "Alice — agent evaluation"),
    kicker: t("Assistente virtual do Sicoob, ~3M mensagens/mês", "Sicoob's virtual assistant, ~3M messages/month"),
    role: t("Sicoob · Projetos e Inovação", "Sicoob · Innovation & Projects"),
    year: "2026",
    featured: true,
    summary: t(
      "Construí o ambiente que mede se a Alice está respondendo bem — simulando cooperados de ponta a ponta e julgando as respostas automaticamente.",
      "I built the environment that measures whether Alice is answering well — simulating members end to end and judging the answers automatically.",
    ),
    insight: t(
      "O agente marcava conversas como resolvidas, mas resolvida não quer dizer correta. Parei de confiar no sinal do próprio agente e passei a checar cada resposta contra a base de conhecimento oficial — apareceram canais, prazos e fluxos inventados, a tempo de corrigir antes do piloto.",
      "The agent marked conversations as resolved, but resolved doesn't mean correct. I stopped trusting the agent's own signal and started checking every answer against the official knowledge base — invented channels, deadlines and procedures surfaced, in time to fix them before the pilot.",
    ),
    bullets: [
      t(
        "O ambiente simula cooperados de ponta a ponta (Playwright + Claude) sobre 1.870 casos reais e julga cada conversa com LLM-as-a-judge, calibrado contra anotação humana.",
        "The environment simulates members end to end (Playwright + Claude) across 1,870 real cases and judges each conversation with LLM-as-a-judge, calibrated against human annotation.",
      ),
      t(
        "Automatizei a checagem das respostas contra a base de conhecimento oficial, o que expôs respostas que soavam resolvidas mas inventavam canais, prazos e fluxos — a tempo de corrigir antes do piloto.",
        "I automated response checking against the official knowledge base, which surfaced answers that sounded resolved but invented channels, deadlines and procedures — in time to fix them before the pilot.",
      ),
      t(
        "Modelei o indicador de qualidade da Alice em produção — um índice executivo e quatro métricas por ação — cruzando sinais ao vivo, como transbordo para humano e reformulações, com a acurácia offline.",
        "I modeled Alice's production quality indicator — one executive index plus four per-action metrics — combining live signals such as human handoff and rephrasing with offline accuracy.",
      ),
      t(
        "Criei um pipeline que gera exemplos de treino com LLM e descarta os que confundem intenções parecidas, melhorando a acurácia do classificador nos temas prioritários.",
        "I created a pipeline that generates training examples with an LLM and discards those that blur similar intents, improving classifier accuracy on priority topics.",
      ),
      t(
        "Reescrevi os exemplos de treinamento de Actions parecidas entre si no watsonx, que levavam a Alice à desambiguação, para que o NLU direcionasse melhor esses casos — a melhoria foi percebida pela equipe.",
        "I rewrote training examples for mutually similar watsonx Actions that were pushing Alice into disambiguation, so the NLU routes those cases better — an improvement the team noticed.",
      ),
      t(
        "Estruturei a avaliação offline do classificador: mensagens reais como gabarito, teste isolado, controle de vazamento e bootstrap. E automatizei os testes de fluxo, eliminando cerca de 30 h de trabalho manual.",
        "I structured the classifier's offline evaluation: real messages as ground truth, isolated testing, leakage control and bootstrap. I also automated the flow tests, eliminating roughly 30 h of manual work.",
      ),
    ],
    stack: ["IBM watsonx Orchestrate", "Watson Assistant", "LLM-as-a-judge", "Playwright", "Claude", "Python", "Bootstrap"],
    // Sistema interno: não há link público.
    links: [],
  },
  {
    slug: "vetor-pas",
    name: "Vetor PAS",
    kicker: t("Sistema preditivo de aprovação estudantil", "Student admission prediction system"),
    year: "2026",
    featured: true,
    summary: t(
      "Construí o sistema inteiro, do ETL sobre 77 editais oficiais em PDF ao modelo servindo em produção.",
      "I built the entire system, from an ETL over 77 official PDF documents to a model serving in production.",
    ),
    insight: t(
      "Um ensemble de 4 modelos batia o LightGBM sozinho por 0,10% — dentro do ruído entre dobras. Descartei a complexidade e levei o modelo único para produção.",
      "A 4-model ensemble beat a single LightGBM by 0.10% — within fold-to-fold noise. I dropped the complexity and shipped the single model.",
    ),
    bullets: [
      t(
        "Montei o dataset a partir de 77 editais oficiais em PDF: parsing, checksum e reconciliação entre documentos, resultando em 64 mil registros.",
        "Built the dataset from 77 official PDF documents: parsing, checksums and cross-document reconciliation, yielding 64k records.",
      ),
      t(
        "Defini o protocolo de validação: janela expansiva e holdout temporal lacrado, sem vazamento em 10 anos de dados em painel com alunos que reaparecem entre ciclos.",
        "Defined the validation protocol: expanding window plus a sealed temporal holdout, with no leakage across 10 years of panel data where students reappear between cycles.",
      ),
      t(
        "Usei a análise de erro por distância até a nota de corte para decidir o produto: a probabilidade de aprovação aparece antes da escolha do curso, quando ainda muda a decisão do aluno, e não só depois do resultado.",
        "Used error analysis by distance to the cutoff score to drive the product decision: admission probability surfaces before the student picks a course, while it can still change their choice — not only after results are out.",
      ),
      t(
        "No holdout de 7.449 alunos, acertou 94,6% das decisões — 5% melhor que o chute na faixa competitiva. MAE de 3,97 pontos (n = 37.844).",
        "On a 7,449-student holdout it called 94.6% of decisions correctly — 5% better than guessing within the competitive band. MAE of 3.97 points (n = 37,844).",
      ),
      t(
        "Frontend em Next.js com autenticação Supabase (OAuth, Route Handler de callback, middleware de proteção de rotas), dashboard administrativo e ferramentas públicas. 29 testes automatizados cobrindo os cálculos do edital e regras multi-tenant.",
        "Next.js frontend with Supabase auth (OAuth, callback Route Handler, route-protection middleware), an admin dashboard and public tools. 29 automated tests covering admission-rule math and multi-tenant logic.",
      ),
    ],
    stack: ["Python", "LightGBM", "FastAPI", "Next.js", "TypeScript", "Supabase", "PostgreSQL", "TailwindCSS"],
    links: [
      { label: t("Ver aplicação", "Live app"), href: "https://vetorpas.com.br" },
      { label: t("Repositório", "Repository"), href: "https://github.com/luizhtmoreira/Analise-Preditiva-PAS" },
    ],
  },
  {
    slug: "contradito",
    name: "ContraDito",
    kicker: t("RAG sobre o Congresso Nacional", "RAG over the Brazilian Congress"),
    role: t("Lead AI Engineer", "Lead AI Engineer"),
    year: "2026",
    featured: true,
    summary: t(
      "Projetei o motor de RAG do zero: 53.329 discursos de 887 parlamentares indexados, com respostas ancoradas em fonte.",
      "I designed the RAG engine from scratch: 53,329 speeches from 887 legislators indexed, with source-grounded answers.",
    ),
    insight: t(
      "Em tema político, alucinar é o risco inteiro: uma posição atribuída a quem nunca a defendeu destrói o produto. Em vez de deixar o modelo responder do que sabe, amarrei cada resposta ao discurso e ao voto nominal que a sustentam — sem trecho recuperado, não há resposta.",
      "On political content, hallucination is the entire risk: a stance attributed to someone who never held it destroys the product. Instead of letting the model answer from what it knows, I tied every answer to the speech and roll-call vote backing it — no retrieved passage, no answer.",
    ),
    bullets: [
      t(
        "Ingestão de 53.329 discursos via APIs da Câmara e do Senado, embeddings BGE-M3 (1024 dimensões) e indexação no Qdrant, vinculando 51.611 votos nominais a posicionamentos declarados.",
        "Ingested 53,329 speeches via the Chamber and Senate APIs, BGE-M3 embeddings (1024 dimensions) and Qdrant indexing, linking 51,611 roll-call votes to stated positions.",
      ),
      t(
        "Estruturei a ingestão em arquitetura Pipe and Filter, com chunking recursivo e busca por similaridade de cosseno.",
        "Structured ingestion as a Pipe and Filter architecture, with recursive chunking and cosine-similarity search.",
      ),
      t(
        "Sumarizei 2.573 proposições com prompts estritos no Gemini e comparei 5 LLMs (Llama 3.1, Llama 3.3, Qwen 2.5, Qwen 3, Gemma 2) via Ollama e Groq com Chain-of-Thought.",
        "Summarized 2,573 bills with strict Gemini prompts and benchmarked 5 LLMs (Llama 3.1, Llama 3.3, Qwen 2.5, Qwen 3, Gemma 2) via Ollama and Groq with Chain-of-Thought.",
      ),
      t(
        "Otimizei a inferência em lote de 42,5 mil chamadas de 19 s para cerca de 3 s por chamada usando GPU.",
        "Optimized batch inference across 42.5k calls from 19 s to around 3 s per call using GPU.",
      ),
      t(
        "Contribuí no frontend Next.js: busca e autocomplete de discursos, filtros e paginação client-side, métricas de coesão partidária. Equipe de 6 pessoas, Scrum/Kanban.",
        "Contributed to the Next.js frontend: speech search and autocomplete, client-side filters and pagination, party-cohesion metrics. Team of 6, Scrum/Kanban.",
      ),
    ],
    stack: ["Python", "LangChain", "Qdrant", "Gemini API", "FastAPI", "Next.js", "Groq", "Ollama"],
    links: [
      { label: t("Ver aplicação", "Live app"), href: "https://contradito.vercel.app" },
      { label: t("Repositório", "Repository"), href: "https://github.com/unb-mds/2026.1-ContraDito" },
    ],
  },
  {
    slug: "retinopatia",
    name: t("Retinopatia Hipertensiva", "Hypertensive Retinopathy"),
    kicker: t("Classificação de imagens médicas", "Medical image classification"),
    year: "2026",
    featured: false,
    summary: t(
      "Pipeline completo de classificação de imagens de fundoscopia em PyTorch.",
      "End-to-end fundus-image classification pipeline in PyTorch.",
    ),
    insight: t(
      "O protocolo de validação sem vazamento (GroupShuffleSplit) foi o que fez o resultado valer: reduziu falso-positivos em 66%, com recall de 75%.",
      "The leakage-free validation protocol (GroupShuffleSplit) is what made the result meaningful: it cut false positives by 66%, at 75% recall.",
    ),
    bullets: [],
    stack: ["Python", "PyTorch", "CNN"],
    links: [
      {
        label: t("Notebook", "Notebook"),
        href: "https://colab.research.google.com/drive/1g2Qh0y2TVFNPhqk8ffIOXAIVwE6CbZeB?usp=sharing",
      },
    ],
  },
  {
    slug: "libras",
    name: t("Tradutor de Libras", "Sign Language Translator"),
    kicker: t("Visão computacional em tempo real", "Real-time computer vision"),
    year: "2026",
    featured: false,
    summary: t(
      "POC de tradução de Libras em tempo real via extração de landmarks com MediaPipe.",
      "Real-time Brazilian Sign Language translation PoC using MediaPipe landmark extraction.",
    ),
    insight: t(
      "Trabalhar sobre landmarks, e não sobre pixels, deixou o modelo leve o bastante para rodar ao vivo em CPU.",
      "Working over landmarks rather than raw pixels kept the model light enough to run live on CPU.",
    ),
    bullets: [],
    stack: ["Python", "MediaPipe", "Deep Learning"],
    links: [{ label: t("Repositório", "Repository"), href: "https://github.com/luizhtmoreira/libras-cv-translator" }],
  },
  {
    slug: "hlh-esportes",
    name: "HLH Esportes",
    kicker: t("Estruturas de dados em C puro", "Data structures in pure C"),
    year: "2026",
    featured: false,
    summary: t(
      "Listas encadeadas e camada de persistência própria, escritas do zero com alocação manual de memória.",
      "Linked lists and a custom persistence layer, written from scratch with manual memory allocation.",
    ),
    insight: t(
      "Escrevi o mapeamento de registros SQL para structs à mão — um ORM mínimo em C puro, sem framework nenhum.",
      "I hand-wrote the mapping from SQL rows to structs — a minimal ORM in pure C, with no framework at all.",
    ),
    bullets: [],
    stack: ["C", "SQLite"],
    links: [{ label: t("Repositório", "Repository"), href: "https://github.com/luizhtmoreira/HLH-esportes" }],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);

export const education = {
  degree: t("Engenharia de Software", "Software Engineering"),
  school: t("Universidade de Brasília (UnB)", "University of Brasília (UnB)"),
  period: t("Conclusão prevista: 1º semestre de 2029", "Expected graduation: first semester of 2029"),
  coursework: t(
    "Cálculo I–III · Álgebra Linear · Matemática Discreta · Probabilidade e Estatística · Estruturas de Dados e Algoritmos · Banco de Dados · Visão Computacional · Métodos de Desenvolvimento de Software · Métodos Numéricos",
    "Calculus I–III · Linear Algebra · Discrete Mathematics · Probability and Statistics · Data Structures and Algorithms · Databases · Computer Vision · Software Development Methods · Numerical Methods",
  ),
};

export type SkillGroup = { label: L; items: (string | L)[] };

export const skills: SkillGroup[] = [
  {
    label: t("LLMs e IA generativa", "LLMs & generative AI"),
    items: [
      "IBM watsonx Orchestrate",
      "IBM Watson Assistant",
      "LLM-as-a-judge",
      "RAG",
      "Qdrant",
      "Gemini API",
      "LangChain",
      "Groq",
      "Ollama",
      "Claude Code",
      "Prompt engineering",
      "Chain-of-Thought",
    ],
  },
  {
    label: t("Machine learning", "Machine learning"),
    items: [
      "PyTorch",
      "PyTorch Geometric",
      "Scikit-learn",
      "LightGBM",
      "pandas",
      "NumPy",
      "GNNs",
      "Recommender systems",
      "Computer vision",
    ],
  },
  {
    label: t("Engenharia", "Engineering"),
    items: [
      "Python",
      "TypeScript",
      "Java",
      "C",
      "SQL",
      "PostgreSQL",
      "Supabase",
      "DuckDB",
      "FastAPI",
      "Next.js",
      "React",
      "Node.js",
      "Docker",
      "Git",
      "GitHub Actions",
      "Playwright",
      "Linux",
    ],
  },
  {
    label: t("Estatística", "Statistics"),
    items: [
      "Bootstrap",
      t("Intervalos de confiança", "Confidence intervals"),
      t("Testes de hipótese", "Hypothesis testing"),
      t("Concordância entre anotadores", "Inter-annotator agreement"),
      t("Validação temporal", "Temporal validation"),
      t("Controle de vazamento", "Leakage control"),
    ],
  },
];

export const ui = {
  work: t("Experiência", "Experience"),
  projects: t("Projetos", "Projects"),
  featured: t("Em destaque", "Featured"),
  more: t("Outros projetos", "Other projects"),
  skillsHeading: t("Habilidades", "Skills"),
  educationHeading: t("Formação", "Education"),
  contactHeading: t("Contato", "Contact"),
  contactBlurb: t(
    "Aberto a conversar sobre IA aplicada, avaliação de agentes e sistemas de RAG.",
    "Open to talking about applied AI, agent evaluation and RAG systems.",
  ),
  insightLabel: t("A decisão", "The call"),
  internalSystem: t("Sistema interno — sem link público", "Internal system — no public link"),
  stackLabel: t("Stack", "Stack"),
  present: t("atual", "present"),
  viewProject: t("Ver projeto", "View project"),
  certificateLabel: t("Certificado C2", "C2 certificate"),
};

export const meta = {
  title: t(
    "Luiz Moreira — AI Engineer",
    "Luiz Moreira — AI Engineer",
  ),
  description: t(
    "AI Engineer. Construo e avalio sistemas de LLM em produção: RAG, avaliação de agentes e modelos preditivos.",
    "AI Engineer. I build and evaluate LLM systems in production: RAG, agent evaluation and predictive models.",
  ),
};
