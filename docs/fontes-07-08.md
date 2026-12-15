# Redes de computadores · evidências das aulas 02.01 e 02.02

Consulta em 15 de dezembro de 2026. As referências foram abertas durante a autoria. Os exemplos da biblioteca são fictícios. Os testes abaixo executam cálculos locais sobre entradas fixas. Nenhum resultado equivale à observação de uma rede real.

## 02.01 · Camadas e encapsulamento

| Trecho da aula | Documento e seção consultada | Evidência e limite |
| --- | --- | --- |
| Função das camadas | [IETF · RFC 1122, arquitetura e unidades de dados](https://www.rfc-editor.org/rfc/rfc1122.html), seções 1.1.3 e 1.3.3 | Vocabulário de segmento, datagrama e quadro. Para o TCP prevalece a RFC 9293. |
| Modelo em cinco partes | [IBM · Camadas do modelo OSI](https://www.ibm.com/think/topics/osi-model), camadas 1 a 7 | A parte física trata de bits e sinais. A tabela separa o meio físico para estudar a entrega, sem equiparar a pilha Internet inteira à divisão OSI. |
| Quem recebe os bytes | [IETF · RFC 9293, fluxo de bytes e segmentos TCP](https://www.rfc-editor.org/rfc/rfc9293.html), seções 2.2, 3.1 e 3.7 | Serviço de fluxo ordenado, portas, campo Data Offset e segmentação. Cabeçalho de cinco palavras de 32 bits sem opções. |
| Comparação de transportes | [IETF · RFC 768, formato do UDP](https://www.rfc-editor.org/rfc/rfc768.html), Format e Fields | Cabeçalho de oito bytes, comprimento total do UDP e ausência de garantia intrínseca de entrega. |
| Viagem por dois enlaces | [IETF · RFC 791, cabeçalho IPv4](https://www.rfc-editor.org/rfc/rfc791.html), seções 2.3 e 3.1 | IHL mínimo de cinco palavras, comprimento total, fragmentação e campos do IPv4. |
| Identificação do transporte | [IANA · Protocol Numbers](https://www.iana.org/assignments/protocol-numbers/protocol-numbers.xhtml), registros 6 e 17 | Valores de TCP e UDP no campo Protocolo. |
| Encaminhamento | [IETF · RFC 1812, encaminhamento de IPv4 e TTL](https://www.rfc-editor.org/rfc/rfc1812.html), seções 3.1, 5.2 e 5.3.1 | Endereços do enlace, seleção do próximo salto e redução do TTL em pelo menos uma unidade. O exemplo pressupõe dois enlaces, sem tradução ou fragmentação. |
| Tamanho do quadro | [IETF · RFC 894, encapsulamento de IPv4 em Ethernet](https://www.rfc-editor.org/rfc/rfc894.html), Frame Format, e [RFC Editor · Correção 5141 sobre o máximo de 1.500 bytes](https://www.rfc-editor.org/rfc/inline-errata/rfc894.html), EID 5141 | EtherType 0x0800 e preenchimento fora do comprimento IP. A redação original troca máximo por mínimo ao tratar de 1.500 bytes. Aplicou-se a errata verificada, em concordância com a tabela Ethernet. |
| Detecção de erro e relatórios | [Wireshark · Formato Ethernet e visibilidade do FCS](https://wiki.wireshark.org/Ethernet), estrutura e Frame Check Sequence | Campos de 6 + 6 + 2, dados de 46 a 1.500 e FCS de 4. A disponibilidade do FCS na medição depende da interface. |
| Laboratório e simulador | [Python · Funções embutidas, max e print](https://docs.python.org/3/library/functions.html), max e print | Aritmética derivada do formato. A taxa é decimal em bits por segundo. O tempo é só o do envio dos bits do quadro. |

**Verificação independente.** Com carga de 100 bytes e TCP, o total é 158 bytes, ou 1.264 bits. A 100 bits por microssegundo o resultado é 12,64 µs. Com UDP e a mesma carga são 146 bytes. O limite comum de 1.460 bytes do controle permite comparar os dois transportes sem fragmentação. O limite UDP do modelo, considerado separadamente, é 1.472.

## 02.02 · Ethernet e redes sem fio

| Trecho da aula | Documento e seção consultada | Evidência e limite |
| --- | --- | --- |
| Planta e comutação | [Cisco · Decisões de encaminhamento e VLANs](https://www.cisco.com/en/US/docs/internetworking/troubleshooting/guide/tr1923.html), LAN Switching Introduction e discussão de full duplex | A ponte transparente aprende a origem, consulta o destino, filtra a mesma entrada e replica apenas em portas elegíveis da VLAN. O exemplo usa portas de acesso ativas. |
| Reconstituição da tabela | [Cisco · Aprendizagem e expiração de endereços MAC](https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/lyr2-fwd/cdp-lldp-mac-udld/cdp-lldp-mac-udld-configuration-guide.pdf#page=24), Configure MAC, p. 24 | Aprendizado dinâmico, difusão, destino desconhecido e expiração. O valor de tempo não é universal. O simulador mantém a tabela até uma limpeza ou troca de cenário. |
| Associação | [Cisco Meraki · Etapas da associação 802.11](https://documentation.meraki.com/Wireless/Design_and_Configure/Architecture_and_Best_Practices/802.11_Association_Process_Explained), etapas 1 a 6 e nota sobre WPA2 | Fluxo de infraestrutura com autenticação inicial aberta e associação anterior à troca de chaves WPA2. Outros modos podem seguir uma sequência diferente. |
| Identidade do AP | [Cisco · Vários BSSIDs em um ponto de acesso](https://www.cisco.com/c/en/us/td/docs/routers/access/wireless/software/guide/ServiceSetID.pdf#page=8), Service Set Identifiers (2009), Multiple Basic SSIDs, p. 8 | Um AP pode ter vários BSSIDs. Os limites de quantidade desse equipamento não foram generalizados. |
| Ponte entre redes | [Cisco Meraki · VLANs em pontos de acesso no modo ponte](https://documentation.meraki.com/Wireless/Design_and_Configure/Configuration_Guides/Client_Addressing_and_Bridging/VLAN_Tagging_on_MR_Access_Points), Bridge mode | Exemplo de mapeamento de SSID a VLAN. A ligação com múltiplas VLANs é um contraste com a única VLAN de acesso em P3 do modelo. |
| Tempo no canal | [Cisco Meraki · Planejamento de canais e contenção](https://documentation.meraki.com/Wireless/Design_and_Configure/Architecture_and_Best_Practices/Channel_Planning_Best_Practices), Channel utilization e Interference | Ocupação do canal e avaliação do meio. O guia compara o meio compartilhado a um domínio de difusão. A aula distingue deliberadamente contenção física de difusão lógica por VLAN. A soma de tempos pressupõe janelas sem sobreposição. |
| Laboratório | [Python · Dicionários e consulta por chave](https://docs.python.org/3/library/stdtypes.html), Mapping Types — dict, get e items | Chave composta por VLAN e origem. Um destino ausente gera o valor None no programa. |

**Verificação independente.** Na VLAN 10, três portas aptas menos a entrada dão duas cópias. O retorno de C permite restringir o terceiro envio a P3. Com P3 sozinha na VLAN 20, C pode emitir para a ponte, mas não há outra porta elegível na VLAN. Se C estiver desconectada, nenhum quadro de C chega ao switch. Esse último estado pertence ao simulador.

## Reprodução dos laboratórios

Referência para ambos os exercícios, [Python · IDLE, Run Module](https://docs.python.org/3/library/idle.html). Foram executados os blocos extraídos do MDX com CPython 3.12.16 em Linux, sem interface gráfica. O atalho no IDLE e o uso em outras plataformas não foram testados.

| Aula | Entrada | Saída observada |
| --- | --- | --- |
| 07 | Pares originais, TCP e UDP | Comprimentos de 64, 64, 65, 158, 64 e 1.518 bytes. Preenchimentos de 1, 0, 0, 0, 17 e 0. |
| 07 | Última carga em 1.461, TCP | `1461 fora do modelo` |
| 08 | P3 na VLAN 10 | P2 e P3, P1, P3, P2 e P3. Tabela com A e C na VLAN 10. |
| 08 | P3 na VLAN 20 | P2, nenhuma, P2, P2. Tabela com A na VLAN 10 e C na VLAN 20. |

**Critério de domínio da aula 07.** O desenho identifica unidades e endereços nos dois enlaces, inclui o TTL e distingue os bytes do IPv4 do preenchimento local. A conta inversa deve recuperar a carga no exemplo de 7 bytes.

**Critério de domínio da aula 08.** A planta delimita cada VLAN. As listas de saída excluem a entrada, respeitam a VLAN e mudam com o aprendizado. O aluno deve explicar por que P3 pode receber uma cópia mesmo sem estação associada.
