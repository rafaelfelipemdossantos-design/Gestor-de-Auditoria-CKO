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
## Versão v4 (melhorias anteriores)

- **Celular:** layout sem rolagem lateral, safe-area, cabeçalho compacto e equipe em **cartões** no lugar da tabela larga.
- **Importar planilha:** aceita `.xlsx`, `.xls`, `.csv`, `.tsv`, `.txt` ou texto colado direto do Excel. Cabeçalhos com ou sem acento.
- **Sincronizar responsáveis:** atualiza o responsável de cada loja pelo **setor** do cadastro (auditorias já salvas não mudam).
- **Equipe:** colunas "Na lista" (lojas do setor nesta ferramenta) e "Auditadas", destaque âmbar quando difere de "Lojas atendidas", selo NOVO (até 90 dias) e aviso de setores sem cadastro.
- **Auditoria:** barra de progresso, filtros (Todas / Aguardando / Conferidas / Divergentes), busca por setor e selo de divergência no cartão.
- **PWA:** cache `cko-v4`, página principal com rede primeiro (atualiza sozinha), logo oficial no cabeçalho e manifest corrigido.

## Versão v5 (rolagem e experiência profissional)

- **Rolagem vertical reforçada:** a página passa a usar o documento como área principal de rolagem, evitando travas causadas por overflow do `body`; o gesto vertical e o zoom do navegador ficam disponíveis em celulares.
- **Modais de auditoria e reset:** o documento não recebe bloqueio global de rolagem; diálogos fecham ao tocar fora ou pressionar `Esc`, mantêm o foco acessível e evitam confirmar ações destrutivas por engano. O modal de auditoria continua rolável por toque.
- **Navegação:** botão flutuante **Voltar ao topo** em páginas longas e reposicionamento ao topo ao trocar de aba.
- **Acessibilidade:** opção para pular direto ao conteúdo principal, zoom não bloqueado e respeito à preferência de movimento reduzido do dispositivo.
- **PWA:** cache atualizado para `cko-v5`, para substituir os arquivos antigos após a sincronização.
