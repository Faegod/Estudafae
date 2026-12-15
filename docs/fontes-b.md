# Pesquisa e validação das aulas 04 a 06

As referências completas, com títulos e URLs, ficam em `src/data/04.json`, `05.json` e `06.json`. Os textos incluem links contextuais. Todos os casos numéricos são exercícios autorais, sem identificação de pessoas nem alegação de atendimento real. Os sintomas de suporte correspondem aos comportamentos documentados pelos fabricantes e manuais citados.

## 04 • Firmware e inicialização

Consultei a especificação UEFI 2.10, capítulo 3, para seleção e persistência das opções de partida. A exigência de mapa corrente em ExitBootServices aparece no trecho indexado da [especificação 2.11, p. 288](https://uefi.org/sites/default/files/resources/UEFI_Spec_Final_2.11.pdf#page=288). O texto do PDF completo não foi auditado. A separação entre firmware, bootmgfw, winload e kernel segue o guia de diagnóstico do Windows. O exemplo de ESP FAT32 diz respeito ao Windows em disco GPT. As regras de autorização e as possíveis repercussões para BitLocker seguem as referências específicas da Microsoft. Os retornos de Confirm-SecureBootUEFI foram conferidos no manual, inclusive o caso de privilégio insuficiente. Sem Windows ou firmware real neste ambiente, nenhuma alteração ou execução de PowerShell foi realizada.

## 05 • Armazenamento

Os capítulos de OSTEP sobre discos e SSDs fundamentam os modelos mecânico e de tradução da flash. A associação M.2 com diferentes interfaces pode ser conferida nas fichas dos modelos [Crucial M500 SATA](https://content.crucial.com/content/dam/crucial/ssd-products/m500/flyer/productflyer-crucial-m500-ssd-en.pdf#page=2) e [Crucial P1 PCIe NVMe](https://content.crucial.com/content/dam/crucial/ssd-products/p1/flyer/crucial-p1-nvme-m2-ssd-productflyer.pdf#page=2). A tabela GPT foi verificada nos trechos indexados do UEFI Forum e nas respostas técnicas da Microsoft. Houve limitação de acesso direto ao capítulo 5 em HTML. A especificação FAT da Microsoft, hospedada pela Universidade de Tecnologia de Eindhoven, dá o limite exato do campo de tamanho de 32 bits. O quadro comparativo do Windows o apresenta arredondado.

O comportamento de diretórios, inodes e diário segue o manual ext4. A retenção de arquivo aberto e a distinção entre sincronização do arquivo e do diretório foram verificadas nos manuais das chamadas unlink e fsync. Em Linux local, findmnt, df e du apresentaram os tipos de resultado esperados. A tentativa com lsblk falhou pela ausência de /sys/dev/block no contêiner. A aula explica como registrar essa limitação em vez de deduzir ausência de armazenamento.

## 06 • Eletrônica e hardware

Apliquei as equações de circuitos da OpenStax e o contraste entre comportamento ôhmico e não linear. O exemplo de margem usa tensões didáticas, sem atribuí-las a uma família real. A referência da Texas Instruments explica margens de ruído e o artigo da mesma empresa contextualiza a resposta do regulador. A expressão de queda no capacitor é a aproximação ideal obtida de carga igual a capacitância vezes tensão, com corrente constante no intervalo.

As orientações de risco se baseiam nos documentos de segurança da Seasonic e Dell. O exercício não solicita testes elétricos físicos. A triagem segue os sintomas do guia de suporte Dell e a explicação de limitação térmica da Intel. A consulta de registros usa a documentação Microsoft de Get-WinEvent, o provedor de WHEA e o significado do evento 41. As consultas em Windows são documentais. Os horários, alertas e a matriz de memória são exemplos para análise, sem alegação de medição nesta máquina.

## Limites da consulta

Pesquisa em documentação pública e trechos indexados, com verificação do escopo de cada alegação. Não foi feito teste HTTP automatizado de disponibilidade de todas as URLs, nem reproduzido um incidente físico. Os procedimentos são de observação. Comportamentos específicos de firmware, controles térmicos e assistência devem ser consultados no manual do equipamento em questão.
