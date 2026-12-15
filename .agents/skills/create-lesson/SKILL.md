---
name: create-lesson
description: Produza uma aula completa ou execute o pedido “crie a próxima aula”, desde a pauta até a revisão e o build.
---

# create-lesson

## Entradas

Módulo e aula opcionais. Na ausência, confronte o currículo com as rotas existentes e selecione o primeiro objetivo ainda sem aula.

## Execução

1. Consulte $audit-curriculum e registre o ID estável, as dependências e a evidência esperada de aprendizagem. Se a aula já existe, detecte o que falta antes de editar.
2. Execute $research-topic. Divida fontes, práticas e avaliação entre responsáveis distintos, reservando o MDX ao professor e a integração dos arquivos compartilhados a uma única pessoa.
3. Produza o capítulo e os dados conforme o guia. Integre $create-lab, $create-exam e, se houver um modelo útil, $create-simulator. Utilize exclusivamente componentes educacionais e tokens existentes. Se faltar uma variante, proponha uma extensão reutilizável antes de aplicá-la.
4. Solicite $review-lesson a revisores independentes e $review-educational-ui para a experiência renderizada. Corrija, reteste e encaminhe a $publish-module para validação local. Publicação externa exige autorização.

## Saídas

MDX, dados didáticos, banco de questões, integração nas rotas, testes e relatório com revisões e lacunas.

## Critérios de aceitação

Todos os objetivos têm evidência de domínio. O leitor consegue chegar pela busca e pelo currículo. Nenhum erro técnico conhecido permanece e os revisores registraram as verificações executadas.

## Referências

Caminhos relativos à raiz do projeto. Consulte src/data/curriculum.json, src/components/Education.tsx, DESIGN.md e docs/authoring.md.
