<div align="center">

# Antonio Neto · Portfólio

**Engenheiro de Software em formação, com foco em backend Java e Spring Boot.**

Portfólio pessoal feito para apresentar meus projetos, habilidades e certificações.

<!-- Depois do deploy, troque o link abaixo pela URL publicada -->
[**Ver site ao vivo**](#) · [LinkedIn](https://www.linkedin.com/in/antonio-neto-2231b7357) · [GitHub](https://github.com/AntonioNeto18)

![React](https://img.shields.io/badge/React_19-20232A?style=flat&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite_8-646CFF?style=flat&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=flat&logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

<br>

<img src="docs/preview-desktop.png" alt="Página inicial do portfólio no desktop" width="72%">
&nbsp;
<img src="docs/preview-mobile.png" alt="Página inicial do portfólio no celular" width="18%">

</div>

---

## Sobre o projeto

Uma página única, com navegação por seções, construída do zero com **React + Vite + Tailwind CSS**, em JavaScript puro, sem TypeScript e sem biblioteca de componentes. Todo o conteúdo fica em um único arquivo de dados, então atualizar projetos, textos ou certificados não exige mexer nos componentes.

### Destaques

- **Bilíngue (PT / EN):** todo o texto alterna entre português e inglês com um clique, e a escolha fica salva no navegador.
- **Tema escuro e claro:** o escuro é o padrão. O tema escolhido é aplicado antes do React carregar, então a página não pisca ao abrir.
- **Globo 3D de tecnologias:** os ícones ficam distribuídos numa esfera que gira sozinha e pode ser arrastada. A animação pausa quando o globo sai da tela.
- **Habilidades em acordeão:** categorias (Backend, Frontend, Ferramentas) que expandem para mostrar as tecnologias.
- **Projetos com desafios técnicos:** cada card mostra o print, as tecnologias, o link do código e os principais desafios que o projeto resolveu.
- **Carrossel de certificados:** os certificados vêm direto do Google Drive, sem arquivos no repositório. A faixa desliza continuamente, aceita setas e arrastar, e para por 5 segundos depois de qualquer interação.
- **Menu que acompanha a rolagem:** a seção visível fica destacada na navegação.
- **Responsivo de verdade:** no celular, o perfil vira o topo da página e o menu vira uma barra fixa embaixo.
- **Acessível:** respeita `prefers-reduced-motion`, usa HTML semântico, `aria-*` nos controles e funciona pelo teclado.
- **Pronto para o Google:** o HTML é pré-renderizado no build, com dados estruturados, `sitemap.xml`, `robots.txt` e imagem de compartilhamento. Nota 100 de SEO no Lighthouse.

## Tecnologias

| Camada | Ferramentas |
|---|---|
| Base | [React 19](https://react.dev), [Vite 8](https://vite.dev) |
| Estilo | [Tailwind CSS 4](https://tailwindcss.com), com o tema definido em variáveis CSS |
| Ícones | [react-icons](https://react-icons.github.io/react-icons/) (Font Awesome, Simple Icons, Lucide) |
| Fontes | Inter e JetBrains Mono, via [Fontsource](https://fontsource.org), servidas localmente |

Animações, carrossel, globo 3D e troca de idioma foram feitos sem bibliotecas extras.

## Como rodar

Pré-requisito: [Node.js](https://nodejs.org) 20 ou superior.

```bash
git clone https://github.com/AntonioNeto18/portifolio.git
cd portifolio
npm install
npm run dev
```

Abra `http://localhost:5173`.

| Comando | O que faz |
|---|---|
| `npm run dev` | Sobe o servidor de desenvolvimento com recarga automática |
| `npm run build` | Gera a versão de produção em `dist/`, já com o HTML pré-renderizado, `robots.txt` e `sitemap.xml` |
| `npm run preview` | Serve a versão de produção localmente para teste |

## Estrutura

```
portifolio/
├── public/
│   ├── images/
│   │   ├── perfil.jpg              # foto de perfil (quadrada)
│   │   └── projetos/               # prints dos projetos (16:9)
│   ├── og-image.png                # imagem da prévia ao compartilhar o link
│   ├── curriculo-antonio-neto.pdf  # currículo em português
│   ├── resume-antonio-neto-en.pdf  # currículo em inglês
│   └── favicon.svg
├── src/
│   ├── data/
│   │   ├── content.js              # TODO o conteúdo do site, em PT e EN
│   │   └── sections.js             # ordem e ícones do menu
│   ├── sections/                   # uma seção por arquivo (Hero, Projects...)
│   ├── components/                 # peças reutilizáveis (Sidebar, IconCloud...)
│   ├── context/AppContext.jsx      # idioma, tema e função t() de tradução
│   ├── hooks/useActiveSection.js   # detecta a seção visível
│   ├── index.css                   # cores, fontes e tema claro/escuro
│   ├── App.jsx
│   ├── main.jsx
│   └── entry-server.jsx            # renderização no build (SEO)
├── scripts/prerender.mjs           # grava o HTML, robots.txt e sitemap.xml
├── .env                            # endereço público do site
└── index.html                      # metadados de SEO
```

## Personalizando

Quase tudo se resolve em [`src/data/content.js`](src/data/content.js). Os textos seguem o formato `{ pt: '...', en: '...' }`.

### Adicionar um projeto

1. Coloque o print em `public/images/projetos/`, de preferência em 16:9 (por exemplo, 1600×900).
2. Adicione um item à lista `projects` em `content.js`:

```js
{
  title: { pt: 'Meu Projeto', en: 'My Project' },
  description: { pt: 'O que ele faz.', en: 'What it does.' },
  image: '/images/projetos/meu-projeto.png',
  challenges: {
    pt: ['Primeiro desafio técnico', 'Segundo desafio'],
    en: ['First technical challenge', 'Second challenge'],
  },
  tags: ['Java', 'Spring Boot', 'Docker'],
  repo: 'https://github.com/AntonioNeto18/meu-projeto',
},
```

A ordem da lista é a ordem em que os projetos aparecem.

### Adicionar um certificado

1. Envie o PDF para a pasta de certificados no Google Drive. A pasta precisa estar compartilhada como "Qualquer pessoa com o link".
2. Copie o ID do arquivo. Ele fica no link: `https://drive.google.com/file/d/`**`ESTE_TRECHO`**`/view`.
3. Adicione um item à lista `certifications.items`:

```js
{ issuer: 'Alura', title: 'Nome do curso', driveId: 'ID_DO_ARQUIVO' },
```

A miniatura e o link para abrir o certificado são gerados a partir do ID.

### Trocar fotos e currículo

| O quê | Como |
|---|---|
| Foto de perfil | Substitua `public/images/perfil.jpg` por outra imagem quadrada com o mesmo nome |
| Currículo | Substitua `public/curriculo-antonio-neto.pdf` (PT) e `public/resume-antonio-neto-en.pdf` (EN), mantendo os nomes. O botão baixa o arquivo do idioma escolhido na página |
| Cores | Edite as variáveis `--accent`, `--bg` etc. em `src/index.css` (há um bloco para o tema escuro e outro para o claro) |
| Menu | Ordem, rótulos e ícones das seções em `src/data/sections.js` |

### Ajustar o carrossel

No topo de [`src/sections/Certifications.jsx`](src/sections/Certifications.jsx):

```js
const SPEED = 40       // velocidade da faixa, em pixels por segundo
const PAUSE_MS = 5000  // pausa depois de clicar numa seta ou arrastar
const ARROW_MS = 600   // duração da animação das setas
```

## SEO

O endereço público do site fica em um só lugar, o arquivo [`.env`](.env):

```
VITE_SITE_URL=https://portifolio-kappa-dun.vercel.app
```

Ele é usado no link canônico, na prévia de compartilhamento, nos dados estruturados e no `sitemap.xml`. **Se mudar de domínio, troque só essa linha e faça o build de novo.**

Como funciona:

- **Pré-renderização:** o `npm run build` roda o React uma vez no Node ([`src/entry-server.jsx`](src/entry-server.jsx)) e grava o HTML pronto dentro de `dist/index.html` ([`scripts/prerender.mjs`](scripts/prerender.mjs)). O Google e as prévias de link leem o conteúdo sem precisar de JavaScript. No navegador, o React reaproveita esse HTML.
- **Metadados:** título, descrição, canônico, Open Graph e o JSON-LD `ProfilePage`/`Person` ficam no [`index.html`](index.html).
- **Imagem de compartilhamento:** `public/og-image.png` (1200×630) aparece quando o link é enviado no LinkedIn ou no WhatsApp.

Depois de publicar, cadastre o site no [Google Search Console](https://search.google.com/search-console), confirme a propriedade e envie o `sitemap.xml`. É isso que faz o Google descobrir o site mais rápido.

## Deploy

O site é estático, então funciona em qualquer hospedagem. Na **Vercel**:

1. Importe o repositório em [vercel.com/new](https://vercel.com/new).
2. Framework: **Vite**. Build: `npm run build`. Pasta de saída: `dist`.
3. Depois de publicar, coloque a URL no link "Ver site ao vivo" no topo deste README.

A Netlify e o Cloudflare Pages usam as mesmas configurações.

## Contato

Estou buscando minha **primeira oportunidade de estágio ou vaga júnior** em desenvolvimento backend.

- LinkedIn: [Antonio Neto](https://www.linkedin.com/in/antonio-neto-2231b7357)
- GitHub: [@AntonioNeto18](https://github.com/AntonioNeto18)
- E-mail: antoniojacintoa@gmail.com

<div align="center">
<sub>Feito com React, Tailwind e bastante café.</sub>
</div>
