# BACEN com o Burrão Preguiçoso 🫏

[Estudar no GitHub Pages](https://wandrad3.github.io/bacen-burrao-preguicoso/) — livro digital independente para Auditor do Banco Central, Perfil 4.

## Edição 2 completa (31/12/2026)
- 99 capítulos revisados: 71 específicos e 28 gerais, com leitura responsiva, PDF, roteiro TXT, quadro de fixação, questão autoral de cinco alternativas comentada e fontes primárias.
- 12 consolidações autorais das questões dos capítulos, com atividades discursivas. Os três simulados, áudios e materiais anteriores ficam como históricos. Tentativas anteriores permanecem no armazenamento local. Provas reais: links de cadernos e gabaritos oficiais, separados das questões autorais.
- Sumário completo: `editorial/catalogo.csv`. Matriz de cobertura: `editorial/cobertura-v2.csv`. Mapeamento indicativo do edital do Perfil 4; não substitui o estudo aprofundado das referências nem a conferência de retificações.
- A fila de áudio está em `editorial/audio-jobs.json`. Em 31/12/2026, 20 narrações aprovadas e 79 pendentes. Novas narrações só aparecem ao atender os critérios de revisão e hash do roteiro. Codex produz os áudios sem alterar os textos.

## Fluxo
Leia [AGENTS.md](AGENTS.md). GPT faz a autoria, pesquisa, memória e revisão; Codex somente converte os roteiros já finalizados em áudio. A fonte editorial é `editorial/licoes.txt`, e os documentos de contexto estão em `editorial/`.

Para verificar: `python scripts/build_editorial.py --check`. Para gerar PDFs: `pip install reportlab==4.4.10` e `python scripts/build_editorial.py --pdf`. Para gerar o índice após áudio novo: `python scripts/build_editorial.py`. Rode `python -m http.server 8000` para abrir localmente.

## Publicação
`.github/workflows/pages.yml` valida os dados, renderiza os 99 PDFs da edição vigente e publica os arquivos estáticos, quando Pages usa GitHub Actions. Configure Settings → Pages → Build and deployment → Source → GitHub Actions. A publicação da edição completa, inclusive os PDFs gerados no pipeline, requer GitHub Actions. Resultados pessoais ficam no navegador, não no GitHub.
