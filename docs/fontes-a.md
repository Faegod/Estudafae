# Caderno de pesquisa das aulas 01 a 03

Consulta de 15 de dezembro de 2026. O campo `sources` dos arquivos `src/data/01.json`, `02.json` e `03.json` contém as referências exibidas ao estudante. Abaixo estão as correspondências com as decisões didáticas e os limites da validação. Exemplos numéricos e casos de atendimento servem para reproduzir sintomas. Não há telemetria de clientes.

## 01 · Arquitetura de computadores

- O [índice dos manuais da Intel](https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html) delimita os assuntos dos volumes de arquitetura e de instruções. A aula emprega uma máquina de registradores didática. O exemplo de LOAD e STORE não é código executável em x86.
- O [MIT 6.004, unidade 14](https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/pages/c14/c14s1/) relaciona localidade, blocos, etiquetas e custo médio. Na conta de uma camada, a penalidade é o custo adicional. O simulador distingue níveis com custos totais e emprega outro conjunto de valores.
- O [guia de mapeamento de DMA](https://docs.kernel.org/core-api/dma-api-howto.html) distingue o endereço usado pelo dispositivo do endereço físico. O diagrama destaca o fluxo de dados e evita fixar um caminho físico único.
- O [manual de lscpu](https://man7.org/linux/man-pages/man1/lscpu.1.html) e a [documentação de topologia](https://docs.kernel.org/admin-guide/cputopology.html) descrevem as fontes das informações. A execução local de lscpu falhou porque o ambiente não oferece /sys/devices/system/cpu/possible. A aula oferece uma amostra identificada e ensina a descrever a restrição. O comando free foi executado com a coluna de disponibilidade presente.

## 02 · Sistemas binários e representação de dados

- Conferidos os pesos e a inversão seguida de soma no [MIT 6.004, unidade 1](https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/pages/c1/c1s1/) e a diferença entre múltiplos decimais e binários no [NIST](https://physics.nist.gov/cuu/Units/binary.html).
- Conferidos os parâmetros de [conversão de inteiros no Python](https://docs.python.org/3/library/stdtypes.html), as [frações binárias](https://docs.python.org/3/tutorial/floatingpoint.html), a codificação em um a quatro bytes na [RFC 3629, seção 3](https://www.rfc-editor.org/rfc/rfc3629.txt) e as formas compostas e decompostas no [anexo Unicode 15](https://www.unicode.org/reports/tr15/).
- Os comandos Python rodaram localmente. Foram observados 4660 e 13330 para as duas ordens, 255 e −1 para o byte FF, máscara de valor 4 e soma reduzida a zero. A palavra composta ocupou seis bytes UTF-8 e a forma decomposta, oito. A recomposição restaurou a igualdade. A exibição dos caracteres depende do terminal.

## 03 · Sistemas operacionais

- O livro aberto Operating Systems: Three Easy Pieces fundamenta [execução](https://pages.cs.wisc.edu/~remzi/OSTEP/intro.pdf), [escalonamento](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched.pdf), [paginação](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf), [tradução com TLB](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-tlbs.pdf) e [concorrência](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf). O exercício de rodízio considera uma CPU e ignora o custo das trocas.
- A [documentação POSIX threads em Linux](https://man7.org/linux/man-pages/man7/pthreads.7.html) distingue estado próprio e compartilhado. A seção [intro.races do rascunho de C++](https://eel.is/c++draft/intro.races) explicita o comportamento indefinido. A tabela da aula separa acessos elementares bem definidos para explicar a perda do incremento.
- Consultados o [contrato de read](https://man7.org/linux/man-pages/man2/read.2.html), o [modelo de memória do kernel](https://www.kernel.org/doc/html/latest/admin-guide/mm/concepts.html) e os manuais de [ps](https://man7.org/linux/man-pages/man1/ps.1.html), [free](https://man7.org/linux/man-pages/man1/free.1.html) e [vmstat](https://man7.org/linux/man-pages/man8/vmstat.8.html). Foram executados os dois comandos ps, free -h, getconf PAGESIZE e vmstat 1 5. A página básica observada era de 4096 bytes e não havia swap configurada. Por isso a aula identifica como didático o cenário de troca intensa.
