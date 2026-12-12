# Vitrine Smart Local

Plataforma multiempresa de agendamento online e catálogo digital com fechamento pelo WhatsApp. Aplicação React + Vite + Tailwind CSS, pensada mobile-first e sem backend obrigatório.

## Rodar localmente

```bash
npm install
npm run dev
```

## Build para deploy

```bash
npm run build
npm run preview
```

A pasta `dist/` é gerada pelo build. O `vercel.json` configura o fallback SPA para as rotas `/gerador` e `/painel`.

## Rotas

- `/` — página inicial com empresas de demonstração.
- `/?empresa=brooklyn-barber` — barbearia Brooklyn Barber.
- `/?empresa=dani-lanches` — catálogo Dani Lanches.
- `/?empresa=mundo-vet` — agendamentos Mundo Vet.
- `/gerador` — gerador de demonstrações com payload Base64 na URL (`?demo=...`). Suporta barbearia, salão de beleza, estética, clínica, pet shop, lanchonete, cafeteria e pizzaria; cada nicho tem um acervo de 4 a 6 referências visuais para escolher a capa e a foto de cada item (barbearia, lanchonete, cafeteria, pizzaria e salão: 6 cada), com botão **Sortear** para trocar tudo de uma vez.
- `/painel` — painel administrativo local protegido pelo PIN `1234`.

## Adicionar empresas

Cadastre os dados em `src/data/empresas.js`. Links ficam no formato `/?empresa=slug`. Pedidos e agendamentos são registrados no `localStorage` do dispositivo do cliente; bloqueios e indisponibilidades do painel também ficam no navegador local. Para operação real multi-dispositivo, substitua o armazenamento local por uma API/banco.
