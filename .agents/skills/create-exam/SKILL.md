---
name: create-exam
description: Crie ou revise o banco de questões e a seleção aleatória de dez itens de uma aula.
---

# create-exam

## Entradas

ID, objetivos mensuráveis, terminologia, laboratório, exemplos e fontes verificadas.

## Execução

1. Distribua os itens entre compreensão, raciocínio, cálculos pertinentes, diagramas, suporte, diagnóstico e prática. Utilize apenas conteúdos já ensinados.
2. Redija pelo menos vinte enunciados independentes com quatro alternativas sem sobreposição, a correta na primeira posição dos dados, comentário causal e tópico estável. Use distratores derivados de erros plausíveis. Evite pistas de ordem ou comprimento.
3. Confira duplicação semântica e textual, recalcule respostas e peça resolução independente. Teste embaralhamento, correção final e persistência de duas provas consecutivas.

## Saídas

Banco por ID, cobertura de objetivos e evidências da revisão e dos testes de correção.

## Critérios de aceitação

Cada rodada sorteia dez itens distintos. A chave sobrevive à permutação das alternativas. Acertos, falhas e tópicos de revisão são recuperáveis. Nenhuma nota impede acesso.

## Referências

Caminhos relativos à raiz do projeto. Consulte src/data/questions.json, src/components/Education.tsx e docs/authoring.md.
