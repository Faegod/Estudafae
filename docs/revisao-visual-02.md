# Parecer visual independente do módulo 02 · Redes de computadores

**Parecer após duas rodadas de correção** — Não encontrei barreira crítica aberta nos fluxos examinados. A versão inicial impedia comparar dados em 12 tabelas. O reteste confirmou a apresentação em colunas e o acesso aos dados por teclado. A legibilidade de figuras pequenas e a descoberta da rolagem interna ainda merecem atenção.

Conduzi a revisão sem participar da implementação. Usei como referências [o sistema visual](../DESIGN.md) e [a pesquisa de experiência de estudo](design-research.md). As notas representam julgamento visual e de interação, sem pretensão de certificar conformidade integral com a WCAG.

## Amostra e reprodução

Após gerar o site com `npm run build`, execute `SCREEN_MODULE=02 FULL_MATRIX=1 npm run e2e` com Chromium disponível. Para selecionar um executável local, defina também `CHROME_BIN`. Os testes usam a base `/Estudafae/`. Inspecionei as capturas em folhas de contato por largura, com amostras em resolução original, e fiz verificações adicionais em navegador sobre o mesmo site estático. O perfil de teste usou dados fictícios. As questões, alternativas e notas variam entre execuções.

| Conjunto final | Telas e estados examinados | Tamanhos e temas |
| --- | --- | --- |
| 90 imagens em `test-results/redes/<vista>-<largura>-<tema>.jpg` | Painel com retomada da aula 02.03, currículo aberto em Redes, início da aula, simulador IPv4, laboratório, anotação preenchida, prova iniciada, correção e pesquisa por “prefixo” | 390 × 844, 430 × 932, 768 × 1024, 1440 × 900 e 1920 × 1080, cada um em claro e escuro |
| 65 imagens em `test-results/figuras/` | Diagramas e simuladores das seis aulas, mais o painel após visitar 02.06. Arquivos `fig-<id>-<largura>.png`, `sim-<id>-<largura>.png` e `painel-<largura>.png` | Escuro em 390 × 900 e 768 × 1024. Claro em 430 × 900, 1440 × 1024 e 1920 × 1024 |
| Sondas adicionais | As 12 tabelas das rotas 07 a 12, menu, sumário, busca vazia e com resultados, hipótese incorreta e correção, IPv6, ampliação, foco, código e download | Chromium com celular e toque emulados, 390 × 844 escuro. Verificação da largura do documento nas seis aulas em ambos os temas, em 15 larguras de 320 a 1920 px |

A amostra preservada inclui [painel](telas/redes/dashboard-1440-light.jpg), [currículo](telas/redes/curriculo-768-dark.jpg), [aula](telas/redes/aula-1440-dark.jpg), [simulador](telas/redes/simulador-390-light.jpg), [laboratório](telas/redes/laboratorio-768-light.jpg), [anotações](telas/redes/anotacoes-390-dark.jpg), [avaliação](telas/redes/avaliacao-430-dark.jpg), [resultado](telas/redes/resultado-390-light.jpg), [pesquisa](telas/redes/pesquisa-430-light.jpg) e [diagrama de diagnóstico](telas/redes/fig-12-390.png). As capturas de viewport só cobrem parte do artigo longo. Para reproduzir as verificações das tabelas, percorra os elementos `.prose table` nas seis aulas. As sondas adicionais são descritas abaixo e não integram as 155 capturas dos testes.

## Achados e retestes

| Cenário | Problema observado | Resultado do reteste |
| --- | --- | --- |
| Aulas 07 a 12, 390 × 844 escuro | Na versão inicial, as 12 tabelas eram parágrafos com barras verticais e traços. Em 09, a operação AND aparecia em texto corrido, sem alinhar os octetos com seus equivalentes decimais. | A primeira rodada restaurou tabelas e cabeçalhos. Contei, em ordem de aula, 4, 2, 1, 2, 1 e 2 tabelas. |
| Pesquisa, 390 × 844 escuro e 430 × 932 claro | Ao buscar “prefixo”, o índice juntava o fim do termo inglês ao início da definição, como em “prefixParte”. | Na primeira rodada, “Network prefix Parte inicial” passou a ter a separação correta. No reteste final, uma consulta sem correspondências mostrou “Nenhum resultado”. Trocar o termo por “prefixo” trouxe dez resultados. |
| Tabelas de 07, 10 e 12, 390 × 844 escuro | Na primeira rodada, a terceira tabela de 07 quebrava 100 em duas linhas. A primeira de 10 separava o zero de lan0 e a de 12 dividia SERVFAIL. | Na segunda rodada, os três valores ficaram inteiros. Cinco tabelas precisaram de rolagem interna. A seta direita avançou 23 px na segunda de 07, 20 px na segunda de 08, 40 px nas duas de 10 e 19 px na primeira de 12. O documento manteve 390 px. |
| Figura 12, 390 × 844 escuro com emulação móvel | Inicialmente a figura ocupava 328 px para 674 px de origem. A primeira rodada reduziu a origem para 419 px, mas abrir o SVG isolado acionava a escala móvel de 0,398 e reduzia a imagem a cerca de 167 px. | Na segunda rodada, o diálogo exibiu 524 px de imagem em uma área de 340 px. Com Tab e setas, desloquei a figura 40 px em cada eixo. Escape e o botão Fechar devolveram o foco a “Ampliar diagrama” e preservaram o ponto de leitura. |
| Menu de 12, 390 × 844 escuro | Depois de abrir o menu com Enter, eram necessários quatro avanços por Tab para chegar ao currículo. | Na segunda rodada, o foco passou diretamente para o currículo. Tab seguiu para as aulas em ordem e Escape voltou ao botão Menu. |

## Notas finais

| Dimensão | Nota de 0 a 10 | Evidência e motivo |
| --- | ---: | --- |
| Identidade | 9 | Em `dashboard-1440-light`, a topologia com roteador, switches e estações identifica o módulo e acompanha a marca de camadas. Em 390 px continua separada da ação de retomar. |
| Profissionalismo | 9 | Em `laboratorio-430-light`, a tarefa, o ambiente e o arquivo para baixar precedem o código. A versão de 390 px quebra o nome do arquivo em duas linhas, sem perder o destino. |
| Hierarquia | 9 | Em `aula-1440-light`, a seleção da aula à esquerda e o marcador da seção à direita distinguem os dois níveis de orientação. Em 768 px o sumário recolhido libera a coluna principal. |
| Tipografia | 9 | Em 390 px, o corpo da aula usa IBM Plex Sans a 16,88 px com entrelinha de 29 px. Os dígitos monoespaçados facilitam comparar máscaras e prefixos. Em 1440 px a coluna ficou em 803 px. |
| Consistência | 9 | O currículo emprega 02.03 e o contexto da aula identifica módulo 02 e aula 03. Busca, glossário e lista de aulas preservam os mesmos termos. |
| Legibilidade | 8 | A figura 12 melhorou com a redução dos rótulos e a ampliação. A figura 10 ainda passa de 443 para 328 px no celular e requer ampliação para ler os ramos com conforto. |
| Experiência educacional | 9 | O simulador 09 mostrou que um /27 oferece 30 endereços utilizáveis e faltam 20 para a demanda. A correção da prova identifica escolha, resposta e justificativa. A nota baixa mantém aberta a revisão. |
| Responsividade | 9 | Sem rolagem lateral da página nas larguras conferidas. As colunas das tabelas mantiveram os dados inteiros e o endereço IPv6 completo coube com quebra de linha no simulador. |
| Acessibilidade | 8 | Foco visível no teclado, retorno do foco após fechar menu, busca e figura, correção textual além das cores. Em 390 px, a rolagem das tabelas e da imagem ampliada ainda depende de perceber que há conteúdo além da borda. |
| Ausência de estética genérica | 9 | A visualização do tempo em `sim-11-390` distingue DNS, TCP, TLS, HTTP e servidor em milissegundos. Os destaques representam as variáveis do problema e a média sem histórico aparece como traço. |

## Interação e limites da revisão

- No tema escuro a 390 px, o sumário levou ao título de simuladores cerca de 78 px abaixo do topo, livre do cabeçalho. O menu mediu 44 × 44 px. Os controles do simulador 09 tinham 44 px de altura. A prova transferiu o foco ao primeiro enunciado e, após o envio, ao título da nota.
- Na aula 12, escolhi “Rota” por toque e depois “Resolução de nomes” por teclado. A região de estado passou de “Reveja a hipótese” a “Hipótese sustentada” e explicou a evidência. O arquivo `redes-02-06.py` foi baixado pelo link do laboratório. A seta direita avançou o bloco de código 40 px.
- Com as cores computadas em 09 a 390 px, o texto de corpo atingiu contraste de 15,06 para 1 no claro e 14,36 para 1 no escuro. O botão de endereço selecionado atingiu 5,44 e 6,10 para 1. A amostra cobre esses pares em repouso. Com redução de movimento ativada, a consulta a animações ativas na tela de resultado retornou zero.
- O zoom visual de 200% foi emulado no Chromium. A largura visível caiu de 390 para 195 px, com deslocamento para explorar a área ampliada. Testei separadamente a reorganização da página até 320 px. Não houve ensaio em aparelho físico, área segura com recorte real, Safari, leitor de tela ou com estudantes.
- Na próxima avaliação, vale observar se a turma encontra a última coluna de “Quatro consultas resolvidas” e os ramos laterais da figura 12 sem ajuda. Um aviso de rolagem quando houver conteúdo excedente pode tornar esse gesto mais fácil de descobrir.
