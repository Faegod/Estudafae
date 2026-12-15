# Revisão pedagógica independente · Redes de computadores

**Parecer de 15/12/2026.** As seis aulas atendem aos objetivos da [grade](../src/data/curriculum.json) e à [rubrica do módulo](curriculo-02.md) após os ajustes de integração. O estudante começa identificando o que muda entre dois enlaces, passa a prever endereços e saídas e termina justificando uma decisão de suporte. A prova verifica partes desse percurso. Para avaliar a capacidade de explicar e documentar decisões, é preciso ler também o produto de cada laboratório.

O revisor pedagógico, sem participação na autoria das aulas, encaminhou os achados à integração e releu os trechos corrigidos. As referências a itens abaixo seguem a ordem de cada banco em [questions.json](../src/data/questions.json), anterior ao sorteio.

## 02.01 · Camadas e encapsulamento · [07](../src/content/docs/aulas/07.mdx)

**Parecer favorável.** A conta inversa no desenho obriga o estudante a localizar as fronteiras da mensagem. Para 7 bytes de aplicação, o segmento tem 27, o pacote 47 e o quadro 65. Em dois enlaces, o desenho deve trocar os pares MAC, conservar os IPs e indicar a redução do TTL. Os itens 1 a 10 cobrem o percurso e os demais verificam custos e limites da medição.

**Ajuste de vocabulário, impacto médio.** O texto pressupunha familiaridade com enlace e roteador. Antes da viagem por duas redes, a revisão define interface, enlace, Ethernet e roteador. No laboratório e no simulador, cargas TCP de 5, 6 e 7 bytes deram quadros de 64, 64 e 65 bytes. O primeiro exige um byte de preenchimento. O programa recusou 1.461 bytes.

## 02.02 · Ethernet e redes sem fio · [08](../src/content/docs/aulas/08.mdx)

**Parecer favorável.** As plantas e as oito listas de saídas verificam a aprendizagem pelo MAC de origem. Os itens 1 a 12 tratam de encaminhamento e difusão. Os itens 13 a 20 acrescentam associação, ponte e disputa pelo canal.

**Ajuste na entrega, impacto médio.** Era possível entregar listas corretas sem explicar a relação entre Wi-Fi e VLAN. A entrega agora pede essa justificativa. No terceiro envio, observei P3 na planta original e somente P2 com P3 na VLAN 20. Sem o retorno de C, o switch voltou a replicar em P2 e P3 na planta original. No simulador, com C desconectada, a difusão chegou ao ponto de acesso sem alcançar o tablet.

## 02.03 · Endereçamento IPv4 e IPv6 · [09](../src/content/docs/aulas/09.mdx)

**Parecer favorável.** A tabela dos setores exige duas provas independentes. Os blocos precisam comportar as interfaces e ocupar intervalos distintos. Os itens 1 a 14 cobrem IPv4, dimensionamento e exceções. Os itens 15 a 20 recuperam escrita e divisão de IPv6.

**Pré-requisito oculto, impacto médio.** O simulador e os itens 8, 9 e 12 usavam *gateway* antes da aula 10. A seção sobre setores agora explica a função do roteador e por que contar a interface dele. O programa detectou a interseção do rascunho e confirmou 62 e 30 posições no plano corrigido. A troca de Arquivo para `/28` preservou a separação, mas reduziu a capacidade a 14. Das 256 redes IPv6, os índices 16 e 255 produziram os grupos `ab10` e `abff` no programa e no simulador.

## 02.04 · Roteamento e gateway · [10](../src/content/docs/aulas/10.mdx)

**Parecer favorável.** As quatro linhas da entrega permitem conferir candidatas, vencedor e vizinho. Os itens 1 a 10 distinguem especificidade de desempate. Os itens 11 a 20 separam decisão local, resolução do próximo salto e comunicação completa. A retirada da rota `/25` desviou o destino terminado em 150 para o vizinho terminado em 65. Sem a padrão, o destino `203.0.113.8` ficou sem rota.

**Interpretação da saída, impacto médio.** Ao acrescentar a segunda rota `/25`, a penúltima saída do programa também muda. O desafio revisado identifica a terceira linha como objeto da comparação e explica por que a penúltima exclui só a entrada recém-adicionada. Reproduzi o empate com métrica 90, a vitória da nova via com 89 e a troca de prefixo entre os finais 127 e 128. As variações de métrica pertencem ao programa. O simulador trabalha com a tabela fixa e permite desativar rotas.

## 02.05 · TCP, UDP e serviços de aplicação · [11](../src/content/docs/aulas/11.mdx)

**Parecer favorável.** Os itens 1 a 7 relacionam transporte a requisitos de entrega. Os itens 8 a 15 distinguem configuração e resolução de nomes. Os cinco finais verificam a resposta HTTP e a latência. Para a agenda, uma explicação suficiente atribui 25 ms ao DNS e 80 ms à abertura de TCP e TLS. O pedido HTTP continua presente nos três casos.

**Alinhamento com a rubrica, impacto médio.** Antes era possível obter os totais sem reconstruir o acesso. A entrega agora pede três linhas do tempo, com concessão válida e indicação das etapas aproveitadas em cada caso. O texto diferencia o TTL do IPv4 do tempo de cache DNS. Programa e simulador deram 160, 135 e 55 ms. Com o dobro do RTT, deram 280, 255 e 95 ms. Ao elevar somente o processamento de C para 120 ms, o programa igualou os totais de A e C por razões diferentes.

## 02.06 · Diagnóstico por camadas · [12](../src/content/docs/aulas/12.mdx)

**Parecer favorável.** O chamado exige hipótese apoiada em evidência, controle, reversão e reteste da tarefa. Os itens 1 a 12 trabalham com registros, os itens 13 a 16 com comparações e os itens 17 a 20 com validação e comunicação. A rubrica de cinco critérios permite distinguir uma hipótese plausível de um chamado que outra pessoa consegue verificar.

**Vocabulário do simulador, impacto baixo.** A seção de enlace agora explica “portadora ativa” e “sem portadora”. Conferi as cinco hipóteses dos registros interativos. No laboratório, as quatro séries deram 0/3, 3/3, 2/3 e 3/3. O primeiro 3/3 é um controle. Só o último satisfaz o aceite da estação piloto. A série vazia ficou sem dados e dois acertos em duas tentativas foram insuficientes. A segunda estação segue pendente no caso fictício.

## Evidências e limites

- Examinei os seis MDX, 54 entradas de glossário, 49 cartões e os mapas de fontes de [07 e 08](fontes-07-08.md), [09 e 10](fontes-09-10.md) e [11 e 12](fontes-11-12.md). A verificação das fontes externas cabe ao parecer técnico.
- Resolvi as 120 questões vendo somente enunciados e alternativas embaralhadas. Para reproduzir a ordem, use uma instância de `random.Random(83 * int(id))` por aula em Python 3.12 e aplique `shuffle` a uma cópia de cada lista de alternativas na ordem do banco. Depois confrontei as escolhas com a chave, o tópico e a explicação de cada item. Houve 20 concordâncias em cada aula. Não encontrei alternativa concorrente defensável nas condições dos enunciados.
- Conferi na compilação inicial e na versão corrigida os títulos, subtítulos, âncoras dos laboratórios, fórmulas KaTeX sem marca de erro, descrições e carregamento dos seis SVGs em `dist/aulas/ID/index.html`. Extraí as linhas de `.prose pre code .code`, conferi o conteúdo e os recuos com o MDX, desconsiderando linhas vazias, e executei os seis blocos e 12 variações com Python 3.12.16 em Linux. Os dados são sintéticos. Depois da nova compilação confirmei os seis ajustes também no HTML, repeti os 18 ensaios e testei novamente os simuladores. O mapa de fontes de 07 e 08 passou a indicar as seções sem marcas de código soltas.
- No Chromium com Playwright, carreguei os arquivos locais sob `/Estudafae/` em 1080 × 920, abri o primeiro cartão de cada aula, exercitei os seis simuladores e conferi o retorno ao estado inicial. Os 17 testes de `./node_modules/.bin/vitest run tests/networkModels.test.ts` passaram. A revisão de interface e o teste completo das provas têm escopo próprio.
- O parecer se limita à adequação pedagógica. Não houve aplicação com turma, medição de retenção, uso do IDLE gráfico ou observação de uma rede real.
