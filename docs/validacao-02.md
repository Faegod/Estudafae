# IT Academy · Validação individual de Redes de computadores

**15 de dezembro de 2026 · Edição local**

Base de desenvolvimento [Faegod/Estudafae, 37a2f21](https://github.com/Faegod/Estudafae/commit/37a2f21a448a2661451d878048713a5258eadb9c). A publicação no GitHub Pages constitui uma etapa separada.

## O que foi testado

Cada aula passou pela revisão técnica e pedagógica, pela reprodução do laboratório e por um teste próprio no Chromium. O teste abre a aula pela central de laboratórios, confere o arquivo Python baixado contra o texto da página, responde a um cartão, modifica o simulador, restaura seus valores e faz duas provas. Na primeira, o teste escolhe sete respostas certas e três erradas. Na segunda, acerta dez. A média esperada das duas é 85%. Ao recarregar, o teste confere anotações, favoritos, conclusão, agenda de revisão e histórico no navegador. As notas simuladas validam o programa e não medem a aprendizagem de uma turma.

| Aula e rota em /Estudafae/ | Verificação do laboratório | Controle exercitado no navegador | Provas | Resultado |
| --- | --- | --- | --- | --- |
| [02.01 · Camadas e encapsulamento](../src/content/docs/aulas/07.mdx) · `aulas/07/` | 5, 6 e 7 bytes de dados TCP produziram quadros de 64, 64 e 65 bytes | Com 1 byte UDP o quadro usou 17 bytes de preenchimento e totalizou 64 bytes | 70% e 100% | Passou |
| [02.02 · Ethernet e redes sem fio](../src/content/docs/aulas/08.mdx) · `aulas/08/` | O switch enviou o primeiro quadro a P2 e P3. Depois do aprendizado enviou o terceiro só a P3 | Aprendizado por origem, retorno de C e difusão com C em outra VLAN | 70% e 100% | Passou |
| [02.03 · Endereçamento IPv4 e IPv6](../src/content/docs/aulas/09.mdx) · `aulas/09/` | Detectou a interseção da proposta inicial e confirmou o plano corrigido | Prefixos /26 e /27 com 62 e 30 endereços utilizáveis. O índice 255 produz abff no quarto grupo IPv6 | 70% e 100% | Passou |
| [02.04 · Roteamento e gateway](../src/content/docs/aulas/10.mdx) · `aulas/10/` | Para .150 venceu /25 via .66. Sem /25 venceu /24 via .65 | Mudança de próximo salto, entrega direta e remoção da única rota aplicável | 70% e 100% | Passou |
| [02.05 · TCP, UDP e serviços](../src/content/docs/aulas/11.mdx) · `aulas/11/` | Três cenários de espera pelo primeiro byte deram 160, 135 e 55 ms | Reutilização da conexão e aumento de 1 ms no RTT, de 55 para 56 ms | 70% e 100% | Passou |
| [02.06 · Diagnóstico por camadas](../src/content/docs/aulas/12.mdx) · `aulas/12/` | As janelas produziram 0, 3, 2 e 3 sucessos em 3. Só a última atende ao critério na piloto | Uma hipótese incorreta e as cinco classificações corretas. A rubrica do chamado exige comprovação em cada estação | 70% e 100% | Passou |

A numeração visível reinicia em cada módulo. As rotas e chaves de 01 a 06 continuam associadas às aulas originais de Fundamentos. As chaves de 07 a 12 pertencem a Redes. As 60 aulas restantes estão no roteiro sem links de publicação. O teste de importação recuperou um perfil antigo com seis aulas concluídas, prova, anotação, cartão e favorito. A conclusão de 02.01 preservou o total de 6/6 em Fundamentos e alterou somente o contador de Redes para 1/6, além do total geral.

## Material e revisão

- A [matriz de objetivos](curriculo-02.md) relaciona cada aula a um produto observável. A última inclui um chamado com cinco critérios de zero a dois pontos e exemplo de resposta.
- O módulo acrescenta 6 laboratórios, 6 simuladores, 6 diagramas, 49 cartões, 54 entradas de glossário e 120 questões com explicações. Os revisores independentes conferiram 20 itens por aula sem consultar a chave primeiro. O teste de permutação percorreu as 24 ordens das quatro opções de cada item.
- Há 61 vínculos de referência, correspondentes a 47 URLs distintas. As evidências por seção e as variações dos programas estão nos mapas de [enlace](fontes-07-08.md), [endereçamento e roteamento](fontes-09-10.md) e [serviços e diagnóstico](fontes-11-12.md). Os materiais externos foram consultados na autoria. A verificação automática offline das URLs testa sua estrutura, sem certificar disponibilidade futura.
- Agentes nativos da sessão dividiram autoria, pesquisa e laboratórios por par de aulas. Outros agentes cuidaram de direção visual, auditoria curricular, simuladores, banco de questões e revisões independentes. A integração aplicou os perfis e procedimentos do projeto e reconciliou os exemplos. Consulte os pareceres [técnico](revisao-tecnica-02.md), [pedagógico](revisao-pedagogica-02.md) e [visual](revisao-visual-02.md).

## Reprodução e limites

Em Linux, Node 24.24.0, Python 3.12.16 e Chromium 158.0.8127.0. O lançador de sistema estava sem executável. Usamos o binário de @sparticuz/chromium 158.0.1 por meio de CHROME_BIN. A instalação padrão para outros ambientes está no [README](../README.md).

| Comando | Evidência |
| --- | --- |
| `npm ci` | Instalação limpa do arquivo de lock em diretório de preparação, usada para a validação |
| `npm run check` | 28 arquivos, zero erros, avisos de tipo ou sugestões |
| `npm test` | 81 testes em três arquivos, incluindo casos de fronteira e entradas inválidas |
| `npm run build` | 25 páginas contando a 404, 1.424 destinos internos resolvidos, Pagefind e sitemap |
| `FULL_MATRIX=1 SCREEN_MODULE=02 npm run e2e` | 27 casos aprovados, 90 capturas dos nove estados em cinco tamanhos e dois temas, mais 65 capturas das figuras, simuladores e painel em cinco larguras |
| `python3 redes-02-01.py` até `python3 redes-02-06.py` | Os seis blocos de código foram extraídos dos downloads do site compilado e executados isoladamente. Nenhum consulta redes reais |

Foram corrigidos o escopo de capacidade de sub-redes, as opções de destinos de roteamento, a janela de aceite do chamado, um endereço de referência redirecionado e o vocabulário introdutório. A revisão do HTML encontrou tabelas renderizadas como parágrafos. A ativação explícita do Markdown com suporte a tabelas recuperou 12 em Redes e 14 em Fundamentos. Há um teste de regressão por página. Também foram ajustadas a busca no glossário, a leitura das células, a ampliação dos diagramas e a navegação pelo teclado. [Amostra das capturas](telas/redes/).

O Astro alerta sobre a futura substituição das chaves de Markdown que a integração MDX atual ainda lê. Ao migrar, reconfira simultaneamente as fórmulas, tabelas, diagramas e a busca. A inspeção automatizada com axe e a emulação de toque não equivalem a certificação de acessibilidade. Não houve teste em smartphone físico, interface IDLE de outros sistemas, infraestrutura real ou turma de alunos.
