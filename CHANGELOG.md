# Alterações
## Versão 29
- Botão Ver exemplos; o app abre mesmo quando o navegador bloqueia o armazenamento.
## Versão 28, 01/01/2027
- Importar arquivo preserva imagens, modelos e tipos; exemplos incluídos; cartão centralizado com letra serifada.
## Exclusão, 30/12/2026
- Confirmações em janelas do app; trilhas com cartões podem ser excluídas.
## Troca de trilha, 30/12/2026
- Nome no topo atualizado na hora; trilha aberta aparece primeiro na lista.
## Tópicos do ENEM, 30/12/2026
- Tópico principal e assunto selecionáveis na trilha ENEM.
## Trilhas e imagens, 29/12/2026
- Nova escolha de trilha; arrastar pontos, girar, cobrir nomes, recortar, desfazer e ampliar imagens.
## Controles, 29/12/2026
- Desfazer, pausar e continuar, atalhos de teclado, mover cartões entre trilhas.
## Modelos e nivelamento, 29/12/2026
- Modelos de Medicina, Direito e Engenharia; nivelamento que não altera datas.
## Redação como flashcard, 29/12/2026
- Removido o registro de notas; Redação segue como matéria, com sugestões no cadastro.
## Associação e redações, 29/12/2026
- Cartão de associação; registro de redações do ENEM, incluído no backup e na exclusão total.
## Tipos, 29/12/2026
- Subtópico, múltipla escolha (2 a 5 alternativas) e caso prático.
## Painel, 29/12/2026
- Minhas trilhas com indicadores; pausar, arquivar, reiniciar progresso (com desfazer); excluir todos os dados.
## Imagens, 29/12/2026
- Imagem nos cartões e pontos numerados (um cartão por ponto); backup inclui imagens. Banco inalterado.
## Trilhas, 29/12/2026
- Quatro segmentos, várias trilhas, matérias e cores por segmento; backup inclui trilhas. Banco inalterado.
## Tela de estudo, 29/12/2026
- Tela cheia com cartão empilhado, "Ver resposta" e apenas "Revisar" (De novo) e "Já sei" (Bom). Intervalos inalterados.
## Código separado, 29/12/2026
- app.js dividido em db.js, app.js, study.js, io.js e init.js (scripts clássicos, não módulos ES).
## Privacidade, 29/12/2026
- Página privacidade.html, ligada em Importar e backup. Preencher responsável e contato.
## Fase 0 (parcial), 29/12/2026
- Restauração de backup validada e atômica; campos desconhecidos preservados.
- Importação em uma transação, com IDs novos e sem repetidos.
- Gravações confirmadas só no fim da transação.
- Sessão de estudo relê o cartão antes de gravar (edição e exclusão respeitadas).
- Seleção do dia persiste após recarregar.
- Escape de valores exibidos; acessibilidade do virar cartão e dos campos de arquivo.
- Service worker v10: não guarda erros e só apaga caches "central-".
- Agendador em scheduler.js, com testes: node --test tests/scheduler.test.js

Pendente na Fase 0: conversão para módulos ES, SheetJS e pdf.js locais e atualizados.
