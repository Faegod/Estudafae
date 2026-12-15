# IT Academy

Este repositório é o projeto Estudafae. A interface e o currículo usam o nome IT Academy e português brasileiro.

## Contrato do produto

- Gere HTML estático com Astro, Starlight e MDX. Preserve TypeScript, ilhas React, busca Pagefind, SVG gerado de Mermaid e fórmulas KaTeX. Não introduza servidor, conta obrigatória, telemetria ou IA em tempo de execução.
- Mantenha o conteúdo em `src/content/docs`, a grade e os bancos em `src/data`, os componentes em `src/components` e os contratos de progresso em `src/lib.ts` e `src/store.ts`. Resolva caminhos pela base do Astro. Confira o resultado na subpasta do repositório.
- Respeite os IDs de rotas, cartões e tentativas. Migre os dados existentes antes de mudar o esquema. Preserve progresso, favoritos e anotações no armazenamento local do navegador, sem sincronizar dados pessoais com terceiros. A meta de domínio de 80% é orientativa. Todo material publicado é acessível independentemente de desempenho.
- Mantenha os doze módulos no currículo. Só crie páginas para aulas efetivamente produzidas. Roteiro, publicação e conclusão por estudante são estados diferentes.

## Como executar “crie a próxima aula”

1. Leia `docs/authoring.md` e `.agents/skills/create-lesson/SKILL.md`. Use `$audit-curriculum` e confirme a primeira lacuna. Selecione um único objetivo curricular por aula solicitada e faça as adaptações de infraestrutura indispensáveis.
2. Consulte `$research-topic`. Marque escopo de versão, referências por seção e diferenças entre simulação e comportamento real. Prefira documentação oficial, especificações e cursos universitários. Não fabrique fontes, resultados de comandos, notas ou execuções.
3. Delegue atividades independentes em paralelo, com arquivos e entregáveis explícitos. O professor redige o MDX e o responsável pelo banco entrega a avaliação. Laboratórios e simuladores podem ser preparados em paralelo. Um único integrador altera registros compartilhados e reconcilia os resultados.
4. Siga o guia de autoria para todos os elementos obrigatórios da aula. Use `$create-lab`, `$create-exam` e, se a interação ajudar a compreender o mecanismo, `$create-simulator`. Não atribua precisão real a uma aproximação didática. Restrinja práticas a ambientes seguros e dados de exemplo.
5. Solicite `$review-lesson` a revisores técnico e pedagógico independentes dos autores. Registre fontes, achados, correções e verificações em `docs/`. Não aprove erros técnicos conhecidos. Se um papel estiver indisponível, faça as demais verificações e documente a lacuna de independência.
6. Execute as validações e a revisão visual descritas adiante. Entregue a implementação com evidências e pendências. Use `$publish-module` para validar o artefato. Push, publicação e mudança de visibilidade dependem de autorização explícita para o destino. Não inclua credenciais, dados de alunos, segredos ou informações pessoais.

## Agentes e custos

Consulte os perfis de `.codex/agents/`. Use somente os papéis necessários, com contexto reduzido e sem duplicar pesquisas. O esforço padrão é médio. Para arquitetura, problemas complexos, decisões de experiência e revisão crítica, use alto. Em ambientes sem perfis locais, delegue as mesmas responsabilidades às ferramentas nativas disponíveis. Declare o que realmente foi executado. O responsável pela integração confere os pareceres e os testes.

## Direção visual permanente

- Antes de alterar a interface, confronte a aplicação atual com `docs/design-research.md`, atualize a pesquisa quando necessário e peça ao design-director uma direção e wireframes em `DESIGN.md`. Componentes e tokens são centrais. Nenhuma aula redefine estilos isoladamente.
- Priorize leitura prolongada, vocabulário progressivo, coluna de texto confortável, currículo e sumário acessíveis, controles por teclado e toque. Em telas estreitas recolha os menus e respeite áreas seguras. Só use ilustrações, movimentos e métricas com função identificável. Preserve contraste nos dois temas, foco visível, alternativas textuais e movimento reduzido. Busque WCAG 2.2 AA.
- Execute `$review-educational-ui` e solicite parecer de visual-reviewer sem participação na implementação. Registre evidências, notas motivadas e problemas remanescentes. Até duas rodadas de correção visual por entrega. Falhas críticas impedem aprovação mesmo com nota média alta.

## Validação

Com dependências e Chromium disponíveis, rode `npm run check`, `npm test`, `npm run build` e `npm run e2e`. Cubra contratos de currículo, links, fontes, questões, persistência, notas, modelos, acessibilidade e rotas. Verifique que pesquisa, URLs e SVGs funcionam sob a base publicada. Relate falhas, correções e limitações com comandos reproduzíveis. Não altere testes para mascarar regressões.
