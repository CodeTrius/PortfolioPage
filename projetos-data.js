const AREAS = [
  {
    id: "energia",
    label: "Energia",
    summary: "Geração solar e eólica, modelagem fotovoltaica e estudos com dados do ONS e INMET.",
    topic: "area-energia"
  },
  {
    id: "engenharia",
    label: "Engenharia e Automação",
    summary: "Sensores, análise de vibração, FPGA, CAD/3D, simuladores, SCADA e fluxos n8n.",
    topic: "area-engenharia"
  },
  {
    id: "dados",
    label: "Análise de dados",
    summary: "Painéis analíticos, sinais biomecânicos, visão computacional e estudos de logística.",
    topic: "area-dados"
  },
  { id: "consumo-energia", parent: "dados", label: "Consumo de energia" },
  { id: "vendas", parent: "dados", label: "Vendas" },
  { id: "ecommerce", parent: "dados", label: "E-commerce" },
  { id: "sinais", parent: "dados", label: "Sinais e sensores" },
  { id: "visao", parent: "dados", label: "Visão computacional" },
  {
    id: "logistica",
    parent: "dados",
    label: "Logística",
    summary: "Desempenho de entregas, frete, cancelamentos, reposição de estoque e roteirização.",
    topic: "area-logistica"
  },
  {
    id: "simulacoes-logisticas",
    parent: "logistica",
    label: "Simulações",
    topic: "area-logistica"
  },
  {
    id: "web-infra",
    label: "Web e Infraestrutura",
    summary: "Aplicações web, agendamento de laboratório, portfólios, AWS e Raspberry Pi.",
    topic: "area-web-infra"
  },
  {
    id: "software",
    label: "Aplicativos e Jogos",
    summary: "Apps Flutter, extensão Firefox, jogos em Godot/JS e utilitários em Python e Java.",
    topic: "area-software"
  }
];

const PROJECTS = [
  // ENERGIA (5)
  {
    name: "energia-geracao-solar-eolica",
    title: "Geração Solar e Eólica no Nordeste",
    area: "energia",
    track: "Geração elétrica",
    description: "Curvas horárias por mês e comparação entre 16h e 20h em 2025 usando dados horários do ONS.",
    tags: ["Python", "Dados ONS", "Energia"],
    repoUrl: "https://github.com/CodeTrius/energia-geracao-solar-eolica",
    demoUrl: "https://codetrius.github.io/energia-geracao-solar-eolica/",
    featured: true
  },
  {
    name: "engenharia-pvbr-studio",
    title: "PVBR Studio",
    area: "energia",
    track: "Projetos fotovoltaicos",
    description: "Plataforma web em TypeScript para dimensionamento, estudo e documentação de projetos fotovoltaicos.",
    tags: ["TypeScript", "Fotovoltaica", "Web"],
    repoUrl: "https://github.com/CodeTrius/engenharia-pvbr-studio",
    demoUrl: null,
    featured: true
  },
  {
    name: "engenharia-simulacao-fotovoltaica",
    title: "Simulação Fotovoltaica (pvlib)",
    area: "energia",
    track: "Modelagem fotovoltaica",
    description: "Simulador fotovoltaico em Python com pvlib e interface interativa em Streamlit.",
    tags: ["Python", "pvlib", "Streamlit"],
    repoUrl: "https://github.com/CodeTrius/engenharia-simulacao-fotovoltaica",
    demoUrl: null,
    featured: false
  },
  {
    name: "pesquisa-simulacao-fotovoltaica",
    title: "Simulação Fotovoltaica (MATLAB / INMET)",
    area: "energia",
    track: "Pesquisa e séries meteorológicas",
    description: "Scripts MATLAB para comparar irradiação em plano fixo e rastreador com estações do INMET.",
    tags: ["MATLAB", "INMET", "Simulação"],
    repoUrl: "https://github.com/CodeTrius/pesquisa-simulacao-fotovoltaica",
    demoUrl: "https://codetrius.github.io/pesquisa-simulacao-fotovoltaica/",
    featured: false
  },
  {
    name: "energia-payback-solar-14300",
    title: "Payback Solar & Lei 14.300 (Fio B)",
    area: "energia",
    track: "Viabilidade fotovoltaica",
    description: "Calculadora de fluxo de caixa em 25 anos comparando GD II (escalonamento Fio B) e GD I com VPL, TIR e LCOE.",
    tags: ["Lei 14.300", "Fotovoltaica", "VPL/TIR"],
    repoUrl: "https://github.com/CodeTrius/energia-payback-solar-14300",
    demoUrl: "https://codetrius.github.io/energia-payback-solar-14300/",
    featured: false
  },

  // ENGENHARIA E AUTOMAÇÃO (12)
  {
    name: "engenharia-analise-de-vibracao",
    title: "Análise de Vibração Industrial",
    area: "engenharia",
    track: "Sensores e vibração",
    description: "Análise de vibração no navegador com aquisição serial de dados de sensores e processamento de sinais.",
    tags: ["HTML/JS", "Web Serial", "DSP"],
    repoUrl: "https://github.com/CodeTrius/engenharia-analise-de-vibracao",
    demoUrl: "https://codetrius.github.io/engenharia-analise-de-vibracao/",
    featured: true
  },
  {
    name: "engenharia-monitoramento-de-vibracao",
    title: "Monitoramento de Vibração em Rolamentos",
    area: "engenharia",
    track: "Sensores e vibração",
    description: "Comparação da amplitude RMS em ensaios normais e com falha da base CWRU.",
    tags: ["Python", "CWRU", "Manutenção Preditiva"],
    repoUrl: "https://github.com/CodeTrius/engenharia-monitoramento-de-vibracao",
    demoUrl: "https://codetrius.github.io/engenharia-monitoramento-de-vibracao/",
    featured: false
  },
  {
    name: "engenharia-simulador-submarino",
    title: "Simulador de Submarino (SubSim)",
    area: "engenharia",
    track: "Simulação física",
    description: "Simulador de engenharia naval em C# (.NET) e Unity com física 6DOF, oceanografia e ensaios de validação.",
    tags: ["C#", ".NET", "Unity", "6DOF"],
    repoUrl: "https://github.com/CodeTrius/engenharia-simulador-submarino",
    demoUrl: null,
    featured: true
  },
  {
    name: "engenharia-electricad-libre",
    title: "ElectriCAD Libre",
    area: "engenharia",
    track: "Elétrica e CAD",
    description: "Plugin em C++ para LibreCAD com lançamento de pontos elétricos em DXF, circuitos e quadro de cargas.",
    tags: ["C++", "LibreCAD", "DXF"],
    repoUrl: "https://github.com/CodeTrius/engenharia-electricad-libre",
    demoUrl: null,
    featured: false
  },
  {
    name: "engenharia-simulacao-eletrica",
    title: "Faísca — Simulação Elétrica (.NET)",
    area: "engenharia",
    track: "Elétrica e CAD",
    description: "Biblioteca em C# (.NET) para modelagem e simulação de circuitos elétricos com testes automatizados.",
    tags: ["C#", ".NET", "Circuitos"],
    repoUrl: "https://github.com/CodeTrius/engenharia-simulacao-eletrica",
    demoUrl: null,
    featured: false
  },
  {
    name: "engenharia-fpga-esp32",
    title: "Sistema FPGA DE10-Lite + ESP32",
    area: "engenharia",
    track: "FPGA e embarcados",
    description: "Sistema multifuncional em FPGA Intel MAX 10 (Verilog) integrado ao ESP32 via UART, com dashboard VGA e web.",
    tags: ["Verilog", "FPGA", "ESP32", "UART"],
    repoUrl: "https://github.com/CodeTrius/engenharia-fpga-esp32",
    demoUrl: null,
    featured: false
  },
  {
    name: "engenharia-fpga-de10-lite-vscode",
    title: "Template FPGA DE10-Lite (Amaranth HDL)",
    area: "engenharia",
    track: "FPGA e embarcados",
    description: "Template em Python (Amaranth HDL) para gerar Verilog, compilar no Quartus CLI e gravar na FPGA via VS Code.",
    tags: ["Python", "Amaranth HDL", "Quartus"],
    repoUrl: "https://github.com/CodeTrius/engenharia-fpga-de10-lite-vscode",
    demoUrl: null,
    featured: false
  },
  {
    name: "engenharia-controle-diy-3d",
    title: "Carcaça 3D Paramétrica de Controle DIY",
    area: "engenharia",
    track: "Mecânica e fabricação",
    description: "Modelagem paramétrica em OpenSCAD com visualizador web offline e exportação STL.",
    tags: ["OpenSCAD", "3D", "CAD"],
    repoUrl: "https://github.com/CodeTrius/engenharia-controle-diy-3d",
    demoUrl: "https://codetrius.github.io/engenharia-controle-diy-3d/",
    featured: false
  },
  {
    name: "automacao-n8n",
    title: "Fluxos de Automação n8n",
    area: "engenharia",
    track: "Automação de processos",
    description: "Workflows n8n para captura de leads com Discord e Google Sheets e alertas de preço do Bitcoin.",
    tags: ["n8n", "Discord", "Google Sheets"],
    repoUrl: "https://github.com/CodeTrius/automacao-n8n",
    demoUrl: null,
    featured: false
  },
  {
    name: "automacao-scada",
    title: "Supervisório SCADA — Bomba d'Água",
    area: "engenharia",
    track: "Automação industrial",
    description: "IHM/SCADA interativo no navegador com sinótico animado, histerese automática, intertravamentos e alarmes.",
    tags: ["SCADA", "IHM", "Automação Industrial"],
    repoUrl: "https://github.com/CodeTrius/automacao-scada",
    demoUrl: "https://codetrius.github.io/automacao-scada/",
    featured: true
  },
  {
    name: "engenharia-simulador-pid",
    title: "Simulador de Controle PID",
    area: "engenharia",
    track: "Controle e automação",
    description: "Bancada interativa para plantas FOPDT/2ª ordem/integradora com anti-windup, perturbação e sintonia IMC/ZN.",
    tags: ["Controle PID", "Sintonia", "Simulação"],
    repoUrl: "https://github.com/CodeTrius/engenharia-simulador-pid",
    demoUrl: "https://codetrius.github.io/engenharia-simulador-pid/",
    featured: false
  },
  {
    name: "engenharia-diagnostico-rolamentos",
    title: "Diagnóstico de Rolamentos (BPFO / Envelope)",
    area: "engenharia",
    track: "Sensores e vibração",
    description: "Cálculo de BPFO/BPFI/BSF/FTF, filtro passa-banda, Transformada de Hilbert e detecção automática no envelope.",
    tags: ["Vibração", "FFT", "Hilbert", "Manutenção Preditiva"],
    repoUrl: "https://github.com/CodeTrius/engenharia-diagnostico-rolamentos",
    demoUrl: "https://codetrius.github.io/engenharia-diagnostico-rolamentos/",
    featured: false
  },

  // DADOS E VISÃO (4)
  {
    name: "dados-estudos",
    studyLinks: {
      "consumo-energia": "https://codetrius.github.io/dados-estudos/#energia",
      vendas: "https://codetrius.github.io/dados-estudos/#vendas",
      ecommerce: "https://codetrius.github.io/dados-estudos/#ecommerce"
    },
    title: "Estudos de Energia, Vendas e E-commerce",
    area: "dados",
    track: "Análise de dados e BI",
    description: "Coleção de análises com Python, Excel e Power BI, incluindo painel de vendas em Streamlit.",
    tags: ["Python", "Power BI", "Streamlit", "Excel"],
    repoUrl: "https://github.com/CodeTrius/dados-estudos",
    demoUrl: "https://codetrius.github.io/dados-estudos/",
    extraLabel: "App VendasStreamlit",
    extraUrl: "https://github.com/CodeTrius/dados-estudos/tree/main/Python/VendasStreamlit",
    featured: false
  },
  {
    name: "ProjectDSP",
    title: "Processamento de Imagens da Webcam",
    area: "visao",
    track: "Visão computacional",
    description: "Laboratório interativo no navegador com filtros de imagem e detecção de bordas em tempo real.",
    tags: ["HTML/JS", "Canvas", "Visão Computacional"],
    repoUrl: "https://github.com/CodeTrius/ProjectDSP",
    demoUrl: "https://codetrius.github.io/ProjectDSP/",
    featured: true
  },
  {
    name: "dados-visao-moedas-parafusos",
    title: "Detecção de Moedas e Parafusos (ONNX)",
    area: "visao",
    track: "Visão computacional",
    description: "Treinamento de modelo ONNX e aplicativo Android em .NET MAUI para detecção pela câmera.",
    tags: ["C#", ".NET MAUI", "ONNX"],
    repoUrl: "https://github.com/CodeTrius/dados-visao-moedas-parafusos",
    demoUrl: "https://codetrius.github.io/dados-visao-moedas-parafusos/",
    featured: false
  },
  {
    name: "dados-sinais-biomecanicos",
    title: "Coleta e Análise de Sinais Biomecânicos",
    area: "sinais",
    track: "Sinais e telemetria",
    description: "Aquisição via MQTT em tempo real, gravação de sessões em CSV e análise gráfica em Python.",
    tags: ["Python", "MQTT", "Pandas"],
    repoUrl: "https://github.com/CodeTrius/dados-sinais-biomecanicos",
    demoUrl: "https://codetrius.github.io/dados-sinais-biomecanicos/",
    featured: false
  },

  // LOGÍSTICA (4)
  {
    name: "logistica-desempenho-entregas",
    title: "Desempenho de Entregas (Olist)",
    area: "logistica",
    track: "Análise logística",
    description: "Análise de 96.470 entregas por estado com painel de pontualidade e tempo por etapa.",
    tags: ["Python", "Streamlit", "Olist"],
    repoUrl: "https://github.com/CodeTrius/logistica-desempenho-entregas",
    demoUrl: "https://codetrius.github.io/logistica-desempenho-entregas/",
    featured: true
  },
  {
    name: "logistica-estudos",
    title: "Estudos de Logística (Frete, Cancelamentos e Reversa)",
    area: "logistica",
    track: "Análise logística",
    description: "Estudos de frete por estado, pedidos cancelados (Olist) e coleta de eletroeletrônicos no Reino Unido.",
    tags: ["Python", "Olist", "Logística Reversa"],
    repoUrl: "https://github.com/CodeTrius/logistica-estudos",
    demoUrl: "https://codetrius.github.io/logistica-estudos/",
    featured: false
  },
  {
    name: "logistica-reposicao-estoque",
    title: "Políticas de Reposição de Estoque",
    area: "simulacoes-logisticas",
    track: "Simulação logística",
    description: "Comparação entre revisão semanal e reposição por ponto de pedido com base em vendas da Olist.",
    tags: ["Python", "Estoque", "Simulação"],
    repoUrl: "https://github.com/CodeTrius/logistica-reposicao-estoque",
    demoUrl: "https://codetrius.github.io/logistica-reposicao-estoque/",
    featured: false
  },
  {
    name: "logistica-rotas-de-coleta",
    title: "Rotas de Coleta em Ecopontos (SP)",
    area: "simulacoes-logisticas",
    track: "Simulação logística",
    description: "Simulação de roteirização em dez ecopontos de São Paulo considerando distâncias viárias e capacidade.",
    tags: ["Python", "Roteirização", "Simulação"],
    repoUrl: "https://github.com/CodeTrius/logistica-rotas-de-coleta",
    demoUrl: "https://codetrius.github.io/logistica-rotas-de-coleta/",
    featured: false
  },

  // WEB E INFRAESTRUTURA (6)
  {
    name: "PortfolioPage",
    title: "PortfolioPage (Este Site)",
    area: "web-infra",
    track: "Portfólio e web estática",
    description: "Vitrine estática interativa com filtros por área, busca instantânea e links para demonstrações.",
    tags: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    repoUrl: "https://github.com/CodeTrius/PortfolioPage",
    demoUrl: "https://codetrius.github.io/PortfolioPage/",
    featured: false
  },
  {
    name: "web-agendamento-makerlab",
    title: "Agendamento MakerLab",
    area: "web-infra",
    track: "Aplicações web",
    description: "Sistema web em TypeScript para agendamento e acompanhamento de equipamentos de laboratório.",
    tags: ["TypeScript", "Web App", "Gestão"],
    repoUrl: "https://github.com/CodeTrius/web-agendamento-makerlab",
    demoUrl: null,
    featured: false
  },
  {
    name: "web-projetos-flask-django",
    title: "Projetos Web em Flask e Django",
    area: "web-infra",
    track: "Aplicações web",
    description: "Três aplicações Python reunidas: portfólio em Flask, navegação em Django e portfólio com banco/admin.",
    tags: ["Python", "Django", "Flask"],
    repoUrl: "https://github.com/CodeTrius/web-projetos-flask-django",
    demoUrl: null,
    featured: false
  },
  {
    name: "meu-portfolio-angular",
    title: "Portfólio em Angular (Compilado)",
    area: "web-infra",
    track: "Portfólio e web estática",
    description: "Versão compilada de estudo em Angular publicada no GitHub Pages.",
    tags: ["Angular", "GitHub Pages"],
    repoUrl: "https://github.com/CodeTrius/meu-portfolio-angular",
    demoUrl: "https://codetrius.github.io/meu-portfolio-angular/",
    featured: false
  },
  {
    name: "infra-laboratorios-aws",
    title: "Laboratórios de Redes na AWS",
    area: "web-infra",
    track: "Nuvem e servidores",
    description: "Documentação prática de criação de VPC, sub-redes e inicialização de servidor web em EC2.",
    tags: ["AWS", "VPC", "EC2"],
    repoUrl: "https://github.com/CodeTrius/infra-laboratorios-aws",
    demoUrl: null,
    featured: false
  },
  {
    name: "infra-servidor-raspberry",
    title: "Servidor Local em Raspberry Pi",
    area: "web-infra",
    track: "Nuvem e servidores",
    description: "Configuração e implantação de servidor web local em Raspberry Pi.",
    tags: ["Raspberry Pi", "JavaScript", "Self-Hosted"],
    repoUrl: "https://github.com/CodeTrius/infra-servidor-raspberry",
    demoUrl: null,
    featured: false
  },

  // APLICATIVOS, JOGOS E UTILITÁRIOS (8)
  {
    name: "programacao-inksync",
    title: "InkSync",
    area: "software",
    track: "Aplicativos Flutter",
    description: "Caderno de notas multiplataforma em Flutter para Android e Windows.",
    tags: ["Flutter", "Dart", "Android/Windows"],
    repoUrl: "https://github.com/CodeTrius/programacao-inksync",
    demoUrl: null,
    featured: false
  },
  {
    name: "programacao-vaultsync",
    title: "VaultSync",
    area: "software",
    track: "Aplicativos Flutter",
    description: "Gerenciador de credenciais desenvolvido em Flutter e Dart.",
    tags: ["Flutter", "Dart", "Segurança"],
    repoUrl: "https://github.com/CodeTrius/programacao-vaultsync",
    demoUrl: null,
    featured: false
  },
  {
    name: "programacao-hanbridge",
    title: "HanBridge (Extensão Firefox)",
    area: "software",
    track: "Extensões e utilitários",
    description: "Extensão para Firefox de tradução Chinês → Inglês com agrupamento de requisições e restauração do original.",
    tags: ["JavaScript", "Firefox Extension"],
    repoUrl: "https://github.com/CodeTrius/programacao-hanbridge",
    demoUrl: null,
    featured: false
  },
  {
    name: "programacao-foguetorio",
    title: "Foguetório",
    area: "software",
    track: "Jogos e gráficos",
    description: "Jogo web de reação em cadeia construído em HTML, CSS e JavaScript.",
    tags: ["JavaScript", "HTML5", "GameDev"],
    repoUrl: "https://github.com/CodeTrius/programacao-foguetorio",
    demoUrl: "https://codetrius.github.io/programacao-foguetorio/",
    featured: false
  },
  {
    name: "programacao-cronicas-do-labirinto",
    title: "Crônicas do Labirinto",
    area: "software",
    track: "Jogos e gráficos",
    description: "Protótipo de RPG 2D em Godot 4 (GDScript) com combate, narrativa ramificada e estado persistente.",
    tags: ["Godot 4", "GDScript", "GameDev"],
    repoUrl: "https://github.com/CodeTrius/programacao-cronicas-do-labirinto",
    demoUrl: null,
    featured: false
  },
  {
    name: "programacao-nuvem-volumetrica",
    title: "Nuvem Volumétrica 3D (Godot)",
    area: "software",
    track: "Jogos e gráficos",
    description: "Demonstração técnica de renderização de nuvem volumétrica com shaders no Godot.",
    tags: ["Godot", "Shaders", "GDScript"],
    repoUrl: "https://github.com/CodeTrius/programacao-nuvem-volumetrica",
    demoUrl: null,
    featured: false
  },
  {
    name: "programacao-exercicios",
    title: "Coleção de Exercícios e Utilitários",
    area: "software",
    track: "Estudos e utilitários",
    description: "Conjuntos de exercícios em Java e Python organizados por linguagem, incluindo controle multimídia no Windows.",
    tags: ["Java", "Python", "Exercícios"],
    repoUrl: "https://github.com/CodeTrius/programacao-exercicios",
    demoUrl: null,
    featured: false
  },
  {
    name: "programacao-estudos-ingles",
    title: "Automação para Estudos de Inglês",
    area: "software",
    track: "Estudos e utilitários",
    description: "Scripts Python com integração a Ollama local, Gemini e planilhas Excel para gerar questões de estudo.",
    tags: ["Python", "Excel", "LLM"],
    repoUrl: "https://github.com/CodeTrius/programacao-estudos-ingles",
    demoUrl: null,
    featured: false
  }
];
