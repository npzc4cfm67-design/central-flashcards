# Central de Flashcards

Aplicativo web progressivo (PWA) para organizar e revisar flashcards. A versão é totalmente local: não usa Supabase, login ou sincronização em nuvem.

## Arquivos
- `index.html`: página principal.
- `styles.css`: aparência e layout responsivo.
- `app.js`: banco local, cadastro, filtros, revisão, importação e backup.
- `config.js`: configuração local (opcional; mantido para ajustes futuros).
- `manifest.webmanifest`: metadados para instalação como PWA.
- `sw.js`: cache/offline do aplicativo.
- `template.csv`: modelo de importação.

## Publicar no GitHub Pages pelo iPad
1. Crie um repositório no GitHub.
2. Na página do repositório, escolha **Add file > Upload files**.
3. Envie os arquivos acima para a raiz do repositório (não envie apenas o ZIP).
4. Faça **Commit changes**.
5. Abra **Settings > Pages**.
6. Em **Build and deployment**, escolha **Deploy from a branch**, branch `main` e pasta `/ (root)`, depois salve.
7. Aguarde a publicação e abra o endereço informado pelo GitHub Pages no Safari.
8. No Safari, use **Compartilhar > Adicionar à Tela de Início**.

## Uso e dados
- Os cartões ficam no IndexedDB do navegador/dispositivo em que foram criados.
- Faça backups regularmente em **Importar e backup > Exportar backup JSON**.
- Para restaurar, selecione um backup JSON nessa mesma seção.
- Para importar, use CSV, JSON ou Excel XLSX/XLS. A importação de Excel usa uma biblioteca CDN e requer internet.
- O aplicativo deve ser servido por HTTPS (GitHub Pages atende a isso); não abra o HTML diretamente como `file://`.

## Colunas de importação
`pergunta`, `resposta`, `matéria`, `ciclo`, `assunto`. O sistema também reconhece nomes equivalentes em inglês, como `question`, `answer`, `subject`, `cycle` e `topic`.

## Observação
Este é um MVP local. O armazenamento do navegador pode ser apagado pelas configurações do Safari; mantenha cópias de backup. A sincronização entre dispositivos não está implementada.
