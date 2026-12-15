# Evidências de redes · aulas 02.05 e 02.06

Consulta em 15 de dezembro de 2026. Os números identificam as edições das RFCs examinadas. Cada endereço da lista de recursos foi aberto. Consultamos as seções pertinentes dos documentos, incluindo a atualização sobre uso de TCP pelo DNS. Os tempos, nomes, endereços, chamados e registros são sintéticos. Os requisitos de aceite são critérios locais do exercício.

## 02.05 · TCP, UDP e serviços de aplicação

| Seção | Fonte e localização | Alcance da evidência |
| --- | --- | --- |
| A entrega que a aplicação recebe | [RFC 9293, §§2.2, 3.1, 3.4 e 3.5](https://www.rfc-editor.org/rfc/rfc9293.html) | Pares de extremos, fluxo em ordem, SYN e confirmações cumulativas. Com SYN em 100, os 100 bytes seguintes ocupam 101 a 200. A primeira posição pendente é 201. |
| TCP acompanha posições | [RFC 9293, §§3.7 e 3.8](https://www.rfc-editor.org/rfc/rfc9293.html) | Controle de fluxo, retransmissão e congestionamento. O ACK não confirma gravação pela aplicação. |
| UDP preserva mensagens | [RFC 768, Introduction e Format](https://www.rfc-editor.org/rfc/rfc768.html) e [RFC 8085, §3](https://www.rfc-editor.org/rfc/rfc8085.html) | Datagramas e portas. Responsabilidades por confiabilidade e congestionamento. A política de descartar amostras antigas pertence ao painel fictício. |
| Uma concessão de configuração | [RFC 2131, §§3.1, 4.1 e 4.4.5](https://www.rfc-editor.org/rfc/rfc2131.html) | Alocação inicial, portas UDP 67 e 68, renovação e expiração. DORA é o recorte de alocação inicial bem-sucedida em DHCPv4. |
| Parâmetros da concessão | [RFC 2132, §§3.3, 3.5 e 3.8](https://www.rfc-editor.org/rfc/rfc2132.html) | Opções 1, 3 e 6 para máscara, roteadores e DNS. |
| Um nome pode ter várias respostas | [RFC 1034, §§3.6 e 5](https://www.rfc-editor.org/rfc/rfc1034.html), [RFC 1035, §§3.4.1 e 4.1.1](https://www.rfc-editor.org/rfc/rfc1035.html) e [RFC 3596, §2](https://www.rfc-editor.org/rfc/rfc3596.html) | Resolução, TTL, registros A e AAAA, respostas de nome inexistente e falha de servidor. O prazo local esgotado não é um código retornado pelo DNS. |
| Transporte DNS | [RFC 1035, §4.2](https://www.rfc-editor.org/rfc/rfc1035.html) e [RFC 7766, §5](https://www.rfc-editor.org/rfc/rfc7766.html) | Porta 53 no DNS tradicional. A especificação posterior exige suporte a TCP e permite começar com ele, sem condicionar seu uso a uma tentativa anterior com UDP. |
| A pergunta HTTP | [RFC 9110, §§4.3.4, 7.2, 9.3.1, 15.3.1, 15.5.5 e 15.6.4](https://www.rfc-editor.org/rfc/rfc9110.html) | Identidade HTTPS, autoridade, GET e interpretação de 200, 404 e 503. Um status de sucesso ainda requer checagem do conteúdo esperado no exercício. |
| HTTP/3 | [RFC 9114, §1.2](https://www.rfc-editor.org/rfc/rfc9114.html) e [RFC 9000, §12](https://www.rfc-editor.org/rfc/rfc9000.html) | Fluxos QUIC, incorporação de TLS e transporte dos pacotes em datagramas UDP. |
| Quanto tempo leva o primeiro byte? | [RFC 9293, figura 6](https://www.rfc-editor.org/rfc/rfc9293.html) e [RFC 8446, §2, figura 1](https://www.rfc-editor.org/rfc/rfc8446.html) | Abertura TCP e troca completa TLS 1.3. A estimativa de três viagens inclui a solicitação HTTP e supõe que o cliente pode enviar dados ao concluir sua parte no TLS. Não generalizar a conexão reutilizada, redirecionamento, perdas ou HTTP/3. |
| Laboratório | [Python 3, controle de fluxo, §§4.1 e 4.2](https://docs.python.org/pt-br/3/tutorial/controlflow.html) | Repetição sobre as tuplas de casos e seleção condicional. As séries usam a mesma regra aritmética do simulador. |

## 02.06 · Diagnóstico por camadas

| Seção | Fonte e localização | Alcance da evidência |
| --- | --- | --- |
| Enlace, configuração e vizinhança | [RFC 826, Packet Generation e Packet Reception](https://www.rfc-editor.org/rfc/rfc826.html) e [RFC 4861, §§5.2 e 7.2](https://www.rfc-editor.org/rfc/rfc4861.html) | Obtenção do endereço de enlace de um vizinho IPv4 em Ethernet e resolução ND no IPv6. Aplicar ao próximo salto escolhido. Vínculo físico e associação retomam 02.02. |
| Uma rota para cada destino | [RFC 1122, §3.3.1](https://www.rfc-editor.org/rfc/rfc1122.html) e [RFC 1812, §5.2.4.3](https://www.rfc-editor.org/rfc/rfc1812.html) | Decisão no host e seleção do próximo salto no roteador. A rede /26 do caso contém os sufixos 64 a 127. O resolvedor é local e o portal é remoto. |
| Nome, transporte e serviço | [RFC 1035, §4.1.1](https://www.rfc-editor.org/rfc/rfc1035.html) e [RFC 2308, §§2 e 5](https://www.rfc-editor.org/rfc/rfc2308.html) | NXDOMAIN, ausência de dados do tipo perguntado, SERVFAIL e cache negativo. Nenhum dos códigos implica uma causa física específica. |
| Controle por endereço e validação do conteúdo | [RFC 9110, §§4.3.4, 7.2 e 15](https://www.rfc-editor.org/rfc/rfc9110.html) | A identidade e a autoridade podem mudar ao trocar o nome por um endereço literal. O controle sintético altera apenas a origem do endereço usado pelo cliente. |
| Eco e aplicação | [RFC 792, Echo or Echo Reply Message](https://www.rfc-editor.org/rfc/rfc792.html) | Mensagens de eco IPv4. Não há correspondência obrigatória com o resultado da transação HTTP. |
| Laboratório, taxa e rubrica | [Python 3, sum, len e round](https://docs.python.org/pt-br/3/builtins/functions.html) | Soma dos resultados booleanos, tamanho de cada amostra e arredondamento. As condições de aceite, pontuação e cenários são critérios de ensino definidos para o exercício. |

## Reprodução dos laboratórios

Execução local com Python 3.12.16 em Linux, usando os blocos completos e as variações indicadas no MDX. Nenhum pacote de rede foi necessário. As saídas listadas são observações da execução sobre dados sintéticos, não tempos de uma rede.

| Aula | Entradas ou alteração | Resultado observado |
| --- | --- | --- |
| 11 | Lista inicial | A 160 ms, B 135 ms, C 55 ms |
| 11 | RTT de 80 ms nos três casos | A 280 ms, B 255 ms, C 95 ms |
| 11 | RTT original e processamento de C em 120 ms | A 160 ms, B 135 ms, C 160 ms |
| 12 | Quatro janelas originais | 0 de 3, 3 de 3, 2 de 3 e 3 de 3. Taxas de 0%, 100%, 66,7% e 100% |
| 12 | Última série vazia | 09h20 pelo nome sem dados |
| 12 | Última série com duas agendas | 2 de 2, 100%. Amostra insuficiente para três acessos consecutivos na mesma janela |

Nas duas aulas, os enunciados e respostas corretas dos 20 itens de cada banco foram comparados com os conceitos ensinados. A checagem de alinhamento pelo autor é complementar à resolução independente.
