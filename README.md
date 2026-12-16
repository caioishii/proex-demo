# PROEX · UFSCar — site de demonstração

Versão de demonstração do site do **Programa Institucional de Inserção Curricular de Extensão (PROEX)** da Universidade Federal de São Carlos (UFSCar).

> **O site oficial do PROEX está no Google Sites.** Este projeto existe para comparar: mostra como o mesmo conteúdo fica num site próprio, sem as limitações do Google Sites.

No ar: https://caioishii.github.io/proex-demo/ (a primeira versão continua em https://caioishii.github.io/proex-demo/v1/)

## O que tem aqui

- Seis páginas: Início, O Programa, Coordenação, Participe, Desafios e Contato e dúvidas.
- Três formulários (inscrição de alunos, de servidores e cadastro de desafios) em **modo demonstração**: validam, mostram a revisão e o protocolo, mas **não enviam nada**. O envio real fica desligado em `src/config.ts`.
- Informações ainda não confirmadas pela coordenação aparecem com a etiqueta **"a confirmar"**. Nada foi inventado: no conteúdo elas estão marcadas como `[PREENCHER: ...]` ou `[CONFIRMAR: ...]`.
- A página não é indexada por buscadores (`noindex`).

## Tecnologia

[Astro](https://astro.build) estático, TypeScript e CSS próprio, com as fontes Instrument Sans e Newsreader. Testes com Vitest (unitários), Playwright e axe (navegador e acessibilidade) e Lighthouse.

## Como rodar

Requer Node 22.23 ou mais novo.

```bash
npm install
npm run dev          # http://localhost:4321/proex-demo/
npm test             # testes unitários
npm run e2e          # testes no navegador (usa o Microsoft Edge)
npm run check        # checagem de tipos
npm run lighthouse   # notas do Lighthouse nas 6 páginas
```

Os textos de cada página ficam em `src/conteudo/`; os campos dos formulários, em `src/data/formularios.json`.

## Publicação

Cada envio para a `main` publica o site no GitHub Pages pelo workflow `.github/workflows/pages.yml`. O mesmo workflow monta a primeira versão a partir da tag `v1-cartaz` e a publica em `/proex-demo/v1/`.

## Fotos

O site está pronto para receber fotos reais do programa (campus, estudantes em projetos, equipe).
Sem foto, cada lugar simplesmente não mostra imagem. Use só fotos do PROEX ou da UFSCar com permissão de uso.

1. Coloque o arquivo em `public/fotos/` (JPG com cerca de 1600 px de largura).
2. Indique a foto no conteúdo, com um texto alternativo que descreva o que aparece:
   - **abaixo do título de qualquer página:** em `src/conteudo/<página>.ts`, acrescente
     `foto: { src: '/fotos/arquivo.jpg', alt: 'Estudantes apresentando um projeto na praça' }`;
   - **parte de baixo de um bloco da Início:** em `src/conteudo/inicio.ts`, no público desejado (`publicos`);
   - **topo de um cartão de "Conheça mais":** em `src/conteudo/inicio.ts`, no cartão desejado (`conhecaMais.cartoes`).
3. Rode `npm run dev` e confira.
