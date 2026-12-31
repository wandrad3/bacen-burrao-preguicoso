# BACEN com o Burrão Preguiçoso — instruções de trabalho

## Responsabilidades
- **GPT (editor editorial):** pesquisa em fontes primárias, conferência com o edital e retificações, autoria e revisão, questões, roteiros e atualização da memória de continuidade. Não sintetiza áudio.
- **Codex (produção de áudio):** pega os roteiros finalizados na fila `editorial/audio-jobs.json`, gera narração em português brasileiro por serviço autorizado/selecionado pelo proprietário, revisa a dicção, duração, integridade e gera comprovante. Não escreve, resume, reestrutura nem substitui conteúdo dos capítulos. Não altera os arquivos editoriais para acomodar um TTS.
- **CI:** valida e publica o site, renderizando os PDFs a partir da fonte editorial versionada. Nunca gera conteúdo nem fala.

## Para o Codex
1. Comece por `git pull --ff-only` e leia `editorial/audio-jobs.json` e `editorial/DICIONARIO-DE-VOZ.md`.
2. Para cada job pendente, confirme o SHA-256 do TXT. Leia exatamente o roteiro, sem títulos acrescentados, fontes, instruções de produção ou trilha musical. Use 1a.1 já aprovado como referência de voz; valide mudanças de voz em um piloto antes de prosseguir.
3. Escute a gravação; corrija distorções, siglas e pausas. O objetivo é 3–5 minutos, voz natural, sem recortes e sem clipping. Não marque como revisado áudio ainda não escutado.
4. Grave o MP3 e o JSON nos caminhos especificados. JSON: `{"script_sha256":"<hex>","audio_sha256":"<hex>","duration_seconds":210,"reviewed":true}`. O valor de duração deve ser medido, não inventado. Não comite chaves ou dados do serviço.
5. Execute `python scripts/build_editorial.py`; ele atualiza a fila e o índice do site. Execute `python scripts/build_editorial.py --check`. Comite somente MP3, recibos e arquivos derivados atualizados. Publique via main com push normal.
6. Áudios da edição 1 permanecem sob `acervo/audio/` como históricos, nunca substitua um roteiro revisado por narração antiga.

## Para o editor
Leia `editorial/GUIA.md`, `editorial/CONTINUIDADE.md`, `editorial/catalogo.csv`, `editorial/planejamento-base.md`, o capítulo anterior e o posterior (se existente) em `editorial/licoes.txt`. O planejamento histórico fornece o mapa e a biblioteca de fontes; suas amostras e instruções de produção antigas não prevalecem sobre este arquivo. Sempre confira fontes e o edital, não apenas a memória. Edite a fonte única de capítulos, atualize a continuidade, registre novas fontes e execute `python scripts/build_editorial.py --pdf`. Faça `--check` e verifique os PDFs visualmente. Não faça escrita adiantada de temas reservados ao próximo capítulo.
