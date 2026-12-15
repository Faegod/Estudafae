# Redes de computadores · progressão e critérios de aprendizagem

## Decisão de escopo

Na revisão inicial de 15/12/2026, as seis aulas de Fundamentos tinham título correspondente à [grade](../src/data/curriculum.json), rota e dados. A primeira lacuna era **02.01**. Esta entrega abrange a sequência até **02.06**. Ao concluir a integração, a próxima pauta passa a ser **03.01 · Edições, instalação e recuperação**, com 01.04 e 01.05 como referências diretas. As demais aulas do roteiro permanecem planejadas.

O estudante chega de [representação de dados](../src/content/docs/aulas/02.mdx) sabendo converter bases e separar campos com máscaras. Em [sistemas operacionais](../src/content/docs/aulas/03.mdx) já seguiu uma solicitação entre aplicação, núcleo e dispositivo. Redes aproveita essas duas experiências para acompanhar bytes entre máquinas. O Python dos laboratórios funciona como instrumento de conferência. A habilidade avaliada é interpretar o experimento, sem exigir que o aluno já tenha cursado Programação.

## Mapa de objetivos e rubrica de prática

Para cada aula, peça o produto da terceira coluna antes de mostrar a resposta. Use um ponto por critério demonstrado. Com zero, refaça o exemplo resolvido. Com um, varie uma entrada e justifique a diferença. Com dois, procure repetir o raciocínio em outro caso. Essa orientação serve ao estudo e não altera a nota da avaliação nem o acesso à aula seguinte.

| Grade e ID | Retomar | Produto verificável | Critério 1 | Critério 2 |
| --- | --- | --- | --- | --- |
| 02.01 · 07 | 01.02 e 01.03 | Desenho da viagem de uma requisição | Nomeia unidades em ordem até o meio e explica o caminho inverso | Distingue dados úteis de campos adicionais e indica o que muda ao cruzar um roteador |
| 02.02 · 08 | 02.01 | Planta com estações, portas, ponto de acesso e limites da difusão | Justifica a saída de um quadro a partir da aprendizagem do comutador | Distingue associação sem fio de alcance na rede e identifica onde termina a difusão |
| 02.03 · 09 | 01.02 e 02.02 | Plano de endereçamento de dois setores | Calcula limites de prefixos e capacidade segundo a família e o tipo de rede | Justifica tamanhos e demonstra que as faixas propostas não se sobrepõem |
| 02.04 · 10 | 02.03 | Tabela anotada para dois destinos | Marca prefixos compatíveis e justifica a escolha mais específica | Prevê entrega direta, próximo salto ou ausência de rota, conforme o caso |
| 02.05 · 11 | 02.04 | Linha do tempo comentada do acesso a um site | Separa configuração, resolução de nomes e requisição de aplicação, explicitando o que já estava disponível | Compara as garantias de TCP e UDP e explica o que influencia o tempo observado |
| 02.06 · 12 | 02.01 a 02.05 | Chamado de suporte com registros de exemplo | Distingue fato de hipótese e usa uma evidência para descartar uma causa concorrente | Propõe intervenção reversível, critério de êxito e verificação do serviço original |

Na atividade final, use também os critérios de registro do chamado propostos na própria aula. Uma coincidência entre a resposta e o diagnóstico esperado sem evidência ainda requer revisão. A competência de modelar o percurso começa em 02.01 e 02.02. Dimensionar redes em 02.03 dá significado à seleção de rota em 02.04. Em 02.05 e 02.06 a tarefa passa de prever um percurso a explicar uma interrupção.

## Auditoria da sequência

A conferência local leu os campos `requires` dos módulos e das aulas da grade. Para reproduzi-la, numere os módulos e suas aulas a partir de 1, expanda cada intervalo inclusivo e confira se cada destino existe e antecede a origem. Em um requisito com alternativas, conte cada referência escrita, mesmo quando experiência equivalente é admitida. Os pré-requisitos orientam a leitura.

Foram verificados 12 módulos, 72 títulos distintos de aulas, 30 referências entre módulos e 128 referências entre aulas. Todas apontam para itens anteriores. Essa ordem estrita exclui ciclos. A existência da referência na grade não implica disponibilidade de uma página.

| Módulo | Base recomendada na grade | O que muda na tarefa |
| --- | --- | --- |
| 01 · Fundamentos | Entrada livre | Relacionar bits, componentes, sistema e medições |
| 02 · Redes | 01 | Acompanhar e diagnosticar uma comunicação entre máquinas |
| 03 · Windows | 01 e 02 | Usar resolução de nomes de 02.05 na organização de um domínio em 03.04 |
| 04 · Linux | 01 e 02 | Confrontar o diagnóstico de 02.06 com serviços, métricas e registros em 04.06 |
| 05 · Programação | 01 e prática de terminal | Passar de interpretar exemplos a escrever e testar automações. Em 05.01 cabe experiência equivalente a 04.02. Em 05.06 há alternativas entre 03.06 e 04.06 |
| 06 · Bancos de dados | 01 e 05 | Preservar relações e consistência para além de um arquivo isolado |
| 07 · Desenvolvimento | 02, 05 e 06 | Projetar contratos HTTP em 07.03 com base no acesso explicado em 02.05 |
| 08 · Virtualização | 01, 02, 04, 06 e 07 | Aplicar a escolha de rota de 02.04 a máquinas virtuais em 08.02 |
| 09 · Nuvem | 02 e 08 | Projetar caminhos alternativos entre zonas em 09.02. As bases de 04, 06 e 07 já aparecem em 08 |
| 10 · Segurança | 02, 04 e 09 | Relacionar comunicação de 02.05 e proteção dos dados em trânsito em 10.03 |
| 11 · DevOps | 07 a 10 | Medir disponibilidade e planejar reversões em uma entrega |
| 12 · IA e agentes | 05 a 07, 10 e 11 | Avaliar acurácia, custo, latência e impacto em casos separados |

## Continuidade do estudo

A identificação editorial 02.01 corresponde à rota `aulas/07/` sob a base do site, e 02.06 a `aulas/12/`. Renumerar 01 a 06 mudaria o significado das URLs antigas, das notas e das tentativas salvas. Também invalidaria a relação entre cada cartão e sua agenda de revisão. Preserve a ordem dos cartões anteriores. Para conferir a integração, restaure um histórico do módulo 01, registre uma atividade de Redes, recarregue e confira separadamente os totais dos dois módulos. A validação de uma aula exige testar também o retorno ao currículo e as transições nos dois sentidos entre 01.06 e 02.01.
