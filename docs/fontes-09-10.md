# Evidências de redes · aulas 02.03 e 02.04

Consulta em 15 de dezembro de 2026. Os números das RFCs identificam as edições consultadas. Foram abertos os textos e examinados os trechos pertinentes. As tabelas de endereços, incidentes e saídas previstas são exemplos autorais. As rotas e os registros não provêm de máquinas dos estudantes.

## 02.03 · Endereçamento IPv4 e IPv6

| Seção | Fonte e localização | Alcance da evidência |
| --- | --- | --- |
| Pré-requisitos | [RFC 5737, §3](https://www.rfc-editor.org/rfc/rfc5737.html) e [RFC 3849, §2](https://www.rfc-editor.org/rfc/rfc3849.html) | Os blocos TEST-NET e `2001:db8::/32` são reservados para exemplos. |
| Número depois da barra | [RFC 4632, §3.1](https://www.rfc-editor.org/rfc/rfc4632.html) | Prefixo IPv4 contíguo com comprimento explícito em bits. A conta de potências de dois deriva dos bits livres. |
| Onde a conta muda | [RFC 3021, §§2.1 e 2.2](https://www.rfc-editor.org/rfc/rfc3021.html) e [Python 3, IPv4Network.hosts](https://docs.python.org/3/library/ipaddress.html) | LAN convencional, exceção para duas pontas em /31 e conjunto unitário /32. |
| Plano por setor | [RFC 4632, §3.1](https://www.rfc-editor.org/rfc/rfc4632.html) e [Python 3, overlaps e subnets](https://docs.python.org/3/library/ipaddress.html) | Blocos de diferentes tamanhos, alinhamento e interseção. Começar pelo maior é uma heurística do exercício. |
| Raciocínio IPv6 | [RFC 4291, §§2 a 2.3 e 2.6](https://www.rfc-editor.org/rfc/rfc4291.html) | 128 bits, escrita de endereços e prefixos, anycast e ausência de broadcast. |
| Compressão de zeros | [RFC 5952, §4](https://www.rfc-editor.org/rfc/rfc5952.html) | Forma canônica para exibição. Outras grafias válidas podem representar os mesmos bits. |
| Redes no bloco recebido | [RFC 6177, §§2 e 4](https://www.rfc-editor.org/rfc/rfc6177.html) | Planejamento de múltiplas redes por local. A escolha do /56 pertence ao cenário. |

## 02.04 · Roteamento e gateway

| Seção | Fonte e localização | Alcance da evidência |
| --- | --- | --- |
| Tabela da estação | [RFC 1122, §3.3.1.1](https://www.rfc-editor.org/rfc/rfc1122.html) | Entrega local ou por gateway em IPv4. Pressupõe enlace conectado e ausência de exceções de configuração. |
| Filtrar as candidatas | [RFC 1812, §5.2.4.3](https://www.rfc-editor.org/rfc/rfc1812.html) | Compatibilidade do destino, prefixo mais longo e escolhas entre equivalentes. O exercício reduz a decisão a uma única tabela, com rotas unicast elegíveis. |
| Desempate | [Linux ip-route(8), metric NUMBER](https://man7.org/linux/man-pages/man8/ip-route.8.html) | A preferência numérica menor é aplicada entre entradas comparáveis no modelo. O laboratório para em empate total e não implementa distribuição de tráfego. |
| IP do vizinho e quadro | [RFC 826, Packet Generation](https://www.rfc-editor.org/rfc/rfc826.html) | Consulta ao mapeamento do próximo salto e solicitação local na falta de associação. |
| Limite de circulação | [RFC 1812, §5.3.1](https://www.rfc-editor.org/rfc/rfc1812.html) | Decremento de pelo menos uma unidade do TTL por roteador que encaminha. O exemplo fixa uma unidade. |
| IPv6 | [RFC 7608, §§1 e 2](https://www.rfc-editor.org/rfc/rfc7608.html) | Prefixo mais longo também se aplica ao encaminhamento IPv6. |
| Resolução IPv6 | [RFC 4861, §§5.2 e 7.2](https://www.rfc-editor.org/rfc/rfc4861.html) e [RFC 5942, §§1 e 2](https://www.rfc-editor.org/rfc/rfc5942.html) | Seleção do próximo salto e resolução de endereço via ND. Atribuir endereço e determinar alcance direto são decisões diferentes. |

## Reprodução dos laboratórios

A [biblioteca ipaddress](https://docs.python.org/3/library/ipaddress.html) documenta construtores, indexação de redes, pertencimento e divisão em sub-redes. O [manual do IDLE, Run Module](https://docs.python.org/3/library/idle.html) descreve como executar um arquivo. A validação utilizou o interpretador Python 3.12.16 em Linux, sem interface gráfica. Foram executados os dois blocos Python dos MDX e conferidas as variações abaixo, sem transmitir pacotes ou modificar configurações.

- **09.** `True False` nas duas verificações de interseção. Capacidades de 62 e 30. Em /28, 14. O /56 gerou 256 redes e a de índice 16 terminou em `ab10::/64`. A última terminou em `abff::/64`.
- **10.** Vizinhos `.80`, `.65`, `.66` e `.65`. Sem /25, prevaleceu /24 via `.65`. Sem /0, o destino `203.0.113.8` ficou sem rota. Os finais 127 e 128 selecionaram vias diferentes. Duas rotas /25 de custo 90 produziram empate. A nova via de custo 89 venceu pelo desempate.

A atividade verifica aritmética e seleção de rotas. O incidente de vizinhança é uma interpretação de registros sintéticos. A estabilidade do enlace e a resposta de um serviço real exigem evidências distintas.
