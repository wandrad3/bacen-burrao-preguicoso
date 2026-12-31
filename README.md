# BACEN com o Burrão Preguiçoso 🫏

[Estudar no GitHub Pages](https://wandrad3.github.io/bacen-burrao-preguicoso/) — livro digital independente para Auditor do Banco Central, Perfil 4.

## Edição 2 (31/12/2026)
- 20 capítulos novos dos blocos 1 e 2: leitura responsiva, PDF de duas páginas, roteiro TXT, quadro de fixação, teste de cinco alternativas e referências.
- Duas consolidações autorais das questões dos capítulos, com discursivas preservadas. Os três simulados e os 22 áudios antigos ficam como históricos e as tentativas anteriores permanecem no armazenamento local do navegador. Provas reais: links oficiais, gabaritos separados.
- 99 capítulos previstos (71 específicos, 28 gerais); 79 ainda não redigidos nesta edição: 9 já disponíveis na edição anterior (bloco 3) e 70 ainda planejados. O mapa é indicativo, sujeito a conferência do edital e retificações. Acesse `editorial/catalogo.csv`.
- A fila de áudio está em `editorial/audio-jobs.json`. Novas narrações só aparecem ao atender os critérios de revisão e hash do roteiro. Não há nova narração nesta entrega.

## Fluxo
Leia [AGENTS.md](AGENTS.md). GPT faz a autoria, pesquisa, memória e revisão; Codex somente converte os roteiros já finalizados em áudio. A fonte editorial é `editorial/licoes.txt`, e os documentos de contexto estão em `editorial/`.

Para verificar: `python scripts/build_editorial.py --check`. Para gerar PDFs: `pip install reportlab==4.4.10` e `python scripts/build_editorial.py --pdf`. Para gerar o índice após áudio novo: `python scripts/build_editorial.py`. Rode `python -m http.server 8000` para abrir localmente.

## Publicação
`.github/workflows/pages.yml` valida os dados e publica os arquivos estáticos, quando Pages usa GitHub Actions. Configure Settings → Pages → Build and deployment → Source → GitHub Actions. Se o repositório ainda usa publicação por branch main, a edição também permanece acessível pelos arquivos na raiz. Resultados pessoais ficam no navegador, não no GitHub.
