---
name: review-lesson
description: Audite de forma independente uma aula, seus exemplos, laboratório, simuladores e prova antes da aprovação.
---

# review-lesson

## Entradas

MDX, JSON, questões, modelos, testes, mapa de evidências e objetivos curriculares.

## Execução

1. Peça a technical-reviewer e instructional-designer, diferentes dos autores, pareceres separados. Use o arquivo real e a renderização.
2. Rastreie definições, hipóteses, exceções e comandos até fontes primárias. Recalcule exemplos e compare os caminhos possíveis no diagrama. Resolva as questões sem a chave, então confira cada alternativa e comentário.
3. Faça o laboratório em ambiente descartável quando viável. Verifique cada pré-requisito, termo, analogia, ponto de dúvida e associação entre objetivos e exercícios.
4. Registre defeitos por impacto e localização, solicite correções e revise o trecho alterado. Inclua verificações indisponíveis e responsáveis reais.

## Saídas

Relatório em docs/ com escopo, evidências, pareceres, pendências, correções e decisão justificada por aula.

## Critérios de aceitação

Zero erro técnico conhecido. Se faltarem evidências, revisão independente ou reteste obrigatório, sinalize a pendência sem declarar aprovação plena.

## Referências

Caminhos relativos à raiz do projeto. Consulte docs/authoring.md, src/data/questions.json, fontes da aula e testes vinculados.
