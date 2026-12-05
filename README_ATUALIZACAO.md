# Atualização do Gestor de Auditoria CKO

## O que mudou

- Nova aba **Equipe / Promotores**, com indicadores, pesquisa e filtro por cidade.
- Importação local de arquivos `.txt`, `.tsv` e `.csv` com o cadastro da equipe.
- Logins Retail X mascarados por padrão; exportar a equipe ou gerar backup pede confirmação.
- Backup/restauração JSON para preservar auditorias e cadastro local.
- O botão de reset limpa somente os dados desta ferramenta, sem apagar outras informações do navegador.
- Correção na contagem de divergências e proteção/escape dos dados apresentados e exportados.

## Como carregar o cadastro

1. Abra a ferramenta e selecione **Equipe / Promotores**.
2. Clique em **Importar cadastro** e escolha seu arquivo TXT/TSV/CSV.
3. Use a pesquisa e o filtro por cidade. Os logins ficam mascarados até escolher **Revelar logins**.

O cadastro não está embutido neste repositório público. Após importar, ele fica no armazenamento local do navegador usado naquele dispositivo; não é enviado para um servidor e não sincroniza automaticamente com outros dispositivos. Faça backups e exportações somente em locais autorizados. Quem tiver acesso ao mesmo navegador/dispositivo também poderá acessar os dados locais.

## Publicação

O site é estático e pode ser publicado no GitHub Pages. O Service Worker usa uma nova versão de cache para os navegadores receberem a atualização.