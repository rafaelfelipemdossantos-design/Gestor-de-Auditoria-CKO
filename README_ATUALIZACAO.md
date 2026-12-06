# Auditoria CKO · Painel Operacional

## O que mudou na v6

A ferramenta agora abre em um painel operacional com quatro áreas: **Visão geral**, **Lojas e auditorias**, **Divergências** e **Equipe**. O resumo destaca o avanço da carteira, o que ainda aguarda conclusão e as lojas com diferença confirmada. No celular, a navegação fica acessível na parte inferior; no desktop, aparece em uma barra lateral.

O painel de divergências mostra cada unidade pelo seu **ID original**, nome, canal, setor, responsável, data, componentes da contagem física, total CKO, quantidade Retail X e diferença assinada. A busca e o filtro por direção do desvio ajudam a localizar rapidamente os registros. A lista pode ser exportada em CSV ou impressa.

A regra usada é **Regular + Papa-Fila + Self CKO = total físico CKO** e **diferença = total CKO − Retail X**. CNPJ é informativo e não entra na soma. Uma diferença só aparece como confirmada quando a auditoria tem status **Resolvido** e valores disponíveis nos dois lados. Auditorias pendentes que já tenham valores divergentes aparecem separadas como prévias, sem inflar o total confirmado.

A carteira continua preservando os IDs distintos, mesmo quando duas linhas têm o mesmo nome de loja. A tela de auditoria mantém o lançamento/edição por loja. A importação local da equipe, os logins mascarados, o backup/restauração e a exportação geral continuam disponíveis.

## Compatibilidade e privacidade

Nenhuma chave de armazenamento foi renomeada: `aud_stores_final`, `aud_data_final`, `aud_team_v1` e `aud_team_source_v1` continuam sendo utilizadas. Assim, a atualização visual não substitui nem migra os dados já guardados no navegador. A equipe não está embutida no site público: cadastro, auditorias e backup permanecem no armazenamento local do navegador usado. Não há sincronização automática entre dispositivos.

O logo original `logo.png` foi mantido sem alterações. A interface e os ícones PWA passaram a usar cópias transparentes geradas em novos arquivos. O cache offline foi atualizado para `cko-v6-operacional` e inclui a folha de estilos, a foto do banner e os novos ícones.

## Recursos visuais

A foto decorativa do banner foi selecionada em resultados do Unsplash e incluída como arquivo local otimizado, mantendo sua proporção original. A licença do Unsplash permite uso gratuito comercial e não comercial; atribuição é apreciada, embora não seja obrigatória: [Unsplash License](https://unsplash.com/license).

## Publicação

O site permanece estático e publicado pelo GitHub Pages. Após a sincronização do Service Worker, o navegador passa a servir a versão v6. Em caso de cache antigo persistente, feche e reabra a ferramenta; os dados locais não devem ser apagados para atualizar a interface.
