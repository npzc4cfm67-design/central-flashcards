# Kit de ícones — Central de Flashcards

Este pacote contém somente os arquivos de ícones e a configuração relacionada.

## Estrutura
- `favicon.ico`: ícone tradicional de navegador (múltiplas resoluções).
- `icons/apple-touch-icon.png`: ícone usado pelo Safari ao adicionar à Tela de Início no iPhone/iPad.
- `icons/icon-192.png` e `icons/icon-512.png`: ícones do PWA.
- `icons/icon-maskable-512.png`: versão maskable para instalações compatíveis.
- `manifest.webmanifest`: manifesto PWA com os caminhos dos ícones.
- `icons-head.html`: linhas que devem estar dentro do `<head>` do `index.html`.

## Instalação
Copie `favicon.ico`, `manifest.webmanifest` e a pasta `icons/` para a raiz do repositório, mantendo exatamente essa estrutura.

No `index.html`, dentro de `<head>`, use o conteúdo de `icons-head.html`.
