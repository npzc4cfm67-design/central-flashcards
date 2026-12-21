# Central de Flashcards — Acadêmico Sofisticado

Aplicativo web instalável, responsivo para iPad e iPhone. Os dados são armazenados localmente no navegador via IndexedDB; não há conta, servidor ou sincronização automática.

## Recursos
- Biblioteca com cadastro, edição, exclusão, busca e filtros.
- Estudo livre com seleção por matéria, ciclo e assunto.
- Minha seleção do dia para combinar cartões de diferentes matérias.
- Revisão programada em 1, 3, 7, 14, 21, 28 dias e depois a cada 45 dias.
- Resposta "Preciso rever" agenda novamente para o dia seguinte sem avançar o ciclo.
- Importação CSV, JSON, XLSX, XLS e extração de texto de PDFs digitais.
- Exportação e restauração de backup JSON.

## Publicação
Envie os arquivos desta pasta para a raiz do repositório GitHub Pages. O site é público, mas os cartões permanecem no navegador de cada dispositivo.

## Importação PDF
PDFs com texto selecionável são extraídos para um cartão provisório; revise e edite o conteúdo antes de usar. PDFs escaneados/imagens exigem OCR, que não está incluído nesta versão.


## Atualização de importação e filtros
- Importação reconhece cabeçalhos com ou sem acentos e variações comuns: Matéria/Disciplina, Frente/Pergunta, Verso/Resposta, Assunto/Tópico e Ciclo/Nivelamento.
- Formatos aceitos: CSV, JSON, XLSX, XLS, HTML/HTM e PDF. Arquivos HTML com tabelas (incluindo exportações do Excel) são lidos automaticamente.
- Os filtros de matéria são preenchidos a partir das matérias encontradas nos cartões; os ciclos de estudo também incluem valores encontrados na importação.
- Os campos Matéria e Tópico oferecem sugestões com base nos dados já cadastrados.
- Ao reimportar cartões com a mesma frente e verso, os metadados são atualizados sem apagar o progresso de revisão.
