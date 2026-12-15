---
name: review-educational-ui
description: Avalie a experiência renderizada, inclusive acessibilidade e responsividade, com crítica visual independente.
---

# review-educational-ui

## Entradas

Build estático, DESIGN.md, pesquisa visual, fluxos interativos e dados sintéticos para os testes.

## Execução

1. Use Playwright no painel, currículo, aula, simulador, laboratório, prova, resultado, busca e anotações. Capture cada estado após o carregamento das fontes em 1440×900, 1920×1080, 768×1024, 390×844 e 430×932 nos temas claro e escuro.
2. Teste teclado, foco, zoom, contraste, nomes acessíveis, menus, tabelas, recortes, áreas seguras, toque e redução de movimento. Identifique separadamente emulação e aparelho físico.
3. Envie as imagens reais a visual-reviewer, independente da implementação. Pontue de zero a dez identidade, profissionalismo, hierarquia, tipografia, consistência, legibilidade, experiência educacional, responsividade, acessibilidade e ausência de estética genérica. Justifique cada nota. Busque nove sem adulterar resultados.
4. Conduza até duas rodadas de correção e recaptura. Atribua cada falha ao cenário exato e indique o que não pôde ser testado.

## Saídas

Capturas nomeadas por tela, tamanho e tema, parecer independente e relatório de regressão em docs/.

## Critérios de aceitação

Nenhuma barreira crítica aberta para aprovação. A média não compensa perda de leitura, funcionalidade ou acessibilidade. Informe lacunas da matriz.

## Referências

Caminhos relativos à raiz do projeto. Consulte DESIGN.md, docs/design-research.md e https://www.w3.org/TR/WCAG22/.
