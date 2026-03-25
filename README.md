# RSVP Casamento (React + Vite)

Site moderno e responsivo para **confirmação de presença (RSVP)**, feito com **React (Vite)** e **CSS moderno** (Tailwind via CDN + pequenos estilos globais).

## Stack

- React + Vite
- JavaScript (sem TypeScript)
- Tailwind via CDN (sem setup extra)
- Sem backend / sem serviços pagos

## Como rodar localmente

Pré-requisito: Node.js LTS instalado.

No diretório `rsvp-casamento/`:

```bash
npm install
npm run dev
```

Abra o endereço mostrado no terminal (normalmente `http://localhost:5173`).

## Onde editar nomes, data e local

Edite os dados do evento no arquivo:

- `src/App.jsx` (objeto `WEDDING`)

Você pode alterar:

- nomes dos noivos
- data (ISO)
- imagem do hero
- local/endereço
- link do WhatsApp
- embed do mapa

## Envio do RSVP (Google Forms) — sem backend

Este projeto **não usa backend**. O envio pode funcionar de 2 formas:

1) **Google Forms (produção)**
2) **localStorage (teste local)**

### Opção A — Google Forms (recomendado)

1. Crie um Google Form com perguntas equivalentes aos campos do formulário:
   - Nome completo
   - Vai comparecer? (Sim/Não)
   - Número de acompanhantes
   - Mensagem
2. No Google Forms, pegue a URL do formulário e encontre o endpoint `formResponse`.
   - Dica: normalmente fica assim:
     - `https://docs.google.com/forms/d/e/<FORM_ID>/formResponse`
3. Descubra os IDs `entry.xxxxx` de cada campo.
   - Abra o formulário no navegador
   - Clique com o botão direito → **Inspecionar**
   - Procure por `entry.` no HTML (cada input/textarea costuma ter `name="entry.123..."`)
4. Edite o arquivo `src/App.jsx` e atualize:
   - `GOOGLE_FORMS.enabled = true`
   - `GOOGLE_FORMS.endpoint = "..."` (formResponse)
   - `GOOGLE_FORMS.fields` com os `entry.xxxxx` corretos

Observações importantes:

- O envio é feito com `fetch` usando `mode: "no-cors"`.
- A resposta do Google Forms costuma ser “opaque” (sem body). Se o `fetch` não falhar, o app considera enviado.

### Opção B — localStorage (modo teste)

Por padrão, `GOOGLE_FORMS.enabled` está como `false`. Assim, o app salva as respostas no navegador.

Para ver os dados salvos:

- DevTools → Application/Storage → Local Storage
- chave: `rsvp_casamento_submissions_v1`

## Deploy (Vercel / Netlify)

Antes de deploy:

```bash
npm run build
```

### Vercel (gratuito)

- Importe o repositório/pasta do projeto
- Framework: **Vite**
- Build command: `npm run build`
- Output directory: `dist`

### Netlify (gratuito)

- New site from Git
- Build command: `npm run build`
- Publish directory: `dist`

## Estrutura

```
/rsvp-casamento
  ├── index.html
  ├── package.json
  ├── vite.config.js
  ├── /src
  │    ├── main.jsx
  │    ├── App.jsx
  │    ├── /components
  │    │     ├── Hero.jsx
  │    │     ├── Countdown.jsx
  │    │     ├── About.jsx
  │    │     ├── RSVPForm.jsx
  │    │     ├── SuccessMessage.jsx
  │    │     └── Footer.jsx
  │    ├── /styles
  │    │     └── global.css
  │    └── /assets
  └── README.md
```

