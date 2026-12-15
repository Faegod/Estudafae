# Revisão técnica independente · Redes de computadores

**Parecer de 15 de dezembro de 2026.** As aulas 02.01 a 02.06 passaram pela revisão técnica após os ajustes e retestes indicados abaixo. Não identifiquei erro técnico pendente nesse recorte. A decisão de publicação cabe à integração.

## Escopo e método

Fiz a revisão como agente técnico independente da autoria. Examinei a [grade e a rubrica](curriculo-02.md), os seis MDX, 49 cartões, 54 termos de glossário, as referências, os laboratórios, os [modelos](../src/components/networkModels.ts), os [controles](../src/components/NetworkSimulator.tsx) e os [testes dos modelos](../tests/networkModels.test.ts). Apenas o parecer foi escrito por mim no repositório. Os autores e a integração aplicaram as mudanças nos materiais.

Para cada aula recebi 20 questões em ordem de banco com alternativas embaralhadas. Gravei a sequência de 20 letras antes de abrir a respectiva chave. Houve **20 de 20 coincidências em cada aula**, totalizando 120. Depois conferi os enunciados, as quatro alternativas, os tópicos e as justificativas no [banco](../src/data/questions.json). As letras dependem da permutação, por isso a discussão abaixo usa o número do item. Na última comparação, reli também o distrator revisado de 07.04 e o enunciado de 12.18. As respostas continuaram únicas nos cenários descritos.

Executei cada bloco Python completo em um diretório temporário distinto com CPython 3.12.16 para Linux, com as opções `-I -B`. Repeti os casos de fronteira em cópias. Os dados são sintéticos. Não houve tráfego de laboratório, alteração de interfaces, acesso a uma rede de produção ou medição de desempenho real. A execução não cobre o editor gráfico IDLE, Windows ou macOS.

## 02.01 · Camadas e encapsulamento

**Aprovada.** Verifiquei no [mapa de fontes](fontes-07-08.md) e nas RFCs 1122, 9293, 768, 791, 1812 e 894 as unidades de dados, a ausência de fronteiras entre escritas TCP, os campos de controle e o encaminhamento. A [errata 5141](https://www.rfc-editor.org/rfc/inline-errata/rfc894.html) resolve a troca de mínimo por máximo no texto original da RFC 894. O cenário limita o pacote IP a 1.500 bytes.

- Na [aula 07](../src/content/docs/aulas/07.mdx), a mensagem de 100 bytes chega a 120 no segmento, 140 no pacote e 158 no quadro com FCS. Os 1.264 bits exigem 12,64 µs a 100 Mbit/s. A parcela de dados úteis é cerca de 63,3%. O diagrama troca o quadro no roteador. O exemplo mantém IPs e portas e reduz o TTL de 64 para 63.
- O laboratório produziu quadros de 64, 64, 65, 158, 64 e 1.518 bytes. A carga TCP de 1.461 foi recusada. O modelo reproduziu 8.796 combinações de transporte, carga e taxa, conferidas pela fórmula independente que toma o maior valor entre 64 e a carga acrescida de 58 bytes em TCP ou 46 em UDP.
- O item 4 continua exigindo a leitura do cabeçalho pelo TCP após o IPv4. Nos itens 14 e 15, os preenchimentos são 14 e 6 bytes. O item 17 exige 80 µs. A identificação das seções das RFCs foi corrigida no mapa.

## 02.02 · Ethernet e redes sem fio

**Aprovada após correção da referência e do título da tabela.** O endereço anterior do manual sobre BSSIDs levou à página genérica de suporte. Confirmei na [página 8 do guia da Cisco](https://www.cisco.com/c/en/us/td/docs/routers/access/wireless/software/guide/ServiceSetID.pdf#page=8) o suporte a vários BSSIDs. O novo link está no [mapa](fontes-07-08.md), nos dados e no HTML. A [aula 08](../src/content/docs/aulas/08.mdx) enumera três unicasts e uma difusão, em acordo com as quatro linhas.

- A planta e o modelo associam P1 a A, P2 a B e P3 ao AP. Com P3 na VLAN 10, observei as saídas P2 e P3, depois P1, depois P3 e finalmente P2 e P3. Com P3 na VLAN 20, obtive P2, nenhuma, P2 e P2. Sem a resposta de C, o envio seguinte de A para C volta a alcançar P2 e P3. C desconectada deixa o AP apto a receber uma cópia, sem entrega ao tablet.
- A documentação Cisco e Meraki distingue a associação da posterior liberação de dados no fluxo WPA2 estudado. A divisão entre VLANs não reserva tempo de rádio. Restam no máximo 20 ms de 100 após ocupações disjuntas de 35 e 45 ms. No item 19, a divisão ideal de 120 ms por quatro dá 30 ms.

## 02.03 · Endereçamento IPv4 e IPv6

**Aprovada após alinhar o simulador e a justificativa do item 9.** O controle inicial fixava o octeto em 77, o que impedia conferir os dois setores. Na [aula 09](../src/content/docs/aulas/09.mdx) e na interface atual, os octetos 1, 33 e 77 permitem comparar a proposta, o conflito e a correção. A justificativa distingue a demanda de 50 e 20 interfaces na questão da capacidade de 62 e 30. No laboratório, a segunda demanda é de 24. Reli também o cartão sobre o uso único de `::`.

- Confirmei as regras do [mapa](fontes-09-10.md) nas RFCs 4632, 3021, 4291, 5952 e 6177. O diagrama reparte o /24 em 64 + 32 + 32 + 128 endereços contíguos sem interseção. No laboratório, a comparação de sobreposição retornou `True False`. As faixas de interfaces são .1 a .62 e .65 a .94. Na variante /28 restam 14 posições.
- Comparei o modelo com a biblioteca Python `ipaddress` para os 256 octetos em cada prefixo de /24 a /32, totalizando 2.304 casos, incluindo as duas pontas de /31 e o destino único de /32. Conferi todas as 256 redes /64 do /56 e seus endereços finais. O quarto grupo da rede de índice 16 é `ab10` e o da última é `abff`. IPv6 não reserva uma difusão dirigida.

## 02.04 · Roteamento e gateway

**Aprovada após alinhar os destinos.** A primeira versão da [aula 10](../src/content/docs/aulas/10.mdx) pedia dois alvos ausentes no seletor. Reexecutei o bloco com os quatro alvos finais e selecionei cada um no navegador. Para `192.0.2.80`, `198.51.100.70`, `198.51.100.150` e `203.0.113.8`, os vizinhos terminam respectivamente em .80, .65, .66 e .65.

- O [mapa de fontes](fontes-09-10.md) corresponde à decisão por prefixo mais longo da RFC 1812, seção 5.2.4.3, e à restrição de métricas comparáveis. O diagrama cobre ausência de rota, entrega direta e entrega via gateway. ARP e ND aplicam-se ao vizinho escolhido nos respectivos cenários. O exercício de IPv6 segue a RFC 7608.
- No Python, retirar /25 levou o destino .150 à rota /24. Sem /0, faltou rota a `203.0.113.8`. O limite .127 para .128 mudou a seleção de /24 para /25. Duas vias /25 com métrica 90 resultaram em empate e a alternativa de métrica 89 venceu na variação seguinte. Comparei a seleção e a lista de candidatas do modelo com `ipaddress` nos quatro destinos e nos dois limites, com as oito combinações de rotas opcionais, totalizando 48 casos.
- O item 17 resulta em TTL 4 após três roteadores a partir de 7. Os dois switches de enlace não alteram o contador. A ausência de resposta de um vizinho por si só não remove uma rota instalada.

## 02.05 · TCP, UDP e serviços de aplicação

**Aprovada após precisar a condição do cache.** O SVG da [aula 11](../src/content/docs/aulas/11.mdx) agora exige endereço válido para seguir diretamente a TCP e TLS. Uma resposta negativa em cache não satisfaz essa condição. As RFCs 9293 e 8446, figuras 6 e 1, respectivamente, sustentam as trocas do [mapa](fontes-11-12.md). O cálculo supõe HTTP/1.1, nova conexão TCP e TLS 1.3 completo sem rodadas extras.

- Com SYN 100 e bytes 101 a 200, o ACK esperado é 201. A lacuna seguinte impede avançar até que a sequência esteja completa. No item 3, SYN 700 e 50 bytes dão ACK 751. No item 4, o primeiro byte faltante é 300.
- Conferi a concessão inicial, a renovação, as opções DHCPv4 1, 3 e 6, os tipos DNS A e AAAA e a distinção entre expiração, resposta negativa e falha do servidor. A RFC 7766, seção 5, permite iniciar DNS por TCP. As RFCs 9110, 9114 e 9000 sustentam os status HTTP e a distinção entre HTTP/3 sobre QUIC e o modelo de tempo.
- Obtive 160, 135 e 55 ms. Dobrar o RTT produziu 280, 255 e 95 ms. Ao elevar somente o processamento de C para 120 ms, C voltou a 160 ms. Testei no modelo as três modalidades, RTT de 1 a 200 e processamento de 0 a 200 ms em passos unitários. As 120.600 combinações coincidiram com as fórmulas de três viagens com e sem custo de DNS e de uma viagem em conexão reutilizada.

## 02.06 · Diagnóstico por camadas

**Aprovada após delimitar a janela de aceite.** A primeira redação permitia somar o último sucesso das 09h16 aos dois da variante das 09h20. O [texto final](../src/content/docs/aulas/12.mdx) exige três sucessos consecutivos na mesma janela e em cada estação afetada. A segunda estação continua pendente no caso fictício. O controle com IP fixado e a página de login não contam para o aceite.

- Na execução obtive 0 de 3, 3 de 3, 2 de 3 e 3 de 3. A série vazia indicou ausência de dados. Com duas respostas válidas em duas tentativas, a taxa chegou a 100% sem atender ao critério. O item 18 revisado compara 60% e 80%, diferença de 20 pontos percentuais.
- Acompanhei no diagrama as quatro saídas e conferi as cinco hipóteses em cada um dos cinco registros do simulador. Cada registro tem uma única alternativa sustentada. Em ordem, são resolução de nomes, enlace, serviço disponível, serviço HTTP e rota. A separação entre o eco ICMP e a entrega HTTP e a diferença entre NXDOMAIN, ausência do tipo solicitado e SERVFAIL são compatíveis com as RFCs 792, 1035, 2308 e 9110 do [mapa](fontes-11-12.md).

## Conferência do artefato

Comparei o HTML de `dist/aulas/07` a `dist/aulas/12` com os fontes. Os seis blocos Python preservaram o conteúdo e o recuo. Os seis SVGs corresponderam ao código Mermaid, aos rótulos dos nós, à contagem de arestas e às descrições de cada figura. Conferi 39 expressões ou símbolos KaTeX sem marcação de erro e a presença dos 61 vínculos das listas de fontes, contando as repetições entre aulas.

Abri o artefato local com Playwright e Chromium 158.0.8127.0 em Linux, em 1.200 × 900, sob `/Estudafae/`. O navegador recebeu os arquivos diretamente de `dist`, sem publicação. Em cada aula verifiquei o carregamento da figura, alterei os controles e confirmei o retorno ao resultado inicial com **Reiniciar**. Não houve exceção de página registrada. A inspeção técnica complementa os [testes de integração](../tests/redes.spec.ts) e a revisão visual independente. Ela não certifica um servidor remoto nem o comportamento de equipamentos físicos.
