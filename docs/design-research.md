# Pesquisa de design e experiência de estudo

Levantamento de 15 de dezembro de 2026 para a primeira versão da IT Academy. A tarefa de referência foi sair do painel, localizar uma aula, ler, experimentar, errar e voltar ao conceito que faltou. O espaço inicial continha a especificação, sem interface anterior para medir. A direção e os esquemas de tela estão em [DESIGN.md](../DESIGN.md).

## Observação das aulas

Consultamos o conteúdo público e inspecionamos no Chrome as três páginas abaixo, com capturas da área inicial, estrutura acessível, DOM e estilos computados. As medidas são amostras em uma janela de desktop de 1.363 px, sensíveis à largura e ao carregamento das fontes. Não reproduzimos as telas de terceiros no projeto.

| Tela observada | Composição e comportamento | Decisão para a Academy |
| --- | --- | --- |
| [MDN, Basic HTML syntax](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax) | Duas áreas de navegação com cerca de 226 px cada, parágrafo de 768 px em Inter, 16/28 px. A aula apresenta pré-requisitos, resultados e exercício que permite editar, recomeçar e ver uma solução. | Conservar uma coluna de leitura delimitada e navegação contextual. Permitir nova tentativa e explicar o resultado. Remover faixas de divulgação acima do conteúdo. |
| [CS50x, Lecture 0](https://cs50.harvard.edu/x/notes/0/) | Navegação lateral preta com identidade do curso, título sobre regra horizontal e lista de âncoras sublinhadas. PT Sans, com amostra de texto a 16/24 px. | Manter o índice da aula disponível e links identificáveis no corpo. Reduzir o contraste da lateral para preservar a atenção na leitura. |
| [Microsoft Learn, What is cloud computing](https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/3-what-cloud-compute/) | A posição da unidade 3 de 8 aparece antes do conteúdo. O texto, com Segoe UI na pilha e 16/28 px em coluna de 862 px, passa da definição a um caso de demanda sazonal. | Mostrar módulo e aula, desenvolver uma situação profissional e oferecer continuidade. Condensar os vários níveis de navegação em um topo curto. |

Em uma janela menor, duas barras de 226 px mais o texto da amostra da MDN já excederiam 1.200 px, sem margens. A solução proposta é recolher primeiro o sumário, depois a árvore de navegação e manter o texto em largura disponível. Essa é uma decisão local. A inspeção não mede a responsividade móvel dos três sites externos.

## Catálogos e ferramentas

| Referência consultada | Padrão útil | Limite da adaptação |
| --- | --- | --- |
| [Microsoft Learn](https://learn.microsoft.com/training/) | Percursos distinguem agrupamentos de unidades individuais. | Começar diretamente na trilha do aluno, sem catálogo de produtos. |
| [Brilliant](https://brilliant.org/) | Exercício visual ligado a um conceito. | O modelo deve poder ser explicado e calculado localmente. Dispensar tutor remoto. |
| [Boot.dev](https://www.boot.dev/) | Convite para começar com código. | Alternar comandos e observações em um laboratório. Dispensar recompensas artificiais. |
| [CS50](https://cs50.harvard.edu/x/) | Sequência das semanas e ligação com material auxiliar. | Separar referências de navegação principal. |
| [freeCodeCamp](https://www.freecodecamp.org/learn/) e [trilha de design responsivo](https://www.freecodecamp.org/learn/responsive-web-design-v9) | A trilha indexada distingue curso, oficina e passos concluídos. | Mostrar o progresso real por módulo, sem tornar uma nota pré-requisito obrigatório. As duas páginas diretas não forneceram texto ao extrator. |
| [roadmap.sh](https://roadmap.sh/) | Trilhas organizadas por objetivo. | Apresentar a dependência dos módulos em ordem de leitura, evitando um diagrama que exija gestos de zoom. |
| [Cisco Networking Academy](https://www.netacad.com/) e [catálogo, pp. 17–18](https://www.netacad.com/sites/default/files/course-catalog.pdf#page=18) | O catálogo indexado relaciona o curso a uma simulação. | Usar simuladores no fluxo da aula. A página exigiu JavaScript. O material indexado de 2024 não confirma o visual atual nem a experiência autenticada. |
| [MDN](https://developer.mozilla.org/) | Atalhos de acessibilidade para conteúdo e busca. | Dar nome aos controles, manter a ordem de foco e evitar menus com muitos níveis. |
| [Stripe Docs](https://docs.stripe.com/) | Caminhos por tarefa e guias com exemplos. | Dar nomes de atividades aos recursos em vez de listar tecnologias sem contexto. |
| [Linear](https://linear.app/) | Rótulos breves e hierarquia de ações. | Reservar o destaque da página à próxima atividade de estudo. |
| [Vercel Docs](https://vercel.com/docs) | Acesso rápido à documentação por assunto. | Um único ponto de busca e navegação específica por módulo. |
| [Starlight Showcase](https://starlight.astro.build/resources/showcase/) | Busca com atalho, tema e navegação em seções. | Integrar a documentação estática ao painel com a mesma assinatura visual. |
| [Mobbin](https://mobbin.com/) | Catálogo público de padrões de interface. | Comparar estados de cada tarefa em telas reais da Academy. Não usar acervo pago. |
| [Awwwards](https://www.awwwards.com/) | A página principal ficou indisponível na consulta. A [apresentação indexada, p. 11](https://assets.awwwards.com/awards/gallery/2020/10/live-presentation-chiara-denis-petr.pdf#page=11) exemplifica narrativa visual e tipografia expressiva. | Reservar a ilustração expressiva ao painel e evitar sincronizar a leitura com animações de rolagem. |
| [Siteinspire](https://www.siteinspire.com/) | Categorias por tema e estilo, incluindo tipografia. | Adotar critérios de comparação explícitos, sem transformar o curso em galeria. |

Fora das três inspeções de aula, a consulta foi documental por leitura de páginas públicas ou dos resultados indexados assinalados. Os estados interativos descritos como instruções de aula foram lidos. Não foram realizados testes de usabilidade com alunos, auditorias dos serviços externos, inscrições ou compras.

## Tipografia e acesso

A [Source Sans 3](https://github.com/adobe-fonts/source-sans) favorece uma página editorial discreta. Escolhemos [IBM Plex Sans](https://github.com/IBM/plex) para distinguir títulos, números e termos em português dentro de uma única família. A largura fixa de [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono) facilita alinhar dígitos de uma palavra binária, comandos e endereços. As três famílias têm licença OFL 1.1. Usar somente as duas escolhidas, servidas com o site. Testar acentos, símbolos, algarismos e nomes longos em ambos os temas.

A referência de aceitação é a [WCAG 2.2](https://www.w3.org/TR/WCAG22/). Verificar [contraste de texto](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), foco, ordem de leitura, novos estados, teclado e [alvo de ponteiro](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html). Guardar evidências locais do mesmo fluxo em cinco larguras e dois temas. Conformidade integral requer inspeção humana com tecnologia assistiva.

## Avaliação de recursos para agentes

No início da pesquisa, não havia agentes personalizados nos diretórios do usuário e do projeto. A inspeção dos recursos locais do Codex encontrou utilitários de criação, instalação e revisão, sem instalação identificável do ECC. O levantamento usou os arquivos-fonte públicos quando as listagens de diretórios do GitHub falharam.

| Material | Compatibilidade e decisão |
| --- | --- |
| [ECC](https://github.com/affaan-m/ECC) e [licença MIT](https://raw.githubusercontent.com/affaan-m/ECC/main/LICENSE) | Abrange diferentes ambientes e integrações. Instalar o pacote e seus mecanismos automáticos ampliaria dependências e excederia a necessidade da direção visual. |
| [Direção de interface](https://raw.githubusercontent.com/affaan-m/ECC/main/skills/frontend-design-direction/SKILL.md) | A escolha prévia de identidade, hierarquia e densidade é aplicável ao fluxo editorial. |
| [Sistema visual](https://raw.githubusercontent.com/affaan-m/ECC/main/skills/design-system/SKILL.md) | Auditar tokens e documentar justificativas é compatível com CSS e Markdown. O projeto pode ser sua própria demonstração. |
| [Padrões de interface](https://raw.githubusercontent.com/affaan-m/ECC/main/skills/frontend-patterns/SKILL.md) | Composição e estado em React se aplicam às atividades. Padrões específicos de Next.js e bibliotecas de dados remotos são dispensáveis para a exportação estática. |
| [Qualidade web](https://github.com/affaan-m/ECC/blob/main/rules/web/design-quality.md) | Conferir estados, hierarquia e temas no navegador. O uso de cartões e efeitos depende da utilidade na aprendizagem. |
| [Anthropic, frontend-design](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md) e [licença Apache 2.0](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/LICENSE.txt) | O assunto do curso orienta o desenho e a tipografia. O hardware determina a ilustração, sem dependência visual externa. |

A análise foi feita por leitura. Nenhum instalador, script, código de interface, marca ou arquivo de skill dessas referências foi incorporado. O relatório usa links diretos para permitir nova consulta, e o conteúdo remoto pode mudar.
