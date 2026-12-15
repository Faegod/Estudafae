---
name: create-simulator
description: Implemente ou estenda um modelo interativo quando variar entradas ajudar a compreender uma relação técnica.
---

# create-simulator

## Entradas

Objetivo, pergunta orientadora, fonte da regra, unidades, simplificações, valores iniciais e casos de referência.

## Execução

1. Defina uma função pura e descreva o que ela ignora. Calcule à mão um caso típico e um caso limite. Teste esses resultados e entradas inválidas com Vitest.
2. Integre ao registro de simuladores e à aula. Use controles nativos com rótulos, unidades, valores atuais, feedback textual e forma de retornar ao estado inicial.
3. Teste com teclado, duas paletas, larguras do projeto e tecnologia assistiva quando disponível. Inclua uma pergunta de previsão e explique a causa da mudança observada.

## Saídas

Modelo, componente, testes, exemplo e instruções de uso com limites.

## Critérios de aceitação

Sem NaN ou estados impossíveis expostos. Modelo e figura concordam, resultados são reproduzíveis e a explicação independe da percepção de cor.

## Referências

Caminhos relativos à raiz do projeto. Consulte src/components/models.ts, src/components/InteractiveSimulator.tsx e DESIGN.md.
