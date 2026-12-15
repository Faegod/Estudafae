# IT Academy | Sistema visual

## Direção

Um manual técnico interativo para ler com calma e voltar ao ponto de estudo. A marca combina camadas geométricas em azul e a assinatura IT Academy. A imagem central do painel é uma vista explodida original de processador, com detalhes em linhas azuis sobre azul-marinho. Ela acompanha o atalho da aula e nunca encobre o texto. Nos artigos, figuras explicam processos, relações de escala e decisões.

## Wireframes de composição

Cada linha indica uma faixa da tela, lida da esquerda para a direita. No celular vale a ordem da última coluna.

| Tela e faixa | Início | Centro | Fim | Celular |
| --- | --- | --- | --- | --- |
| Topo comum | Marca | Busca global | Tema e dados locais | Menu, marca, busca e tema |
| Painel superior | Navegação | Meu painel, módulo e ação de estudar | Vista técnica | Título, aula e ação |
| Painel inferior | Navegação | Lista ordenada de aulas e progresso | Revisão e atalhos | Aulas, revisão, atalhos |
| Currículo | Navegação | Sequência de módulos, requisitos, aulas e competências | Estado editorial | Uma sequência vertical |
| Aula | Currículo | Título, objetivos, texto e prática | Sumário | Sumário recolhível antes do texto |
| Simulador | Navegação | Modelo e controles | Resultado explicado | Controles e resultado adjacentes |
| Laboratório | Navegação | Tarefa, passos e comandos | Resultado esperado | Procedimento contínuo |
| Prova | Contexto da aula | Questões, alternativas e envio | Progresso | Alternativas em coluna |
| Resultado | Voltar à aula | Nota e correções | Revisão | Nota seguida de justificativas |
| Pesquisa | Contexto mantido | Campo, estado e links encontrados | Fechar | Busca e lista sem recorte |
| Anotações | Aula de origem | Editor | Persistência | Editor em largura total |

## Princípios

Priorize o próximo passo de estudo e dados efetivamente registrados. Uma ação principal por contexto. Use linhas e alinhamento para agrupar aulas, próximos passos e acessos. Reserve painéis delimitados para conjuntos interativos. Acentos tipográficos em IBM Plex Sans e detalhes técnicos em JetBrains Mono. A grade deve ceder espaço ao texto em telas estreitas.

## Aplicação dos tokens

O contrato de cores e de medidas pertence a `src/styles.css`. Declare os valores compartilhados como propriedades personalizadas na raiz e aplique o tema ao documento inteiro com `[data-theme=dark]`. As tabelas abaixo definem o uso de cada papel. Valores exatos da implementação devem ser lidos na folha de estilo para evitar duas fontes de configuração. Uma aula MDX recebe esse sistema pelo componente ou elemento semântico. Veda-se definir paleta, fonte ou margens no corpo de uma aula.

| Papel | Tema claro | Tema escuro | Função |
| --- | --- | --- | --- |
| Página e superfícies · `--bg`, `--paper` | Branco e cinza frio | Azul fechado e superfície mais clara | Separar o plano de navegação do plano de leitura |
| Texto principal · `--ink` | Azul quase preto | Branco suave | Título, corpo, enunciado e campos preenchidos |
| Texto de apoio · `--muted` | Cinza-azulado médio | Cinza-azulado claro | Referências, unidades, metadados e posição na sequência |
| Ação e seleção · `--blue`, `--soft` | Azul profundo | Azul claro | Links, foco, seção ativa e botão principal |
| Destaque editorial | Marinho com texto branco | Marinho com borda visível | Contextualizar a aula de retomada |
| Progresso · `--green` | Verde profundo | Verde claro | Conclusão e acerto acompanhados de texto ou ícone |
| Atenção | Ocre escuro | Âmbar | Limitação de um modelo e precauções |
| Erro · `--red` | Vermelho escuro | Vermelho claro | Resposta incorreta ou falha de entrada com motivo e orientação |
| Divisores · `--line` | Cinza frio claro | Cinza-azulado | Separar grupos relacionados sem encerrar cada trecho em uma caixa |

### Escala e composição

- Construa o ritmo em passos de 4 px. Use 4 a 8 px entre ícone e rótulo, 12 a 16 px em controles, 20 a 24 px dentro de grupos e 32 a 48 px entre grandes seções. Prefira unidades relativas para acomodar o tamanho de fonte escolhido.
- Aplique IBM Plex Sans regular ao corpo, peso médio à navegação e seminegrito ou negrito a títulos. Referência para leitura longa de 17 a 18 px e entrelinha próxima de 1,65. Reserve JetBrains Mono (`--mono`) para código, comandos, índices curtos e resultados tabulares. Não deixe elementos essenciais pequenos para que caibam numa linha.
- Uma coluna de aula deve acomodar aproximadamente 65 a 80 caracteres por linha em desktop. Preserve respiro adicional antes de um título. O título e o primeiro parágrafo abaixo pertencem ao mesmo grupo. Alinhe legendas, diagramas e exercícios com a coluna.
- Use uma linha fina para marcar transições. Arredondamento discreto em controles e blocos interativos. Sombras leves somente quando há alteração de plano, como na pesquisa ou no menu sobreposto. Use ícones lineares, preferencialmente Lucide, com escala e espessura consistentes. Associe um nome acessível a toda ação representada apenas por ícone.

### Faixas de composição

| Referência de largura | Layout desejado | Critério de teste |
| --- | --- | --- |
| 1.440 e 1.920 px | Navegação à esquerda, área de trabalho central e sumário da aula à direita | Em tela larga, conter o texto e preservar o alinhamento dos títulos. |
| 768 px | Recolher navegação ou sumário quando houver competição com o texto | Controles e tabelas permanecem utilizáveis em orientação vertical. |
| 390 e 430 px | Uma coluna, topo compacto, navegação recolhível, sumário ao alcance do toque | Respeitar áreas seguras e manter a página sem rolagem lateral. Permitir deslizar dentro de código e tabelas largas. |

Redimensione a tela também entre as faixas de teste. Antecipe uma quebra quando o título colidir com o controle adjacente, a ilustração atingir o texto ou as colunas de leitura se tornarem estreitas. Em aparelhos com recorte, some a margem segura à folga de elementos fixos.

## Linguagem dos componentes

| Família | Composição e função |
| --- | --- |
| LessonHeader, LearningObjectives, LessonProgress | Localização, título e ação de progresso próximos. Objetivos em verbos verificáveis. Leitura livre mesmo com desempenho inferior a 80%. |
| ConceptCard, GlossaryTerm, SourceReference | Definição destacada apenas na primeira explicação. Termo em português junto do equivalente em inglês. Referência identificada por assunto e instituição. |
| TechnicalDiagram, ComparisonTable | Figura com alternativa textual, legenda útil e indicação do sentido de leitura. Comparações com cabeçalhos semânticos e unidades explícitas. |
| CommandBlock, TerminalDemo | Bloco de código legível em ambos os temas. Distinguir instrução, ambiente necessário e resultado esperado. |
| TroubleshootingCase, PracticalLab | Separar sintoma, hipótese, teste e interpretação. Apresentar precauções antes do procedimento. |
| InteractiveSimulator | Enunciar uma pergunta verificável, associar controles às unidades e atualizar a saída perto da entrada. Descrever os limites do modelo. |
| Flashcard, Quiz, ExamResult | Separar pergunta e revelação, permitir toque no rótulo da alternativa e fornecer correção textual com oportunidade de revisão. |

## Estados e acesso

1. Identifique o item de navegação atual semanticamente e com um marcador além da cor. Ao passar o ponteiro, altere fundo ou sublinhado sem deslocar texto. No teclado, use contorno de foco visível, inclusive no tema escuro.
2. Garanta correspondência entre ordem de leitura e de foco. Ao abrir pesquisa ou um menu modal, transfira o foco e devolva-o ao acionador no fechamento. Evite que elementos fixos escondam o destino de uma âncora.
3. Para o estado inicial, explique como começar. Quando algo falhar, preserve os dados válidos e descreva a correção. Diferencie uma média real de zero de um histórico vazio.
4. Trate controles de uso frequente como alvos de aproximadamente 44 × 44 px no toque. Verifique o mínimo AA de 24 × 24 px e as exceções aplicáveis. Exija contraste de 4,5 para 1 no texto comum e 3 para 1 em texto grande e elementos visuais essenciais dos controles.
5. Respeite a redução de movimento. Evite animação ambiente, brilho, efeitos translúcidos e transições que atrasem o acesso ao conteúdo. Nenhum significado deve depender somente de cor ou movimento.
6. Para revisar a entrega, registre o tema, a largura, a tela, o estado dos dados e o problema reproduzível. Examine ao menos as nove vistas dos esquemas, a navegação por teclado, a busca sem resultados e a recuperação de erro. A meta qualitativa é 9/10, com no máximo duas rodadas de correção nesta entrega. Uma falha crítica impede o aceite visual, qualquer que seja a média.

## Extensão para Redes de computadores

Nas [capturas do primeiro módulo](docs/telas/), a lateral da aula já acomoda seis títulos e os atalhos gerais. Duplicar as linhas nessa área deslocaria os atalhos para fora da janela de 900 px. A composição preserva o módulo em estudo no contexto da aula e reserva a visão completa ao currículo. A numeração local recomeça em 01. Use **02.01** em listas que misturam módulos e separe o código do título com espaço mesmo quando o CSS estiver desativado. Os identificadores globais de URL, de 07 a 12, pertencem à navegação interna do sistema.

### Composição por estado

| Estado | Primeira faixa | Corpo | Continuidade |
| --- | --- | --- | --- |
| Painel com Redes em estudo | Módulo 02, aula local, objetivo e ação principal | Seis aulas de Redes juntas, com progresso identificado por módulo | Acesso ao outro módulo pelo currículo |
| Currículo | Totais da grade e da oferta disponível | Cada módulo disponível mostra seu próprio progresso e links. Planos permanecem com objetivos legíveis | Alternar seções pelo teclado e manter a ordem curricular |
| Aula de Redes | Retorno ao currículo, nome do módulo e posição local | Seis links na lateral, texto no centro e sumário à direita | Na fronteira entre 01.06 e 02.01 mudar o contexto junto com o título do destino |
| Simulador pronto | Título e pergunta de previsão | Controles nativos rotulados e ação de reiniciar | Valor inicial explicado e limites do modelo |
| Mudança ou erro | Mesmos controles e foco preservado | Evidência textual próxima, em região anunciada de forma discreta | Explicar a causa do resultado ou como corrigir a entrada |

Em 390 px, a referência de [simulador](docs/telas/simulador-390-light.jpg) acomoda previsão, experiência, resultado e limites em uma coluna. Permita quebrar endereços longos e empilhar controles antes de reduzir a letra. Dados tabulares usam dígitos monoespaçados. Se uma figura explicar um caminho, identifique os saltos em texto e mantenha a sequência no celular. Preserve os tokens atuais, com `--soft` para a saída, texto explícito para erros e o mesmo foco nos dois temas. Evite repetir a vista do processador como explicação de redes.
