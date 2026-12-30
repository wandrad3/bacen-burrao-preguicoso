# BACEN com o Burrão Preguiçoso

Biblioteca pública de estudo para Auditor do Banco Central, Perfil 4. Projeto educacional independente.

- **Leitor** reúne os capítulos em PDF, os roteiros TXT e as narrações disponíveis. Os respectivos arquivos estão em `acervo/`.
- **Simulados** incluem os treinos técnicos autorais das semanas 1 a 3, com questões objetivas, discursivas e espelhos de correção.
- As tentativas, o progresso e os rascunhos são armazenados no navegador. Exporte CSV para recalcular pontuações ou JSON para levar a tentativa e, se desejar, o texto da discursiva para correção.
- O GitHub Pages serve somente arquivos estáticos. Os resultados pessoais não integram o repositório.

Para rodar localmente, abra `index.html` ou sirva esta pasta com `python -m http.server 8000`. Para publicar, o GitHub Pages usa GitHub Actions. Um push em `acervo-bloco-3` roda `.github/workflows/publicar-acervo.yml`, que valida o índice e publica o site estático.
