# Parecer visual independente

O revisor não participou do design nem da implementação. Esta avaliação usa a interface produzida pelo build do Astro e servida com a base `/Estudafae/`. É uma apreciação heurística. A meta é 9 de 10 em cada critério.

## Amostra e reprodução

A execução de `FULL_MATRIX=1 npm run e2e` em Chromium gera `test-results/screens/<vista>-<largura>-<tema>.jpg`. Os temas são `light` e `dark`. Os nomes das vistas são `dashboard`, `curriculo`, `aula`, `simulador`, `laboratorio`, `avaliacao`, `resultado`, `pesquisa` e `anotacoes`. Use dados de teste em um perfil limpo. O sorteio muda os enunciados e notas na captura de resultado.

A primeira matriz completou dez casos. As 90 capturas foram comparadas em folhas de contato por largura. Para ler texto, conferir rótulos e avaliar diagramas, a inspeção usou ainda amostras em resolução original. Não houve extrapolação horizontal do documento nas nove vistas em 390 × 844, 430 × 932, 768 × 1024, 1440 × 900 e 1920 × 1080, nos dois temas. A matriz concentra as interações na primeira aula. Uma inspeção adicional conferiu a largura de imagem, código e documento nas seis aulas em 390 px.

## Primeira leitura

| Critério | Nota inicial | Evidência |
| --- | ---: | --- |
| Identidade própria | 9 | Em `dashboard-390-light` a marca de camadas e o desenho explodido da CPU se reconhecem em pouco espaço. |
| Profissionalismo | 8 | Em `aula-1440-light` o cabeçalho mantém a coluna de leitura livre, mas a busca muito larga quebra “Meus dados” em duas linhas. |
| Hierarquia visual | 9 | A aula, a ação principal e a sequência do módulo aparecem em ordem no painel. Na leitura, o destaque de seção no sumário ajuda a localizar o estudante. |
| Tipografia | 9 | A diferença entre enunciado, alternativa e explicação se conserva nos dois temas. O terminal tem ritmo e fonte distintos da prosa. |
| Consistência | 8 | A pesquisa de “memória” em `pesquisa-430-dark` misturou “11 results for” com os títulos e controles em português. |
| Legibilidade | 7 | O texto da aula é confortável. O diagrama de triagem da aula 06 perde legibilidade na coluna estreita. |
| Experiência educacional | 9 | O simulador destaca a origem do bloco e sua latência. A correção distingue resposta escolhida, resposta esperada e justificativa. |
| Responsividade | 8 | O sumário se recolhe no celular, as alternativas continuam tocáveis e as tabelas se mantêm na coluna. Em 768 px a busca tem um campo largo apenas com a lupa. |
| Acessibilidade | 7 | O resultado inclui “Acertou” ou “Errou” além da cor. Houve divergência de nome acessível no gatilho de busca, verificada com axe. |
| Ausência de estética genérica de IA | 9 | A ilustração tem relação com o conteúdo e a sequência de aulas ordena a tela. O painel não recorre a métricas inventadas nem a efeitos decorativos. |

## Correções solicitadas

1. **Leitura de diagramas.** Em 390 px o SVG da aula 06 passou de 808 para 328 px úteis. Letras de 16 px na origem caíram para cerca de 6,5 px. Oferecer ampliação em tamanho natural e manter a descrição textual. Nas aulas 01 a 06 há linhas de código maiores que o quadro. A rolagem interna preserva o código. Sinalizar essa possibilidade ajuda usuários de aparelho móvel.
2. **Busca acessível.** No painel, currículo e aulas 01 e 06 a verificação axe em 1440 × 900 retornou `label-content-name-mismatch` em `button[data-open-modal]`. Sincronizar a frase aparente e o nome acessível, evitando texto extra em pseudoelemento.
3. **Cabeçalho.** Reservar espaço para “Meus dados” e mostrar um rótulo junto à lupa de tablet. A implementação original de Starlight usa `display: contents` no contêiner de busca. A largura declarada no contêiner não limitava o botão.
4. **Localização.** Traduzir mensagens de contagem, carregamento, ausência de resultados e limpeza do Pagefind. Testar um termo com vários resultados e outro sem correspondências.

A classificação inicial não libera a versão sem a correção da leitura e da busca. A verificação cobre Chromium em viewports simulados, sem teste físico em iPhone, Safari, leitor de tela ou turma de usuários. Testes automatizados de acessibilidade não asseguram conformidade integral com WCAG.

## Reteste da primeira rodada

- O cabeçalho passou a preservar “Meus dados” em uma linha a 1440 px e o campo exibe “Pesquisar aulas e recursos” a 768 px. Na largura de 390 px a busca continua acessível pela lupa.
- A consulta `memória` exibiu “11 resultados para memória”. O termo `zzzzzzzzzqqqqqqxx` exibiu “Nenhum resultado”. Os controles de limpar e cancelar também aparecem em português.
- Em 390 px, “Ampliar diagrama” na aula 06 abriu o SVG em tamanho natural, com letras de 16 px e rolagem para explorar os ramos. O laboratório da aula 01 passou a orientar o gesto lateral junto ao bloco de código.
- O teste de nome acessível continuou sinalizando o atalho do botão. Uma prova isolada no DOM confirmou que a forma exibida, com as duas teclas concatenadas, compunha o texto esperado pelo teste. A correção de produção precisa ser retestada.

## Reteste da segunda rodada e parecer

Na primeira rodada, a varredura ampliada em largura de celular também apontou `scrollable-region-focusable` nos blocos de código e em uma expressão KaTeX da aula 05. A segunda correção acrescentou o atalho ao nome do gatilho de busca e habilitou foco nas regiões com conteúdo horizontal excedente.

O revisor executou uma nova varredura axe com as regras `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` e `wcag22aa` no painel, currículo e aulas 01, 05 e 06. Em 1440 × 900 claro e 390 × 900 escuro, os dez casos retornaram zero violações detectadas. Em 390 px, a seta direita avançou o bloco de terminal da aula 05 em 40 px com foco de teclado. A altura de 900 px foi usada apenas nesta sonda adicional.

| Critério após as duas rodadas | Nota / 10 | Fundamentação |
| --- | ---: | --- |
| Identidade própria | 9 | Marca e ilustração preservadas. |
| Profissionalismo | 9 | Cabeçalho sem quebra no link de dados. |
| Hierarquia visual | 9 | Ações, títulos e sequência mantiveram a ordem visual. |
| Tipografia | 9 | O ajuste da busca preserva a hierarquia dos títulos e do corpo. |
| Consistência | 9 | Contador e estado vazio da pesquisa em português. |
| Legibilidade | 8 | O SVG pode ser ampliado. A visão inicial da árvore da aula 06 ainda exige uma ação extra no celular para ler rótulos pequenos. |
| Experiência educacional | 9 | Diagramas acessíveis em tamanho natural e orientação para navegar no terminal. |
| Responsividade | 9 | O campo de tablet recuperou sua identificação e a página mantém as margens móveis. |
| Acessibilidade | 8 | Os dois problemas constatados foram resolvidos. A experiência de explorar um SVG grande fora da página ainda merece teste com leitores de tela móveis. |
| Ausência de estética genérica de IA | 9 | Mantida a composição com ilustração técnica, sequência de estudo e hierarquia editorial. |

Não identifiquei bloqueio visual residual nos estados verificados. A meta de 9 foi alcançada em oito critérios. A próxima avaliação deve observar usuários lendo o diagrama 06 no iPhone e alternando entre a figura e o parágrafo que a explica.
