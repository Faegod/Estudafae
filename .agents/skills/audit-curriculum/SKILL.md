---
name: audit-curriculum
description: Verifique sequência curricular, dependências e cobertura antes de incluir uma aula ou reorganizar módulos.
---

# audit-curriculum

## Entradas

src/data/curriculum.json, arquivos publicados, proposta de alteração e requisitos do público.

## Execução

1. Compare nomes, sequência e competências dos doze módulos. Interprete cada referência MM.AA e intervalos, confirme a existência dos destinos e procure ciclos e dependências futuras.
2. Relacione os verbos de cada objetivo a um produto verificável e identifique repetições sem profundidade adicional. Separe requisitos recomendados de bloqueios indevidos.
3. Compare o roteiro com o catálogo real. Informe o primeiro item ausente e o impacto de mudar um ID sobre URLs, notas e progresso exportado.

## Saídas

Matriz de objetivos, lista priorizada de lacunas, próxima pauta e ajustes curriculares necessários.

## Critérios de aceitação

A grade continua navegável, aulas planejadas não têm links quebrados nem conteúdo simulado e é possível justificar a ordem sem depender de notas.

## Referências

Caminhos relativos à raiz do projeto. Consulte src/data/curriculum.json, src/content/docs/aulas/ e docs/authoring.md.
