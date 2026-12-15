# Revisão técnica independente | Fundamentos da computação

O revisor leu as aulas, os cartões, o glossário, os enunciados, a alternativa marcada, os três distratores e a justificativa de cada item. A numeração abaixo segue a ordem no arquivo de questões antes do sorteio. A revisão é conceitual e documental. Uma execução local só é declarada quando observada. Fontes detalhadas estão nos arquivos de dados de cada aula.

## 01 · Arquitetura

- Conferidos os 20 itens com os manuais da Intel, material MIT 6.004, guia de DMA e topologia do kernel, manuais de `free` e `lscpu`.
- Recalculados o tempo de CPU de 900 milhões de ciclos a 3 GHz (0,30 s), a média com penalidade adicional (2 ns + 0,05 × 80 ns = 6 ns) e a probabilidade condicional de seguir além da L2 (10% × 20% = 2%). O item 9 usa outra penalidade, com resposta de 5 ns.
- `free -h` exibiu a coluna de disponibilidade. `lscpu` não obteve a topologia por ausência do arquivo de sysfs mencionado na aula. A amostra é didática.
- Recomendada a troca de “centenas de vezes em poucos ciclos” no item 8, a simplificação de um distrator sobre conclusão de DMA no item 17 e uma tarefa do simulador baseada na sequência de acessos, sem exigir ajuste das latências.

## 02 · Dados

- Revisados os 20 itens com os materiais do MIT, Python, NIST, [RFC 3629](https://www.rfc-editor.org/rfc/rfc3629) e [UAX 15](https://www.unicode.org/reports/tr15/). Conferidos o transporte na soma sem sinal e o overflow com sinal, o meio somador, o peso negativo do bit superior e a diferença entre valor e interpretação.
- Os blocos Python foram executados em sequência. Obtidos `4660 13330`, `255 -1`, `4 0`, `41c3a7c3a36f 4 6`, `6 8 False True` e a comparação visual entre decodificações. A decomposição das duas letras acentuadas acrescenta dois pontos de código e dois bytes.

## 03 · Sistemas operacionais

- Conferidos os 20 itens com OSTEP (processos, escalonamento, concorrência, paginação e TLB), documentação do kernel e manuais Linux. A troca de privilégio não implica mudança de tarefa. Uma falta na TLB não implica paginação no disco.
- Na tabela da aula, o rodízio de 2 ms conclui B em 4 ms e A em 8 ms. Na questão 8, a demanda é diferente. B usa os intervalos [2,4) e [6,7), portanto termina aos 7 ms. Na questão 12, 8.205 = 2 × 4.096 + 13.
- As duas consultas de `ps` retornaram os cabeçalhos descritos. `getconf PAGESIZE` retornou 4096 neste ambiente. `vmstat 1 5` produziu cinco linhas de dados após os dois cabeçalhos. Nenhum dado de processo foi incorporado à aula.
- Identificada uma divergência entre a contagem de estados ativos no texto e o nó de encerramento do diagrama. A nova redação explicita a diferença.

## 04 · Inicialização

- Revisados os 20 itens contra a sequência de boot do Microsoft Learn, [UEFI 2.10, capítulo 3](https://uefi.org/specs/UEFI/2.10/03_Boot_Manager.html), documentação de GPT e Secure Boot, BitLocker, `msinfo32` e `Confirm-SecureBootUEFI`. A janela de login no item 14 começa após as duas fases anteriores. O novo total é 9 + 2 + 9,5 = 20,5 s.
- Os resultados de PowerShell são documentais. Não houve execução de comandos em firmware ou Windows. A falha de autorização deixa indeterminado o estado do Secure Boot.
- O [catálogo do UEFI Forum](https://uefi.org/specifications) confirma o destino do PDF 2.11. A ferramenta não abriu o arquivo integral. O [sumário 2.11](https://uefi.org/specs/UEFI/2.11/) identifica a seção 7.4.6. A necessidade da chave atual do mapa foi cruzada com o [texto normativo 2.7, seção ExitBootServices](https://uefi.org/sites/default/files/resources/UEFI_Spec_2_7.pdf#page=325).

## 05 · Armazenamento

- Revisados os 20 itens. Cruzados os manuais Linux de montagem, uso do espaço, `fsync` e `unlink`, o guia ext4 do kernel, o FAQ de GPT da Microsoft, o quadro comparativo dos sistemas de arquivos do Windows e os capítulos sobre discos e SSDs de OSTEP.
- O [sumário oficial UEFI 2.10](https://uefi.org/specs/UEFI/2.10/) confirma o endereço do capítulo 5. A ferramenta não exibiu esse capítulo diretamente. A [documentação da Microsoft](https://learn.microsoft.com/pt-br/windows-hardware/manufacture/desktop/windows-and-gpt-faq) serviu de segunda fonte. A [figura normativa do UEFI Forum](https://uefi.org/sites/default/files/resources/UEFI%20Spec%202_6_C%20Aug%2031%20with%20password.pdf#page=209) também confirma a organização primária e de reserva e o CRC do cabeçalho.
- Conferidas as unidades. 25.600 × 4.096 bytes/s = 100 MiB/s. A meia rotação a 7.200 rpm vale cerca de 4,17 ms. A escala de 2 TiB do MBR convencional com setores de 512 B se distingue do tamanho máximo de arquivo FAT32 de 4.294.967.295 bytes.
- `findmnt`, `df -h`, `df -i` e `du -sh` funcionaram localmente no diretório das aulas. `lsblk` não acessou `/sys/dev/block`, limitação contemplada no texto.

## 06 · Eletrônica e diagnóstico

- Revisados os 20 itens e a distinção entre potência e energia, margem lógica, ativação de proteção térmica e evidência diagnóstica. Conferidos OpenStax, artigos da Texas Instruments, Dell, Intel e documentação Microsoft de WHEA, evento 41 e `Get-WinEvent`.
- A condição ideal de 5 V em 1.000 Ω corresponde a 5 mA e 25 mW, ou 1,5 J em 60 segundos. A fonte de 240 W com eficiência de 80% na questão 12 absorve potência ativa de 300 W no ponto descrito. Os 60 W restantes são perdas.
- A simulação passou a aceitar 1.000 Ω. A aula restringe as práticas a observação externa, análise de registros e cálculos. A [orientação do fabricante sobre fontes](https://www.corsair.com/ca/en/explorer/diy-builder/power-supply-units/can-i-open-up-my-power-supply/) corrobora o risco de carga residual. Não houve intervenções em equipamento nem consultas ao log de um Windows real.

## Segunda leitura dos itens modificados

- Aula 02, itens 3 e 10. Reservar um código além dos 512 sensores exige dez bits. A sequência `5A 0C` em ordem de menor peso primeiro equivale a `0x0C5A`.
- Aula 04, itens 8 e 20. Uma alteração do mapa exige a chave corrente. Uma revogação aplicável na dbx prevalece sobre o reconhecimento de uma assinatura.
- Aula 05, itens 10 e 13. A seleção de colunas de `lsblk` coincide com a prática. A razão 32 GB / 20 GB é 1,6.
- Aula 06, itens 5 e 7. A descarga ideal de 1 A por 10 µs em 100 µF representa uma variação de 0,1 V em módulo. A margem de nível alto vale 2,8 V − 2,1 V = 0,7 V.

## Fechamento

Foram inspecionadas seis aulas, 40 cartões, 45 entradas de glossário e 120 questões com enunciados distintos. As duas alterações de alternativas e enunciados da aula 01 foram verificadas no JSON. Os exercícios das aulas 01 e 02 passaram a especificar os parâmetros disponíveis nos controles. A aula 03 diferencia explicitamente os três estados ativos do estado final. Não restou erro conceitual conhecido nos materiais examinados. Esta revisão não substitui execução do site, testes de navegação, validação em dispositivos reais ou uma revisão humana especializada.
