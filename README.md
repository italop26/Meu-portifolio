# Portfólio — Italo Pedro

Portfólio estático em React, TypeScript, Vite, Tailwind CSS e Lucide React. Sem backend, banco de dados ou formulário que simula envio. Contato por e-mail e redes sociais.

## Executar

Requer Node.js 22 ou superior e npm.

```sh
npm install
npm run dev
```

No PowerShell com execução de scripts bloqueada, use `npm.cmd` no lugar de `npm`. Abra o endereço informado pelo Vite.

```sh
npm run build
npm run preview
```

O build verifica TypeScript e gera `dist/`.

## Organização

- `src/data.ts`: perfil, competências, projetos e landing pages.
- `src/App.tsx`: seções e composição da página.
- `src/components.tsx`: links externos, imagens, tags e modal acessível.
- `src/styles.css`: tema, layout responsivo e movimento reduzido; Tailwind disponível via plugin Vite.
- `public/`: favicon, currículo e futuras imagens.

## Atualizar conteúdo

Edite `profile` em `src/data.ts`. O PDF fornecido está em `public/curriculo.pdf`. Para substituí-lo, mantenha o nome ou altere `profile.resume`. Use `null` se um dado ainda não estiver disponível: links ausentes não ficam clicáveis.

As tecnologias específicas, funcionalidades, problema resolvido e capturas reais dos projetos aguardam confirmação. As imagens atuais são composições ilustrativas identificadas, e não capturas de sistemas. Não há funcionalidades ou métricas inventadas.

Para cada projeto, preencha `technologies`, `image` e, no MedAgenda, `problem`, `features`, `screenshots` e `demo`. Coloque capturas otimizadas WebP/AVIF em `public/images/` e use caminhos como `/images/medagenda.webp`. Evite dados pessoais reais nas capturas.

Para adicionar uma landing page, acrescente um objeto a `landingPages`:

```ts
{
  id: 'identificador-unico',
  name: 'Nome real do projeto',
  category: 'SEGMENTO COMERCIAL',
  description: 'Descrição confirmada do projeto.',
  technologies: ['React', 'TypeScript'], // Somente tecnologias realmente utilizadas
  image: '/images/projeto.webp', // Ou null para imagem ilustrativa identificada
  demo: 'https://endereco-real-do-projeto.com',
}
```

A galeria se atualiza automaticamente. Nome e descrição SEO ficam em `index.html`; atualize-os se mudar o perfil. Após definir o domínio de produção, adicione URL canônica e `og:url` com o endereço real; não foi usado domínio fictício.

## Publicar na Vercel

1. Envie o projeto a um repositório GitHub.
2. Na Vercel, importe o repositório e selecione o preset Vite.
3. Use instalação `npm ci`, build `npm run build` e saída `dist` (configuração em `vercel.json`).
4. Faça o deploy. Não há variáveis de ambiente necessárias.

Alternativamente, use a CLI da Vercel autenticada e execute `npx vercel` para preview e `npx vercel --prod` para produção.

Antes de publicar, revise dados, currículo e projetos; confira os links externos e o site no celular. URLs externas dependem dos serviços de destino. Nenhum endereço fictício foi criado para demonstrações pendentes.

## Acessibilidade e desempenho

HTML semântico, navegação por âncoras, link para pular conteúdo, foco visível, menu com estado acessível e modais nativos com Escape e restauração de foco. Animações respeitam redução de movimento. Fontes locais do sistema evitam downloads, ícones usam SVG e imagens reais usam carregamento sob demanda.
