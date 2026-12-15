# Validação da primeira edição

## Escopo local

Node 24.24.0 em Linux. A instalação padrão do navegador pela CDN do Playwright foi bloqueada no ambiente de autoria. Os testes locais usaram Chromium do pacote @sparticuz/chromium via CHROME_BIN. A automação do GitHub usa o instalador do Playwright. Os resultados abaixo descrevem a execução local.

| Verificação | Resultado |
| --- | --- |
| npm run check | 0 erros, 0 avisos de tipo |
| npm test | 38 testes aprovados em 2 arquivos |
| npm run build | 19 páginas incluindo 404, 893 ocorrências de links e recursos internos resolvidas, índice Pagefind e mapa do site gerados |
| FULL_MATRIX=1 npm run e2e | 15 casos aprovados, incluindo as 10 combinações de tema e resolução |
| Conteúdo | 12 módulos, 72 aulas no currículo, 6 disponíveis, 120 questões, 40 cartões, 45 entradas de glossário, 6 laboratórios e 9 simuladores |
| Persistência | Gravação e recuperação, favoritos, notas, continuação, exportação, rejeição de JSON inválido e restauração |
| Correção | A prova com dez erros marcou zero, manteve o histórico, listou dez pontos para revisar e permitiu abrir a aula seguinte |

O teste de links internos percorre HTML, destinos locais e fragmentos. O teste offline de fontes verifica a estrutura das URLs. A análise documental está em [fontes 01–03](fontes-a.md), [fontes 04–06](fontes-b.md) e na [revisão técnica](revisao-tecnica.md). Disponibilidade futura de páginas externas não é garantida. Alguns testes de comandos dependem de Windows ou de interfaces do kernel ausentes no contêiner.

## Revisões e evidências

A [revisão pedagógica](revisao-pedagogica.md) acompanhou a revisão técnica. A [revisão visual independente](revisao-visual.md) registra notas, duas rodadas de ajustes e retestes. A matriz gera 90 capturas com dados de teste. Há uma [amostra de cada vista](telas/) no Git. O navegador automatizado testou os dois temas, navegação por teclado, menu móvel, busca com e sem resultados, imagens, armazenamento e regras WCAG via axe. A verificação não equivale a certificação de acessibilidade, validação em iPhone físico ou aplicação com alunos.

## Limitações técnicas

- As versões travadas de Astro e Starlight ainda usam as chaves tradicionais de remark e rehype. O Astro exibe aviso de descontinuação. A migração ensaiada para o processador novo perdeu a interpretação de matemática no MDX e foi revertida. Testar fórmulas e diagramas antes de atualizar a cadeia.
- O primeiro módulo é o único publicado. A média geral e a do módulo coincidem nesta versão. Ao publicar o segundo, siga a migração do [guia de autoria](authoring.md).
- LocalStorage está sujeito a quotas e limpeza pelo usuário. Não há sincronização entre dispositivos. A revisão usa os dados do perfil atual e exemplos dos modelos são didáticos.
- As delegações usaram agentes nativos do ambiente. ECC não estava instalado. Os 18 perfis e as 9 skills persistentes foram validados estruturalmente. A descoberta de todos os perfis por uma nova sessão do CLI não foi comprovada.

## Regressão durante a implantação

Na primeira [execução remota](https://github.com/Faegod/Estudafae/actions/runs/49541962499), 14 dos 15 testes de navegador passaram. O clique em Favoritar logo após a navegação não persistiu. Os controles de escrita, prova e backup agora só ficam ativos quando o React está pronto para responder. O teste de regressão atrasa em 500 ms a entrega do módulo da aula e confere o estado do favorito antes e depois de recarregar. A condição de aceitação da implantação foi mantida.
