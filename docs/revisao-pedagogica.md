# Revisão pedagógica do módulo 01

Revisão por agente distinto dos autores dos seis capítulos. Comparei os objetivos da grade com o texto, as atividades propostas, os tópicos do banco e as perguntas de recuperação. Examinei os controles e os modelos de simulação no código. O foco foi entender se um iniciante conseguiria explicar as causas, fazer uma previsão e interpretar evidências sem recorrer a uma definição ainda ausente.

## Parecer por aula

| Aula | Dificuldade identificada e correção aplicada ao MDX | Evidência de aprendizagem proposta |
| --- | --- | --- |
| 01 · Arquitetura | O primeiro diagrama presumia familiaridade com caches e registradores. Introduzi esses conceitos e as escalas de dados antes da figura. Expliquei colchetes no pseudocódigo, latência, vazão, unidades e variáveis dos cálculos. | Rastrear a soma até R3, estimar o custo de uma falta e justificar como um núcleo ocupado pode aparecer como baixa utilização agregada na amostra. |
| 02 · Representação | O salto de FF para 255 e as contas de ordem dos bytes ocultavam etapas. Explicitei os oito bits, o transporte em decimal, a soma módulo 256 e a conversão de cada byte. Antecipei as formas NFC e NFD e indiquei uma alternativa em papel. | Reconstruir os campos do registro, explicar por que FF admite duas interpretações e distinguir comprimento de texto e quantidade de bytes. |
| 03 · Sistemas operacionais | A primeira chamada de sistema já mencionava threads antes da definição. Introduzi os termos, detalhei a espera no rodízio, expliquei a TLB e acrescentei uma previsão verificável de troca de página em FIFO e LRU. | Localizar a espera de A entre 2 e 4 ms e prever qual política produzirá nova falta após o acesso à página 0. Distinguir um processo bloqueado de pressão sistêmica usando a série temporal. |
| 04 · Inicialização | O grande número de siglas favorecia a confusão entre interface, particionamento e sistema de arquivos. Expandi BIOS, MBR e GPT, separei as três decisões, expliquei hashes e certificados e relacionei a figura ao simulador. | Comparar falha de detecção e ausência de aplicativo EFI. Explicar como o modo UEFI e o resultado False da consulta podem coexistir. |
| 05 · Armazenamento | A passagem entre setor, bloco e capacidade usava diferentes escalas. Detalhei o caso de oito setores por bloco, o limite decimal equivalente do MBR, a experiência com setores de tamanhos distintos, o percentil 99 e a conferência de CRC32. | Prever o efeito de setores maiores sobre o alcance do MBR e explicar a impossibilidade de criar arquivos apesar de blocos livres no exemplo de esgotamento de inodes. |
| 06 · Eletrônica | A expressão da queda de tensão introduzia notação nova sem explicitar unidades. Defini corrente contínua, carga, energia, resistência, mili, capacitância e a função dos termos da aproximação. Expandi WHEA antes da matriz de suporte. | Prever a variação de corrente com resistência dobrada no simulador. Distinguir evidência sobre o reinício de inferências sobre sua causa, sem manipular equipamentos. |

## Conferência e limites

Conferi os títulos da grade e a existência dos recursos para as seis aulas. Cada banco continha 20 itens, com seis ou sete cartões de recuperação por aula. As alterações pedagógicas preservaram cabeçalhos, frontmatter, comandos, diagramas e laboratórios. A verificação de integridade desses trechos foi feita por comparação de texto durante a edição.

A sequência tem uma passagem clara de mecanismos para decisões de suporte. Não encontrei impedimento pedagógico remanescente nesta leitura. Os critérios da última coluna são propostas para observar o domínio do estudante. Não houve aplicação com uma turma ou medição empírica de aprendizagem. A revisão de gabaritos, a validação das fontes, os testes de navegador e a avaliação de acessibilidade exigem evidências próprias.
