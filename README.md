# IT Academy · Estudafae

[Estudar no GitHub Pages](https://faegod.github.io/Estudafae/) · [Currículo](https://faegod.github.io/Estudafae/curriculo/) · [Primeira aula](https://faegod.github.io/Estudafae/aulas/01/)

Plataforma estática em português brasileiro para estudar, experimentar e revisar fundamentos de TI. As seis aulas do módulo 01 estão disponíveis. Os módulos 02 a 12 apresentam planos de estudo com objetivos, competências e pré-requisitos, totalizando 72 aulas na grade.

![Painel do módulo de fundamentos](docs/telas/dashboard-1440-light.jpg)

## Estudar

Abra uma aula, use o sumário para chegar ao laboratório e compare sua previsão com o simulador. Marque a leitura como concluída quando quiser. Uma prova sorteia 10 das 20 questões da aula e embaralha as opções. A nota recomendada é 80%. O histórico preserva a explicação e a resposta de cada tentativa. A revisão lista o último erro por questão até um novo acerto. Cartões voltam em 10 minutos após um erro e em intervalos crescentes após acertos.

O site roda sem conta, servidor de aplicação, API de IA ou serviços pagos. O armazenamento é local ao perfil do navegador. Em **Meus dados**, exporte o JSON antes de limpar o navegador ou mudar de aparelho. Importar substitui os dados após validação e confirmação. Mantenha a cópia privada e não registre informações sensíveis. Provas são formativas, com gabaritos disponíveis no código público.

## Executar localmente

Use Node 24 e npm. O Chromium gera as figuras Mermaid no pré-build e executa os testes. Em Linux com dependências de sistema ausentes, use a opção `--with-deps` do Playwright. Como alternativa, defina `CHROME_BIN` com o caminho de um Chromium compatível.

```sh
npm ci
npx playwright install chromium
npm run check
npm test
npm run build
npm run e2e
npm run preview
```

Abra [a prévia](http://localhost:4321/Estudafae/). Para edição use `npm run dev`. Reinicie o processo se alterar blocos Mermaid. A pesquisa Pagefind requer build e preview. Para testar as dez combinações de tema e resolução, execute `FULL_MATRIX=1 npm run e2e`. Em PowerShell use `$env:FULL_MATRIX="1"` antes de executar os testes.

## Arquitetura

- Astro 6.4.8 gera páginas estáticas. Starlight 0.39.3 fornece rotas da coleção MDX, busca, realce de código e estrutura documental. Os componentes Astro em `src/components` definem a composição e as ilhas React 19 cuidam da interação.
- TypeScript 5.9, Vitest 4 e Playwright 1.66 validam contratos e uso em navegador. As versões reproduzíveis estão no arquivo de lock. A instalação foi verificada com os requisitos de pares dos pacotes, Node 24, compilação e testes.
- `src/data` guarda o currículo, recursos e questões. `src/content/docs/aulas` contém os textos. `scripts/diagrams.mjs` renderiza SVG localmente. KaTeX transforma as expressões na compilação. A interface usa fontes locais, sem CDN.
- `src/lib.ts` reúne notas, agendamento, importação e rotas. `src/store.ts` compartilha os dados entre ilhas e abas. `tests` contém testes dos modelos, currículo, fluxo e evidências visuais.

## Publicar

1. Em **Settings → Pages → Build and deployment**, escolha **GitHub Actions** como origem. Mantenha HTTPS. Habilite Actions no repositório e permita publicação da branch main no ambiente github-pages.
2. A configuração padrão usa a origem `https://faegod.github.io` e a base `/Estudafae`. Em um fork, altere `SITE_ORIGIN` e `SITE_BASE` no ambiente do build e ajuste a base da prévia em playwright.config.ts. Preserve a capitalização.
3. Após revisão e autorização, integre na main ou execute o fluxo manual em [Actions](https://github.com/Faegod/Estudafae/actions/workflows/pages.yml). Pull requests fazem validação sem deploy. Somente um build aprovado na main envia dist ao Pages.
4. Verifique a URL da implantação, a navegação direta para uma aula e a pesquisa. O artefato evidencias do workflow mantém as capturas de teste por 14 dias.

## Produzir novas aulas e revisar

Consulte [AGENTS.md](AGENTS.md), [guia de autoria](docs/authoring.md), [sistema visual](DESIGN.md), [pesquisa](docs/design-research.md), [relatório de validação](docs/validacao.md) e [capturas](docs/telas/). No Codex, o pedido **crie a próxima aula** inicia a sequência de pesquisa, produção, revisão e validação. Publicação exige autorização.

## Referências de implementação

[Astro 6](https://docs.astro.build/en/guides/upgrade-to/v6/) · [Integração React](https://docs.astro.build/en/guides/integrations-guide/react/) · [Starlight](https://starlight.astro.build/getting-started/) · [Pagefind no Starlight](https://starlight.astro.build/guides/site-search/) · [Mermaid](https://mermaid.js.org/config/usage.html) · [KaTeX](https://katex.org/docs/browser.html) · [Vitest](https://vitest.dev/guide/) · [Playwright CI](https://playwright.dev/docs/ci-intro) · [Astro no Pages](https://docs.astro.build/en/guides/deploy/github/) · [GitHub Pages e workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
