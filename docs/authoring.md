# Guia de autoria

## Iniciar uma aula

Abra o repositório em um cliente Codex que aceite configurações locais de projetos confiáveis. Peça “crie a próxima aula” ou invoque `$create-lesson`. O contrato de trabalho está em [AGENTS.md](../AGENTS.md). A mesma sequência pode ser executada manualmente.

Os perfis em [agents](../.codex/agents/) usam arquivos TOML independentes com nome, descrição, instruções e nível de raciocínio. As [rotinas](../.agents/skills/) têm um SKILL.md cada. Os perfis herdam o modelo disponível e as permissões da sessão. A disponibilidade de subagentes e a leitura de configurações locais dependem do cliente. A criação dos arquivos não comprova a execução dos perfis.

Na preparação inicial, os 18 arquivos de perfil foram lidos com um analisador TOML e os nove SKILL.md passaram pelo validador de skills do Codex. A inspeção de descoberta por `codex debug prompt-input` ficou pendente porque o isolamento do ambiente impediu o carregamento de AGENTS.md pelo processo auxiliar. Em uma instalação local confiável, confirme a descoberta das rotinas no seletor de skills e verifique os perfis antes de delegar.

### Referências de configuração

Versão encontrada durante a implementação, Codex CLI 0.172.0-alpha.2. Confira o cliente instalado com `codex --version` e compare as opções antes de atualizar.

- [Subagentes e arquivos por projeto](https://developers.openai.com/codex/subagents)
- [Descoberta de skills no repositório](https://developers.openai.com/codex/skills)
- [Configuração de raciocínio](https://developers.openai.com/codex/config-reference)
- [Hierarquia de instruções](https://developers.openai.com/codex/guides/agents-md)

## Escolher a pauta e o identificador

Use a ordem de [curriculum.json](../src/data/curriculum.json). Cada módulo tem título, competências, requisitos e uma sequência de aulas. A referência 02.03 indica módulo 02, aula 03. Registre o que o leitor conseguirá demonstrar ao final e quais termos já terá estudado. Não avance a pauta para preencher uma contagem.

O primeiro módulo usa IDs de dois dígitos de `01` a `06`. Na primeira extensão para outro módulo, preserve essas chaves históricas. Crie uma tabela explícita de módulo, número local, ID, rota e estado de publicação. Use um novo ID global sem colisão, por exemplo `07` para o primeiro conteúdo de redes se estiver livre. No catálogo de publicação inclua apenas itens completos. Antes de publicar esse item, adapte os pontos abaixo em conjunto.

- Expanda o catálogo em `src/lib.ts`, incluindo resolução da rota, importação de recursos e validação de progresso. Mantenha o formato legado de exportação legível. Não renumere cartões existentes, pois o agendamento pode usar o índice.
- Verifique a seleção de módulo, ícones, navegação anterior e seguinte, progresso lateral, contagens, médias, revisão, busca e todas as centrais. Remova suposições locais sobre o primeiro módulo, sem criar páginas de módulos pendentes.
- Faça um teste de migração com exportação da versão anterior, uma tentativa e uma nota em cada módulo. Confirme que concluir a nova aula altera apenas o progresso correto. Preserve a disponibilidade das rotas antigas.

## Pesquisar e escrever

Registre uma linha de evidência por afirmação relevante em `docs/`. Inclua a seção da aula, fonte primária, seção de origem, versão ou data, escopo da afirmação e eventuais divergências. Visite o material. Quando só houver uma simulação, identifique as hipóteses e unidades. Não rotule saída prevista como execução observada.

Crie o MDX em `src/content/docs/aulas/ID.mdx`. No frontmatter, use o campo `title` entre aspas com o título da grade, sem numeração. O cabeçalho global fornece o primeiro nível de título. Organize o texto com subtítulos de segundo e terceiro nível.

| Parte | Critério de leitura |
| --- | --- |
| Objetivos e pré-requisitos | Verbos observáveis e ligação explícita com conhecimentos anteriores. |
| Introdução | Problema profissional que o leitor reconhecerá ao fim da aula. |
| Fundamentos | Definição, finalidade, vocabulário, contexto de uso e analogia com limite declarado. |
| Funcionamento interno | Sequência causal, diagrama técnico com descrição equivalente, exemplo resolvido, limitações e exceções. |
| Aplicação | Cenário de suporte, sintoma, hipóteses concorrentes, evidência, ação reversível e validação. |
| Laboratório | Ambiente, pré-condições, comandos comentados, resultados esperados e variantes, falhas comuns, recuperação e verificação independente. |
| Fechamento | Resumo, relação com a prática e recuperação ativa por flashcards e avaliação. |

Use exatamente `## Laboratório prático` no início do exercício para a ligação da central. Identifique no texto o ambiente de cada bloco de terminal. Em MDX escape chaves e sinais de menor que literais ou use crases. Evite HTML arbitrário e CSS local. Os componentes oficiais complementam o texto com ferramentas e dados.

Inclua ao menos um bloco Mermaid. Escreva a descrição após a linguagem e explique no parágrafo adjacente a relação representada. Exemplo de ordenação lógica simplificada de uma leitura em um modelo de cache de um nível.

```mermaid Busca no cache e leitura da memória principal em caso de falta
flowchart TD
  A[Solicitação] --> B{Está no cache?}
  B -->|Sim| C[Entregar dado]
  B -->|Não| D[Ler memória principal]
  D --> C
```

O prebuild executa Mermaid em Chromium e gera SVG. Não edite os SVGs gerados. Escreva fórmulas delimitadas por cifrões para KaTeX, defina cada variável e preserve as unidades. Se uma relação admitir experimentação, adicione o modelo testável em `src/components/models.ts` e seu controle em `InteractiveSimulator.tsx`.

## Integrar materiais de estudo

Crie `src/data/ID.json` em UTF-8. Cada linha da tabela especifica a forma de um campo.

| Campo | Contrato |
| --- | --- |
| `lab` | Título curto da tarefa mostrada na central. |
| `glossary` | Lista de pelo menos cinco trios de termo em português, equivalente em inglês e definição contextualizada. |
| `cards` | Lista de pelo menos cinco pares de pergunta e resposta. Cada par recupera uma ideia de forma independente. |
| `sources` | Lista de pares de título e endereço HTTPS verificado. Permita localizar no texto qual fonte sustenta cada seção. |

Acrescente a chave de ID em `src/data/questions.json`. Escreva pelo menos vinte itens diferentes. Use `q` para o enunciado, `a` para quatro textos distintos com a resposta correta em primeiro lugar, `why` para o raciocínio e `topic` para o conceito a rever. A interface sorteia dez questões e embaralha as alternativas. Evite referências a letras e posições. Verifique se a correção continua correta após cada permutação.

## Fechar o ciclo

1. Entregue a um revisor técnico independente a aula, os modelos e as fontes. Peça a resolução sem gabarito. Envie ao revisor pedagógico a matriz de objetivos e os exercícios. Registre achados e retestes por arquivo.
2. Instale as dependências com `npm ci`. Disponibilize Chromium com `npx playwright install chromium` ou aponte `CHROME_BIN` para um executável compatível. Veja o [README](../README.md) para os requisitos do ambiente.
3. Execute `npm run check`, `npm test`, `npm run build` e `npm run e2e`. Confira em `npm run preview` o índice Pagefind, o sumário, a prova, a persistência e os links do laboratório sob a base de produção.
4. Use [o roteiro de revisão visual](../.agents/skills/review-educational-ui/SKILL.md). Compare os estados antes e depois da interação. Registre dimensões, navegador, tema e limitações da emulação.
5. Atualize a documentação com evidências e pendências. A solicitação de autoria, sozinha, termina com o artefato local. Para publicação, siga o [roteiro de entrega](../.agents/skills/publish-module/SKILL.md) e a autorização do usuário.
