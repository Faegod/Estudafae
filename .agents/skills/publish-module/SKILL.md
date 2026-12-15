---
name: publish-module
description: Valide localmente uma entrega e publique no GitHub Pages somente diante de autorização explícita para o destino.
---

# publish-module

## Entradas

Alterações revisadas, relatório, base da URL, branch, destino e indicação de autorização de publicação.

## Execução

1. Confira o diff, remova segredos e dados pessoais, preserve alterações de terceiros e confirme que as revisões estão registradas. Confira a origem configurada no Pages e a branch alvo.
2. Em ambiente com Node compatível, npm ci e Chromium, execute npm run check, npm test, npm run build e npm run e2e. Sirva o resultado e teste links, assets, busca e retorno de uma aula sob a base configurada.
3. Com autorização e validação concluída, integre o conjunto revisado sem force push. Acompanhe o workflow, confirme o endereço HTTPS e abra uma rota interna publicada. Sem autorização externa, entregue o pacote local.

## Saídas

Registro de comandos e resultados, artefato estático local e, se publicado, revisão Git, workflow e URL verificada.

## Critérios de aceitação

Distinguir sucesso local, envio Git e publicação efetiva. Em caso de falha, registrar a causa e preservar a última versão válida.

## Referências

Caminhos relativos à raiz do projeto. Consulte README.md, .github/workflows/, https://docs.astro.build/en/guides/deploy/github/ e https://docs.github.com/pages.
