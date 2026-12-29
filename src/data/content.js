/* =========================================================
   CONTEÚDO DO PORTFÓLIO
   Tudo que aparece no site está aqui. Campos com { pt, en }
   são traduzidos; os demais valem para os dois idiomas.
   ========================================================= */

import { FaJava, FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa6'
import {
  SiSpringboot,
  SiPython,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
  SiGit,
  SiGithub,
  SiDocker,
  SiClaude,
} from 'react-icons/si'
import { LuMail, LuServer, LuLayoutTemplate, LuWrench, LuUsers } from 'react-icons/lu'

/* ---------- Perfil ---------- */
export const profile = {
  name: 'Antonio Neto',
  fullName: 'Antonio Jacinto de Andrade Neto',
  role: { pt: 'Engenheiro de Software', en: 'Software Engineer' },
  email: 'antoniojacintoa@gmail.com',
  phone: '+55 (11) 98460-5852',
  whatsapp: '5511984605852',
  location: 'São Paulo, SP',
  photo: '/images/perfil.jpg',
  // Currículo baixado pelos botões: o PDF muda conforme o idioma da página
  resume: { pt: '/curriculo-antonio-neto.pdf', en: '/resume-antonio-neto-en.pdf' },
  linkedin: 'https://www.linkedin.com/in/antonio-neto-2231b7357',
  github: 'https://github.com/AntonioNeto18',
}

export const socials = [
  { label: 'LinkedIn', href: profile.linkedin, icon: FaLinkedinIn },
  { label: 'GitHub', href: profile.github, icon: FaGithub },
  { label: 'WhatsApp', href: `https://wa.me/${profile.whatsapp}`, icon: FaWhatsapp },
  { label: 'E-mail', href: `mailto:${profile.email}`, icon: LuMail },
]

/* ---------- Textos da interface ---------- */
export const ui = {
  nav: {
    home: { pt: 'Início', en: 'Home' },
    about: { pt: 'Sobre', en: 'About' },
    skills: { pt: 'Habilidades', en: 'Skills' },
    projects: { pt: 'Projetos', en: 'Projects' },
    education: { pt: 'Formação', en: 'Education' },
    certifications: { pt: 'Certificações', en: 'Certifications' },
    contact: { pt: 'Contato', en: 'Contact' },
  },
  downloadResume: { pt: 'Baixar currículo', en: 'Download resume' },
  contactMe: { pt: 'Fale comigo', en: 'Contact me' },
  seeProjects: { pt: 'Ver projetos', en: 'See projects' },
  available: { pt: 'Disponível para estágio', en: 'Open to internships' },
  sourceCode: { pt: 'Ver código', en: 'View code' },
  moreProjects: { pt: 'Ver mais projetos no GitHub', en: 'See more projects on GitHub' },
  challenges: { pt: 'Desafios técnicos', en: 'Technical challenges' },
  toggleTheme: { pt: 'Alternar tema', en: 'Toggle theme' },
  toggleLang: { pt: 'EN · Switch to English', en: 'PT · Mudar para português' },
  copy: { pt: 'Copiar', en: 'Copy' },
  copied: { pt: 'Copiado!', en: 'Copied!' },
  dragGlobe: { pt: 'Arraste o globo para girar', en: 'Drag the globe to spin it' },
  current: { pt: 'Atual', en: 'Present' },
  prev: { pt: 'Anterior', en: 'Previous' },
  next: { pt: 'Próximo', en: 'Next' },
  viewCertificate: { pt: 'Ver certificado', en: 'View certificate' },
  allCertificates: { pt: 'Ver todos no Drive', en: 'See all on Drive' },
}

/* ---------- Início ---------- */
export const hero = {
  greeting: { pt: 'Olá, mundo! Eu sou o', en: "Hello, world! I'm" },
  summary: {
    pt: 'Estudante de Engenharia de Software na FIAP, com foco em backend com Java e Spring Boot. Desenvolvo APIs REST com persistência de dados, Docker e integração com frontends em React.',
    en: "Software Engineering student at FIAP, focused on backend development with Java and Spring Boot. I build REST APIs with data persistence, Docker and React frontends.",
  },
}

/* ---------- Sobre ---------- */
export const about = {
  title: { pt: ['Do código ao', 'deploy'], en: ['From code to', 'deploy'] },
  paragraphs: {
    pt: [
      'Sou estudante de Engenharia de Software na FIAP e meu foco é o desenvolvimento backend com Java e Spring Boot. Gosto de entender o que acontece por trás de cada requisição: as regras de negócio, a validação dos dados e a forma como tudo é guardado no banco.',
      'Por conta própria, construí APIs REST completas, com persistência via Spring Data JPA, ambiente containerizado com Docker e integração com frontends em React. Cada projeto foi uma forma de colocar em prática o que estudo.',
      'Hoje busco minha primeira oportunidade, seja estágio ou primeiro emprego, para aplicar e evoluir esses conhecimentos em um time de desenvolvimento.',
    ],
    en: [
      "I'm a Software Engineering student at FIAP, focused on backend development with Java and Spring Boot. I like understanding what happens behind every request: the business rules, data validation and how everything is stored in the database.",
      "On my own, I've built complete REST APIs with persistence through Spring Data JPA, containerized environments with Docker and React frontends. Each project was a way to put into practice what I learn in my studies.",
      "I'm now looking for my first opportunity, an internship or junior role, to apply and grow these skills on a development team.",
    ],
  },
  facts: [
    { label: { pt: 'Foco', en: 'Focus' }, value: { pt: 'Backend Java', en: 'Java backend' } },
    { label: { pt: 'Faculdade', en: 'University' }, value: 'FIAP' },
    { label: { pt: 'Conclusão', en: 'Graduation' }, value: { pt: 'jan/2029', en: 'Jan 2029' } },
    {
      label: { pt: 'Idiomas', en: 'Languages' },
      value: { pt: 'Português nativo · Inglês intermediário', en: 'Native Portuguese · Intermediate English' },
    },
  ],
}

/* ---------- Habilidades ---------- */
export const skills = {
  title: { pt: ['Minhas', 'habilidades'], en: ['My', 'skills'] },
  intro: {
    pt: 'Tecnologias e ferramentas que uso nos estudos e nos meus projetos.',
    en: 'Technologies and tools I use in my studies and projects.',
  },
  categories: [
    {
      name: 'Backend',
      icon: LuServer,
      items: [
        { name: 'Java', icon: FaJava, color: '#f89820' },
        { name: 'Spring Boot', icon: SiSpringboot, color: '#6db33f' },
        { name: 'Python', icon: SiPython, color: '#3776ab' },
        { name: 'Node.js', icon: SiNodedotjs, color: '#5fa04e' },
      ],
    },
    {
      name: 'Frontend',
      icon: LuLayoutTemplate,
      items: [
        { name: 'React', icon: SiReact, color: '#61dafb' },
        { name: 'JavaScript', icon: SiJavascript, color: '#f7df1e' },
        { name: 'HTML', icon: SiHtml5, color: '#e34f26' },
        { name: 'CSS', icon: SiCss, color: '#663399' },
        { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06b6d4' },
      ],
    },
    {
      name: { pt: 'Ferramentas', en: 'Tools' },
      icon: LuWrench,
      items: [
        { name: 'Git', icon: SiGit, color: '#f05032' },
        { name: 'GitHub', icon: SiGithub, color: null },
        { name: 'Docker', icon: SiDocker, color: '#2496ed' },
        { name: 'Claude Code', icon: SiClaude, color: '#d97757' },
      ],
    },
  ],
  soft: {
    name: { pt: 'Interpessoais', en: 'Soft skills' },
    icon: LuUsers,
    items: {
      pt: ['Curiosidade', 'Proatividade', 'Interesse em aprender', 'Responsabilidade', 'Comprometimento', 'Trabalho em equipe'],
      en: ['Curiosity', 'Proactivity', 'Eagerness to learn', 'Responsibility', 'Commitment', 'Teamwork'],
    },
  },
}

/* ---------- Projetos ---------- */
export const projects = {
  title: { pt: ['Projetos', 'em destaque'], en: ['Featured', 'projects'] },
  intro: {
    pt: 'Do app em equipe ao assistente com IA e às APIs que construí por conta própria.',
    en: 'From a team app to an AI assistant and the APIs I built on my own.',
  },
  items: [
    {
      title: { pt: 'WayGo', en: 'WayGo' },
      image: '/images/projetos/waygo.webp',
      description: {
        pt: 'App mobile com o status do metrô e dos trens de São Paulo em tempo real, cálculo de rotas que desviam de linhas com problema e lembretes na hora de sair de casa.',
        en: 'Mobile app with real-time status of São Paulo subway and trains, route planning that avoids lines with problems and reminders when it is time to leave.',
      },
      challenges: {
        pt: [
          'Calcular rotas com Dijkstra, desviando de linhas paralisadas e pesando as lentas',
          'Manter o status das linhas atualizado consumindo uma API externa a cada 2 minutos',
          'Avisar por push quando uma linha da rota salva muda de status, com eventos assíncronos e fila de envio',
          'Isolar as regras de negócio do framework com arquitetura hexagonal',
        ],
        en: [
          'Computing routes with Dijkstra, avoiding stopped lines and weighting slow ones',
          'Keeping line status up to date by consuming an external API every 2 minutes',
          'Sending push alerts when a line on a saved route changes status, using async events and a send queue',
          'Keeping business rules independent from the framework with hexagonal architecture',
        ],
      },
      tags: ['Java 21', 'Spring Boot', 'Spring Security', 'JWT', 'Oracle', 'Flyway', 'React Native', 'Docker'],
      repo: 'https://github.com/AntonioNeto18/Way-Go',
    },
    {
      title: { pt: 'Bob', en: 'Bob' },
      image: '/images/projetos/bob.webp',
      description: {
        pt: 'Assistente de desktop para Windows: um mascote no canto da tela que conversa por texto ou voz, lembra das conversas, abre e fecha programas e consulta o clima, a bateria e a hora.',
        en: 'Windows desktop assistant: a mascot in the corner of the screen that talks by text or voice, remembers past conversations, opens and closes apps and checks the weather, battery and time.',
      },
      challenges: {
        pt: [
          'Ouvir e falar em tempo real no próprio PC, com Whisper e Kokoro, sem mandar o áudio para a internet',
          'Dar ferramentas ao agente de IA para consultar o computador (volume, bateria, apps, clima) em vez de inventar respostas',
          'Filtrar o eco da própria voz e deixar o usuário interromper o Bob falando por cima',
          'Separar as decisões da interface: o mesmo serviço roda na janela em PySide6 e no chat pelo terminal',
        ],
        en: [
          'Listening and speaking in real time on the PC itself, with Whisper and Kokoro, without sending audio to the internet',
          'Giving the AI agent tools to check the computer (volume, battery, apps, weather) instead of making answers up',
          "Filtering out the echo of its own voice and letting the user interrupt Bob by talking over it",
          'Keeping decisions out of the UI: the same service runs in the PySide6 window and in the terminal chat',
        ],
      },
      tags: ['Python 3.13', 'OpenAI Agents SDK', 'Groq', 'PySide6', 'Whisper', 'Kokoro TTS', 'SQLite'],
      repo: 'https://github.com/AntonioNeto18/Bob',
    },
    {
      title: { pt: 'Encurtador de URLs', en: 'URL Shortener' },
      image: '/images/projetos/encurtador-url.png',
      description: {
        pt: 'API REST que gera identificadores únicos para URLs, aplica expiração automática dos links após 1 hora e redireciona para a URL original.',
        en: 'REST API that generates unique identifiers for URLs, automatically expires links after 1 hour and redirects to the original URL.',
      },
      challenges: {
        pt: [
          'Garantir que nenhum código curto se repita',
          'Fazer os links expirarem sozinhos',
          'Redirecionar e tratar erros do jeito certo no HTTP',
        ],
        en: [
          'Making sure no short code is ever repeated',
          'Making links expire on their own',
          'Redirecting and handling errors the proper HTTP way',
        ],
      },
      tags: ['Java 21', 'Spring Boot', 'Spring Data JPA', 'H2', 'Docker'],
      repo: 'https://github.com/AntonioNeto18/encurtador-url-java',
    },
  ],
}

/* ---------- Formação ---------- */
export const education = {
  title: { pt: ['Minha', 'formação'], en: ['My', 'education'] },
  items: [
    {
      course: { pt: 'Bacharelado em Engenharia de Software', en: "Bachelor's in Software Engineering" },
      school: 'FIAP: Faculdade de Informática e Administração Paulista',
      period: { pt: 'jan/2025 – atual', en: 'Jan 2025 – present' },
      note: { pt: 'Previsão de conclusão: jan/2029', en: 'Expected graduation: Jan 2029' },
      current: true,
    },
  ],
}

/* ---------- Certificações ---------- */
export const certifications = {
  title: { pt: ['Cursos e', 'certificações'], en: ['Courses and', 'certifications'] },
  intro: {
    pt: 'Cursos que concluí para aprofundar meus estudos.',
    en: 'Courses I completed to deepen my studies.',
  },
  driveFolder: 'https://drive.google.com/drive/folders/1sCK_4h-SNIqk0HnS2OLIvrQLo5yRMtSN',
  items: [
    { issuer: 'Alura', title: 'Java: persistência de dados e consultas com Spring Data JPA', driveId: '1s2C5L-nBCk5fyMJ58gX6VAAQzDGOO0Oh' },
    { issuer: 'Alura', title: 'Java: trabalhando com lambdas, streams e Spring Framework', driveId: '1W__85P9gztCGk-L-1vJxtks1nIla2YGx' },
    { issuer: 'Alura', title: 'Java: consumindo API, gravando arquivos e lidando com erros', driveId: '1OYc7l6dMtfKOaP4Dl8OXNgKJ9YOqb0ce' },
    { issuer: 'Alura', title: 'Java: aplicando a Orientação a Objetos', driveId: '127TtD2vtBEdHj3PVTKzRp6pATczaPMXk' },
    { issuer: 'FIAP', title: 'Java Development', driveId: '1LMj9oDZ-5o98zfhLF1D-RMtmYGXM-sbP' },
    { issuer: 'Alura', title: 'HTTP: entendendo a web por baixo dos panos', driveId: '1G5tuJXq_9AKGYJ2xtY-CaGuS4NiWucLG' },
    { issuer: 'Alura', title: 'Linux: gerenciando diretórios, arquivos, permissões e processos', driveId: '1m53MpAI0iBm9Q6lpWooiv96-8pqBE4Uy' },
    { issuer: 'Alura', title: 'Node.js: criando uma API REST com Express e MongoDB', driveId: '1IWblTi-6hshsWYdNAcdaZ3TjFSjyNMJf' },
    { issuer: 'DIO', title: 'Fundamentos da IA Moderna: Machine Learning, LLMs, IA Generativa e Agentes', driveId: '11iYX6hgpi6YqU2F3vn5_KvWtTIIir1HA' },
    { issuer: 'DIO', title: 'Introdução à Engenharia de Prompts', driveId: '1IqujWJh9PuklvX9aqfo4bybLHAmmZO0T' },
    { issuer: 'DIO', title: 'Copilotos com IA no Desenvolvimento de Soluções', driveId: '1YxBcc_UqZVnNBQ2k372nYvkFe7QWfvpf' },
  ],
}

/* ---------- Contato ---------- */
export const contact = {
  title: { pt: ['Vamos', 'conversar?'], en: ["Let's", 'talk'] },
  text: {
    pt: 'Estou em busca da minha primeira oportunidade como desenvolvedor. Se tiver uma vaga, um projeto ou só quiser trocar uma ideia, é só me chamar.',
    en: "I'm looking for my first opportunity as a developer. If you have an opening, a project or just want to chat, feel free to reach out.",
  },
}
