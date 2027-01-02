'use strict';

const editorial = window.BACEN_EDITORIAL || {capitulos:{},simulados:[],pratica:[],totalPlanejado:0};
const oldChapters=window.BACEN.capitulos;
const oldById=new Map(oldChapters.map(ch=>[ch.id,ch]));
const capitulos=(editorial.ordem || [...new Set([...oldChapters.map(c=>c.id),...Object.keys(editorial.capitulos)])]).map(id=>oldById.get(id)||({id,titulo:editorial.capitulos[id].titulo||editorial.capitulos[id].title,subitens:editorial.capitulos[id].subitens,paginas:[],pdf:null,roteiro:null,audio:null}));
const simulados=[...editorial.simulados,...window.BACEN.simulados];
const app = document.querySelector('#app');
const player = document.querySelector('#player');
const audio = document.querySelector('#audio');
const seek = document.querySelector('#seek');
const play = document.querySelector('#play');
const speed = document.querySelector('#speed');
const autoAdvance = document.querySelector('#auto-advance');
const storageKey = 'bacen-burrao:v1';
let storageError = false;
let state = readState();
let selected = null;
let currentAudio = null;
let page = 0;
let zoom = false;
let clock = null;
let active = null;
let saveAudioAt = 0;
const groupNames = {'1':'Ameaças, vulnerabilidades e riscos','2':'Defesa e incidentes','3':'Aplicações e IA','4':'Nuvem e contêineres','5':'Redes e identidades','6':'Criptografia e chaves','7':'Controles e continuidade','8':'Governança e maturidade','G1':'Língua Portuguesa','G2':'Língua Inglesa','G3':'Raciocínio lógico-matemático','G4':'Legislação e ética'};
const lookup = new Map(capitulos.map(chapter => [chapter.id, chapter]));
const exams = new Map(simulados.map(exam => [exam.id, exam]));
const scoreRule = {id:'autoral-v1', correta:1, incorreta:0, em_branco:0, discursiva:'avaliação separada'};

function readState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
    return {chapter:saved.chapter, reading:saved.reading || {}, attempts:saved.attempts || {}, speed:saved.speed || 1, autoAdvance:saved.autoAdvance === true};
  } catch {
    storageError = true;
    return {reading:{}, attempts:{}, speed:1, autoAdvance:false};
  }
}
function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    storageError = true;
    document.querySelectorAll('[data-save-status]').forEach(el => { el.textContent = 'Salvamento local indisponível'; });
  }
}
const e = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const fmt = seconds => {
  const value = Math.max(0, Math.floor(seconds || 0));
  return Math.floor(value / 60) + ':' + String(value % 60).padStart(2, '0');
};
const norm = text => text.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
const groupOf = id => id.match(/^(G\d+|\d+)/)?.[0];
const btn = (label, action, value = '', primary = false, attrs = '') => '<button type="button" class="button' + (primary ? ' primary' : '') +
  '" data-action="' + e(action) + '" data-value="' + e(value) + '" ' + attrs + '>' + e(label) + '</button>';
const link = (label, href, extra = '') => '<a class="button" href="' + e(href) + '" ' + extra + '>' + e(label) + '</a>';
const saveText = () => storageError ? 'Salvamento local indisponível' : 'Salvo neste navegador';
const statusNote = () => '<small data-save-status>' + saveText() + '</small>';
const route = () => location.hash.slice(1).split('/');
const go = path => { const hash = '#' + path; if (location.hash === hash) render(); else location.hash = hash; };
const reading = chapter => (state.reading[chapter.id] ??= {page:0,time:0});

function updatePlayerVisibility(use) {
  player.hidden = !use;
  document.body.classList.toggle('has-player', Boolean(use));
  if (!use) audio.pause();
}
// Only a chapter's current edition is eligible for sequential playback.
const availableAudio = chapter => editorial.capitulos[chapter.id] ? editorial.capitulos[chapter.id].audio : chapter.audio;
function loadAudio(chapter, automatic = false) {
  updatePlayerVisibility(chapter.audio);
  if (!chapter.audio) return;
  if (currentAudio?.id === chapter.id) return;
  audio.pause();
  currentAudio = chapter;
  if (automatic) reading(chapter).time = 0;
  document.querySelector('#audio-error').hidden = true;
  document.querySelector('#now-playing').textContent = chapter.id + ' · ' + chapter.titulo;
  seek.max = String(chapter.duracao || 1);
  seek.value = String(reading(chapter).time);
  document.querySelector('#elapsed').textContent = fmt(reading(chapter).time);
  document.querySelector('#duration').textContent = fmt(chapter.duracao);
  audio.src = chapter.audio;
  audio.playbackRate = state.speed;
  if (automatic) startAudio(true);
}
function updateAudio() {
  if (!currentAudio) return;
  const duration = Number.isFinite(audio.duration) ? audio.duration : currentAudio.duracao;
  seek.max = String(duration || 1);
  seek.value = String(audio.currentTime);
  document.querySelector('#elapsed').textContent = fmt(audio.currentTime);
  document.querySelector('#duration').textContent = fmt(duration);
  if (audio.readyState >= 1) reading(currentAudio).time = audio.currentTime;
  if (Date.now() - saveAudioAt > 1800) {
    persist();
    saveAudioAt = Date.now();
  }
}
function playerButton() {
  play.textContent = audio.paused ? '▶' : 'Ⅱ';
  play.setAttribute('aria-label', audio.paused ? 'Reproduzir' : 'Pausar');
}
audio.addEventListener('loadedmetadata', () => {
  if (!currentAudio) return;
  const time = reading(currentAudio).time || 0;
  audio.currentTime = time < audio.duration - 1 ? time : 0;
  audio.playbackRate = state.speed;
  updateAudio();
});
audio.addEventListener('timeupdate', updateAudio);
audio.addEventListener('play', playerButton);
audio.addEventListener('pause', () => { playerButton(); persist(); });
function showAudioNotice(message) {
  const notice = document.querySelector('#audio-error');
  notice.textContent = message;
  notice.hidden = false;
}
function startAudio(automatic = false) {
  const requested = currentAudio;
  document.querySelector('#audio-error').hidden = true;
  audio.play().catch(error => {
    // A manual pause or chapter change may cancel an outstanding media request.
    if (error.name === 'AbortError' || currentAudio !== requested || player.hidden) return;
    showAudioNotice(automatic
      ? 'Toque em Reproduzir para continuar; o navegador não iniciou o próximo áudio automaticamente.'
      : 'A reprodução não iniciou. Tente novamente ou use Baixar áudio.');
  });
}
function updateAutoAdvance() {
  autoAdvance.setAttribute('aria-pressed', String(state.autoAdvance));
  autoAdvance.textContent = state.autoAdvance ? 'Auto: ligado' : 'Auto: desligado';
}
updateAutoAdvance();
autoAdvance.addEventListener('click', () => {
  state.autoAdvance = !state.autoAdvance;
  updateAutoAdvance();
  persist();
});
audio.addEventListener('ended', () => {
  playerButton();
  updateAudio();
  persist();
  if (!state.autoAdvance || player.hidden || !selected || currentAudio?.chapterId !== selected.id) return;
  const [section,id] = route();
  if (section === 'simulados' || section === 'tentativa' || (section === 'capitulo' && id !== selected.id)) return;
  const index = capitulos.indexOf(selected);
  const nextIndex = capitulos.findIndex((chapter,i) => i > index && Boolean(availableAudio(chapter)));
  if (nextIndex < 0) {
    showAudioNotice('Fim da sequência. Não há outros capítulos com áudio disponível.');
    return;
  }
  const next = capitulos[nextIndex];
  // Keep the same media element, preserve browser history, and start the next
  // recording from the beginning without requiring another click.
  history.pushState(null, '', '#capitulo/' + next.id);
  renderReader(next.id, true);
  window.scrollTo(0,0);
  if (nextIndex > index + 1) {
    showAudioNotice('Capítulos sem narração foram pulados. Reproduzindo ' + next.id + '.');
  }
});
audio.addEventListener('error', () => {
  const error = document.querySelector('#audio-error');
  error.textContent = 'Não foi possível abrir o áudio. Tente novamente ou use Baixar áudio.';
  error.hidden = false;
});
play.addEventListener('click', () => {
  if (audio.paused) startAudio(); else audio.pause();
});
seek.addEventListener('input', () => { if (audio.readyState >= 1) audio.currentTime = Number(seek.value); });
document.querySelector('#back15').addEventListener('click', () => { if (audio.readyState >= 1) audio.currentTime = Math.max(0, audio.currentTime - 15); });
document.querySelector('#forward15').addEventListener('click', () => { if (audio.readyState >= 1) audio.currentTime = Math.min(audio.duration, audio.currentTime + 15); });
speed.value = String(state.speed);
speed.addEventListener('change', () => {
  state.speed = Number(speed.value);
  audio.playbackRate = state.speed;
  persist();
});

function chapterList(query = '') {
  let group = '';
  const wanted = norm(query.trim());
  const rows = capitulos.filter(ch => norm(ch.id + ' ' + ch.titulo + ' ' + (editorial.capitulos[ch.id]?.title || '')).includes(wanted)).map(ch => {
    const prefix = groupOf(ch.id);
    const heading = prefix === group ? '' : '<p class="group">' + e(groupNames[prefix] || prefix) + '</p>';
    group = prefix;
    return heading + '<a class="chapter-link" href="#capitulo/' + e(ch.id) + '"' +
      (ch.id === selected.id ? ' aria-current="true"' : '') + '><strong>' + e(ch.id + '  ' + ch.titulo) +
      '</strong><small>' + (editorial.capitulos[ch.id] ? (editorial.capitulos[ch.id].audio ? 'Edição 2 · áudio disponível' : 'Edição 2 · áudio pendente') : ch.audio ? 'Edição 1 · PDF e áudio · ' + fmt(ch.duracao) : 'Edição 1 · PDF disponível') + '</small></a>';
  });
  return rows.join('') || '<p class="muted">Nenhum capítulo encontrado.</p>';
}

function chapterNavigation(index, label) {
  const neighbors = [
    {chapter:capitulos[index - 1], label:'Capítulo anterior', rel:'prev'},
    {chapter:capitulos[index + 1], label:'Próximo capítulo', rel:'next'},
  ];
  const controls = neighbors.map(({chapter,label,rel}) => {
    if (!chapter) return '<button type="button" class="button" disabled>' + e(label) + '</button>';
    const name = e(label + ' · ' + chapter.id + ' · ' + chapter.titulo);
    return link(label, '#capitulo/' + chapter.id, 'rel="' + rel + '" aria-label="' + name + '"');
  });
  return '<nav class="chapter-nav" aria-label="' + e(label) + '">' + controls.join('') + '</nav>';
}

function showPage() {
  document.querySelector('#page-slot').innerHTML =
    '<div class="pdf-tools"><span id="page-number">Página ' + (page + 1) + ' de ' + selected.paginas.length + '</span>' +
    btn(zoom ? 'Reduzir página' : 'Ampliar página', 'zoom', '', false, 'aria-pressed="' + zoom + '"') + '</div>' +
    '<div class="page-window"><img class="page-picture' + (zoom ? ' large' : '') + '" src="' + e(selected.paginas[page]) +
    '" alt="Prévia da página ' + (page + 1) + ' do capítulo ' + e(selected.id) + '. Use Abrir PDF para ler o texto."></div>' +
    '<div class="row pages">' + btn('Página anterior','page',-1,false,page === 0 ? 'disabled' : '') +
    btn('Próxima página','page',1,false,page + 1 >= selected.paginas.length ? 'disabled' : '') + '</div>';
  reading(selected).page = page;
  persist();
}

function revisedLesson(c,legacy) {
  return '<div class="lesson-body"><p class="lesson-kicker">'+e(c.angle)+'</p><h2>'+e(c.title)+'</h2>'+
    c.paragraphs.map(p=>'<p>'+e(p)+'</p>').join('')+
    '<h2>Fixe o que aprendeu</h2><div class="lesson-table-wrap"><table class="lesson-table"><thead><tr>'+
    c.visual[0].map(x=>'<th scope="col">'+e(x)+'</th>').join('')+'</tr></thead><tbody>'+
    c.visual.slice(1).map(row=>'<tr>'+row.map((x,i)=>i===0?'<th scope="row">'+e(x)+'</th>':'<td>'+e(x)+'</td>').join('')+'</tr>').join('')+
    '</tbody></table></div><section class="lesson-test"><h2>Teste-relâmpago</h2><p>'+e(c.question)+'</p><ol class="lesson-choices">'+
    c.choices.map(x=>'<li>'+e(x)+'</li>').join('')+'</ol><details><summary>Ver resposta comentada</summary><p><strong>'+e(c.answer)+'</strong> · '+e(c.explanation)+'</p></details></section>'+
    '<h2>Fontes de referência</h2><ul class="lesson-sources">'+c.sources.map(([name,url])=>'<li><a href="'+e(url)+'" target="_blank" rel="noopener noreferrer">'+e(name)+'</a></li>').join('')+'</ul>'+
    (legacy.pdf ? '<details class="legacy-material"><summary>Acervo histórico · edição anterior</summary><p>Estes materiais foram substituídos. O áudio antigo não corresponde ao texto revisado.</p><div class="reader-links">'+
      link('PDF anterior',legacy.pdf,'target="_blank" rel="noopener"')+(legacy.roteiro?link('Roteiro anterior',legacy.roteiro,'download'):'')+
      (legacy.audio?link('Áudio anterior',legacy.audio,'target="_blank" rel="noopener"'):'')+'</div></details>':'')+'</div>';
}

function renderReader(id, automatic = false) {
  selected = lookup.get(id) || lookup.get(state.chapter) || capitulos[0];
  if (!selected) { app.textContent = 'Nenhum capítulo disponível.'; return; }
  state.chapter = selected.id;
  page = Math.max(0, Math.min(reading(selected).page, selected.paginas.length - 1));
  zoom = false;
  const chapterIndex = capitulos.indexOf(selected);
  const r = editorial.capitulos[selected.id];
  const revisedCount=Object.keys(editorial.capitulos).length;
  const audioCount=Object.values(editorial.capitulos).filter(ch=>ch.audio).length;
  app.innerHTML = '<div class="reader"><aside id="library" class="panel library" aria-label="Biblioteca">' +
    '<h2>Capítulos</h2><p class="counts">'+revisedCount+' revisados de '+editorial.totalPlanejado+' planejados · '+audioCount+' novos áudios</p>' +
    '<label class="sr" for="search">Buscar capítulo</label><input id="search" type="search" placeholder="Buscar capítulo" autocomplete="off">' +
    '<div id="chapters" class="chapter-list">' + chapterList() + '</div></aside>' +
    '<article class="panel reader-panel"><button class="button mobile-button" type="button" data-action="library" aria-controls="library" aria-expanded="false">Capítulos</button>' +
    '<div class="reader-head"><h1 tabindex="-1">' + e(selected.id + ' · ' + selected.titulo) + '</h1>' +
    '<p class="muted">' + (r?'Edição 2 · Edital '+e(r.subitens)+(r.audio?'':' · Narração em preparação'):('Edição 1 · revisão pendente · '+(selected.subitens ? 'Edital '+e(selected.subitens):'Material de estudo'))) + '</p><div class="reader-links">' +
    link('Abrir PDF',r?r.pdf:selected.pdf,'target="_blank" rel="noopener"') + link('Roteiro TXT',r?r.roteiro:selected.roteiro,'download') +
    ((r?r.audio:selected.audio) ? link('Baixar áudio',r?r.audio:selected.audio,'download') : '') +
    '</div>' + chapterNavigation(chapterIndex, 'Navegar no início do capítulo') + '</div>' +
    (r ? revisedLesson(r,selected) : '<div class="pdf" id="page-slot" aria-label="Páginas do capítulo"></div>') +
    chapterNavigation(chapterIndex, 'Navegar no fim do capítulo') + '</article></div>';
  if(r) {
    if(r.audio) loadAudio({...selected,id:selected.id+'-v2',chapterId:selected.id,titulo:selected.titulo+' · edição 2',audio:r.audio,duracao:r.duracao},automatic);
    else updatePlayerVisibility(false);
    persist();
  } else { showPage(); loadAudio({...selected,chapterId:selected.id},automatic); }
}

function attemptsFor(id) {
  return Object.values(state.attempts).filter(a => a.simulado === id).sort((a,b) => b.inicio.localeCompare(a.inicio));
}
const attemptDate = a => new Date(a.inicio).toLocaleString('pt-BR', {dateStyle:'short',timeStyle:'short'});

function renderExams() {
  app.innerHTML = '<section class="exams"><h1>Simulados</h1><p class="lede">Pratique com questões autorais, escreva a discursiva e leve o resultado para revisão.</p>' +
    '<div class="exam-cards">' + simulados.map(exam => {
      const history = attemptsFor(exam.id);
      const draft = history.find(a => !a.fim && a.versao === exam.versao);
      const completed = history.filter(a => a.fim);
      return '<article class="card exam-card"><h2>' + e(exam.titulo + (exam.questoes[0].alternativas.length===2?' · histórico':'')) + '</h2><p class="muted">' + exam.questoes.length +
        (exam.questoes[0].alternativas.length===5?' questões de cinco alternativas':' questões de certo ou errado')+' · 1 discursiva</p><div class="row">' +
        (draft ? link('Continuar tentativa','#tentativa/' + draft.id) : btn('Começar simulado','start',exam.id,true)) +
        link('Caderno em texto',exam.arquivos.simulado,'download') + '</div>' +
        (completed.length ? '<div class="history"><h3>Tentativas concluídas</h3>' + completed.map(a =>
          '<a href="#tentativa/' + e(a.id) + '">' + e(attemptDate(a)) + ' · ' + (a.snapshot?.resumo.acertos ?? '—') +
          ' acertos</a>').join('') + '</div>' : '') + '</article>';
    }).join('') + '</div><section class="panel official-practice"><h2>Treino com provas reais · FGV</h2><p class="muted">Abra o caderno oficial primeiro. Consulte o gabarito apenas após resolver.</p>'+editorial.pratica.map(p=>'<article><h3>'+e(p.titulo)+'</h3>'+link('Caderno oficial',p.caderno,'target="_blank" rel="noopener"')+'<details><summary>Gabarito oficial</summary>'+link('Consultar gabarito',p.gabarito,'target="_blank" rel="noopener"')+'</details></article>').join('')+'</section></section>';
}

function startAttempt(exam) {
  const id = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2,9);
  state.attempts[id] = {
    id, simulado:exam.id, versao:exam.versao, inicio:new Date().toISOString(),
    fase:'questao', posicao:0, questoes:{}, texto:'', segundosDiscursiva:0, segundosRevisao:0,
  };
  persist();
  go('tentativa/' + id);
}
function answerFor(attempt, id) {
  return (attempt.questoes[id] ??= {resposta:'',confianca:'',justificativa:'',revisar:false,segundos:0});
}
function stopClock() {
  if (!clock) return;
  const delta = Math.max(0, (performance.now() - clock.started) / 1000);
  if (clock.item) clock.item.segundos += delta;
  else if (clock.phase === 'discursiva') clock.attempt.segundosDiscursiva += delta;
  else clock.attempt.segundosRevisao += delta;
  clock = null;
  persist();
}
function runClock() {
  if (active && !active.attempt.fim && !document.hidden && !clock) {
    const {attempt, exam} = active;
    clock = {attempt, phase:attempt.fase, started:performance.now(),
      item:attempt.fase === 'questao' ? answerFor(attempt,exam.questoes[attempt.posicao].id) : null};
  }
}
function timer() {
  const element = document.querySelector('#clock');
  if (!active || !element) return;
  const {attempt} = active;
  const previous = Object.values(attempt.questoes).reduce((sum,q) => sum + q.segundos,0) +
    attempt.segundosDiscursiva + attempt.segundosRevisao;
  element.textContent = fmt(previous + (clock ? (performance.now()-clock.started)/1000 : 0));
}
setInterval(timer,1000);
document.addEventListener('visibilitychange', () => { if (document.hidden) stopClock(); else runClock(); });
window.addEventListener('pagehide', () => { stopClock(); persist(); });

function questionJump(attempt, exam) {
  return '<nav class="jump" aria-label="Questões">' + exam.questoes.map((q,i) => {
    const answer = answerFor(attempt,q.id);
    const stateClass = answer.revisar ? 'flagged' : answer.resposta ? 'answered' : '';
    const status = (answer.resposta ? 'respondida' : 'em branco') + (answer.revisar ? ', marcada para revisão' : '');
    return '<button type="button" class="' + stateClass + '" data-action="question" data-value="' + i +
      '" aria-label="Questão ' + q.numero + ', ' + status + '"' + (attempt.fase === 'questao' && attempt.posicao === i ? ' aria-current="step"' : '') +
      '>' + q.numero + '</button>';
  }).join('') + '</nav>';
}

function questionView(attempt,exam) {
  const q = exam.questoes[attempt.posicao];
  const answer = answerFor(attempt,q.id);
  const last = attempt.posicao === exam.questoes.length-1;
  return '<div class="quiz-head"><h1>Questão ' + q.numero + ' de ' + exam.questoes.length + '</h1><span class="muted" id="clock">0:00</span></div>' +
    questionJump(attempt,exam) + '<div class="question"><p class="label">QUESTÃO AUTORAL</p><p>' + e(q.enunciado) + '</p></div>' +
    '<fieldset class="choices"><legend class="sr">Resposta</legend>' + q.alternativas.map(value =>
      '<label class="choice"><input type="radio" name="answer" value="' + e(value) + '"' +
      (value === answer.resposta ? ' checked' : '') + '> ' + e(value) + '</label>').join('') + '</fieldset>' +
    '<div class="fields"><strong>Qual é a sua confiança?</strong><div class="confidence" role="group" aria-label="Confiança">' +
    ['Baixa','Média','Alta'].map(value => '<label><input type="radio" name="confidence" value="' + e(value) + '"' +
      (value === answer.confianca ? ' checked' : '') + '> ' + e(value) + '</label>').join('') + '</div>' +
    '<label for="justification">Justificativa (opcional)</label><textarea id="justification" rows="2">' + e(answer.justificativa) + '</textarea>' +
    '<div class="row"><label><input type="checkbox" id="review"' + (answer.revisar ? ' checked' : '') + '> Marcar para revisão</label>' +
    (answer.resposta ? btn('Limpar resposta','clear') : '') + '</div></div><div class="actions">' +
    btn('Anterior','question',attempt.posicao-1,false,!attempt.posicao ? 'disabled' : '') +
    (last ? '' : btn('Revisar respostas','review')) +
    (last ? btn('Revisar respostas','review','',true) : btn('Próxima questão','question',attempt.posicao+1,true)) +
    '</div>';
}

function reviewView(attempt,exam) {
  const blank = exam.questoes.filter(q => !answerFor(attempt,q.id).resposta).length;
  const flagged = exam.questoes.filter(q => answerFor(attempt,q.id).revisar).length;
  return '<div class="quiz-head"><h1>Revisar respostas</h1><span id="clock" class="muted">0:00</span></div>' +
    '<p class="lede">' + (exam.questoes.length-blank) + ' respondidas · ' + blank + ' em branco · ' + flagged + ' para revisão</p>' +
    questionJump(attempt,exam) + '<p class="notice">Toque em uma questão para voltar a ela. O gabarito aparece após concluir a tentativa.</p>' +
    '<div class="actions">' + btn('Encerrar sem discursiva','finish') + btn('Escrever discursiva','essay','',true) + '</div>';
}

function essayView(attempt,exam) {
  return '<div class="quiz-head"><h1>Discursiva</h1><span id="clock" class="muted">0:00</span></div>' +
    '<div class="question"><p class="label">CASO AUTORAL · ATÉ ' + exam.discursiva.limite_linhas + ' LINHAS NA PROVA</p>' +
    exam.discursiva.enunciado.split('\n\n').map(p => '<p>' + e(p) + '</p>').join('') + '</div>' +
    '<div class="fields"><div class="subhead"><label for="essay"><strong>Sua resposta</strong></label>' + statusNote() + '</div>' +
    '<textarea id="essay" rows="10" spellcheck="true">' + e(attempt.texto) + '</textarea><small id="words">' + words(attempt.texto) +
    ' palavras</small></div><p class="muted">Depois de concluir, compare sua resposta com o espelho.</p>' +
    '<div class="actions">' + btn('Voltar à revisão','review') + btn('Concluir tentativa','finish','',true) + '</div>';
}

const words = text => text.trim() ? text.trim().split(/\s+/).length : 0;
function resultSnapshot(attempt,exam) {
  const questoes = exam.questoes.map(q => {
    const answer = answerFor(attempt,q.id);
    const resultado = !answer.resposta ? 'em branco' : answer.resposta === q.gabarito ? 'correta' : 'incorreta';
    return {...q,resposta:answer.resposta || null,confianca:answer.confianca || null,
      justificativa:answer.justificativa,revisar:answer.revisar,segundos:Math.round(answer.segundos),
      resultado,pontos:resultado === 'correta' ? q.maximo : 0};
  });
  const resumo = {
    total:questoes.length, acertos:questoes.filter(q => q.resultado === 'correta').length,
    erros:questoes.filter(q => q.resultado === 'incorreta').length,
    em_branco:questoes.filter(q => q.resultado === 'em branco').length,
    acertos_baixa_confianca:questoes.filter(q => q.resultado === 'correta' && q.confianca === 'Baixa').length,
  };
  return {titulo:exam.titulo,regra:scoreRule,resumo,questoes,discursiva:exam.discursiva,arquivos:exam.arquivos};
}

function finishAttempt(attempt,exam) {
  if (attempt.fim) return;
  stopClock();
  attempt.snapshot = resultSnapshot(attempt,exam);
  attempt.fim = new Date().toISOString();
  attempt.fase = 'resultado';
  persist();
  render();
}

function resultView(attempt) {
  const data = attempt.snapshot;
  const summary = data.resumo;
  const topics = new Map();
  for (const q of data.questoes) {
    for (const id of q.subitens) {
      if (!topics.has(id)) topics.set(id,{id,capitulos:new Set(),acertos:0,total:0,reforcar:false});
      const topic = topics.get(id);
      topic.acertos += q.resultado === 'correta' ? 1 : 0;
      topic.total++;
      if (q.resultado !== 'correta' || q.confianca === 'Baixa') {
        topic.reforcar = true;
        topic.capitulos.add(q.capitulo);
      }
    }
  }
  const needsStudy = [...topics.values()].filter(t => t.reforcar).sort((a,b) => a.acertos/a.total - b.acertos/b.total);
  return '<h1>Resultado da tentativa</h1><p class="lede">' + e(data.titulo) + ' · ' + e(attemptDate(attempt)) + '</p>' +
    '<div class="callout"><p class="score">' + summary.acertos + ' de ' + summary.total + '</p><p>' + summary.acertos +
    ' acertos · ' + summary.erros + ' erros · ' + summary.em_branco + ' em branco</p><small>Acertos com baixa confiança: ' +
    summary.acertos_baixa_confianca + ' · 1 ponto por acerto</small></div>' +
    '<h2>Conteúdos para reforçar</h2>' + (needsStudy.length ? '<div class="topics">' + needsStudy.map(topic =>
      '<div class="topic"><div><strong>Subitem ' + e(topic.id) + '</strong><br>' +
      [...topic.capitulos].map(id => '<a href="#capitulo/' + e(id) + '">' + e(id + ' · ' + (lookup.get(id)?.titulo || 'Capítulo')) +
        '</a>').join('<br>') + '</div><small>' + topic.acertos + ' de ' + topic.total + '</small></div>').join('') + '</div>'
      : '<p class="lede">Nenhum erro, resposta em branco ou acerto com baixa confiança nesta tentativa.</p>') +
    '<h2>Gabarito comentado</h2><div class="review-list">' + data.questoes.map(q =>
      '<details class="review"><summary><span class="' + (q.resultado === 'correta' ? 'good' : 'bad') + '">Questão ' + q.numero + ' · ' +
      e(q.resultado) + '</span>' + (q.revisar ? ' · Para revisão' : '') + '</summary><p>' + e(q.enunciado) + '</p><p>Sua resposta: <strong>' +
      e(q.resposta || 'Em branco') + '</strong> · Gabarito: <strong>' + e(q.gabarito) + '</strong></p><p>' + e(q.comentario) +
      '</p><a href="#capitulo/' + e(q.capitulo) + '">Abrir capítulo ' + e(q.capitulo) + '</a></details>').join('') + '</div>' +
    '<details class="review"><summary>Discursiva · ' + (attempt.texto.trim() ? ' aguardando avaliação' : ' sem resposta') + '</summary>' +
    data.discursiva.enunciado.split('\n\n').map(p => '<p>' + e(p) + '</p>').join('') +
    (attempt.texto.trim() ? '<h3>Sua resposta</h3><div class="review-draft">' + e(attempt.texto) + '</div>' : '') +
    '<h3>Espelho de correção</h3><ul>' + data.discursiva.criterios.map(c => '<li>' + e(c) + '</li>').join('') + '</ul></details>' +
    '<div class="actions">' + btn('Exportar CSV','csv','',true) + btn('Exportar JSON','json') +
    link('Gabarito em texto',data.arquivos.gabarito,'download') + '</div>' +
    '<p class="lede">' + statusNote() + ' · Você escolhe os arquivos que deseja compartilhar.</p>';
}

function renderAttempt(id) {
  const attempt = state.attempts[id];
  const exam = attempt && exams.get(attempt.simulado);
  if (!attempt || (!attempt.snapshot && (!exam || attempt.versao !== exam.versao))) {
    app.innerHTML = '<div class="card quiz"><h1>Tentativa indisponível</h1><p class="lede">Abra uma tentativa salva neste navegador ou inicie um simulado.</p>' +
      link('Voltar aos simulados','#simulados') + '</div>';
    return;
  }
  active = {attempt,exam};
  let content;
  if (attempt.fim) content = resultView(attempt);
  else if (attempt.fase === 'discursiva') content = essayView(attempt,exam);
  else if (attempt.fase === 'revisao') content = reviewView(attempt,exam);
  else content = questionView(attempt,exam);
  app.innerHTML = '<section class="card quiz"><a href="#simulados">‹ Simulados</a>' + content + '</section>';
  runClock();
  timer();
}

function render() {
  stopClock();
  active = null;
  const [section,id] = route();
  const studying = section === 'simulados' || section === 'tentativa';
  document.querySelector('#nav-reader').toggleAttribute('aria-current',!studying);
  document.querySelector('#nav-exams').toggleAttribute('aria-current',studying);
  document.querySelector(studying ? '#nav-exams' : '#nav-reader').setAttribute('aria-current','page');
  if (studying) {
    updatePlayerVisibility(false);
    if (section === 'tentativa') renderAttempt(id);
    else renderExams();
  } else renderReader(section === 'capitulo' ? id : undefined);
}

function exportCsv(attempt) {
  const header = ['tentativa_id','simulado_id','versao','inicio','fim','regra','questao_id','capitulo','subitens','resposta','gabarito','resultado','pontos','maximo','confianca','segundos','marcada_revisao','justificativa'];
  const lines = attempt.snapshot.questoes.map(q => [
    attempt.id,attempt.simulado,attempt.versao,attempt.inicio,attempt.fim,attempt.snapshot.regra.id,
    q.id,q.capitulo,q.subitens.join(', '),q.resposta,q.gabarito,q.resultado,q.pontos,q.maximo,
    q.confianca,q.segundos,q.revisar ? 'sim' : 'não',q.justificativa,
  ]);
  const format = value => {
    const text = String(value ?? '').replace(/\r\n?/g,'\n');
    const safe = /^[\s]*[=+@-]|^[\t\r\n]/.test(text) && typeof value !== 'number' ? "'" + text : text;
    return '"' + safe.replaceAll('"','""') + '"';
  };
  const csv = [header,...lines].map(row => row.map(format).join(';')).join('\r\n');
  download(attempt.simulado + '-' + attempt.id + '.csv','\ufeff'+csv,'text/csv;charset=utf-8');
}

function exportJson(attempt,includeEssay) {
  const data = attempt.snapshot;
  download(attempt.simulado + '-' + attempt.id + '.json', JSON.stringify({
    esquema:1,tentativa_id:attempt.id,simulado_id:attempt.simulado,versao:attempt.versao,
    inicio:attempt.inicio,fim:attempt.fim,titulo:data.titulo,regra:data.regra,resumo:data.resumo,
    questoes:data.questoes,segundos_revisao:Math.round(attempt.segundosRevisao),
    discursiva:{...data.discursiva,respondida:Boolean(attempt.texto.trim()),segundos:Math.round(attempt.segundosDiscursiva),
      avaliacao:attempt.texto.trim() ? 'pendente' : 'em branco',
      ...(includeEssay ? {resposta:attempt.texto} : {}),
    },
  },null,2)+'\n','application/json;charset=utf-8');
}

function download(filename,data,type) {
  const url = URL.createObjectURL(new Blob([data],{type}));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url),1000);
}

function confirmAction(title,description,label,callback,checkbox = false) {
  const dialog = document.createElement('dialog');
  dialog.innerHTML = '<form method="dialog"><h2>' + e(title) + '</h2><p>' + e(description) + '</p>' +
    (checkbox ? '<label><input type="checkbox" name="include"> Incluir minha resposta discursiva</label>' : '') +
    '<div class="actions"><button class="button" type="submit" value="cancel">Cancelar</button> ' +
    '<button class="button primary" type="submit" value="confirm">' + e(label) + '</button></div></form>';
  document.body.append(dialog);
  dialog.addEventListener('close', () => {
    const confirmed = dialog.returnValue === 'confirm';
    const checked = dialog.querySelector('input')?.checked;
    dialog.remove();
    if (confirmed) callback(Boolean(checked));
  }, {once:true});
  dialog.showModal();
}

app.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const {action,value} = button.dataset;
  if (action === 'library') {
    const opened = button.closest('.reader').classList.toggle('show-library');
    button.setAttribute('aria-expanded',String(opened));
    if (opened) document.querySelector('#search').focus();
  } else if (action === 'page') {
    page = Math.min(selected.paginas.length-1, Math.max(0,page+Number(value)));
    showPage();
    document.querySelector('#page-number').scrollIntoView({block:'nearest'});
    const next = app.querySelector('[data-action="page"][data-value="' + value + '"]:not(:disabled)');
    next?.focus({preventScroll:true});
  } else if (action === 'zoom') {
    zoom = !zoom;
    showPage();
    app.querySelector('[data-action="zoom"]').focus({preventScroll:true});
  } else if (action === 'start') {
    startAttempt(exams.get(value));
  } else if (active) {
    const {attempt,exam} = active;
    if (action === 'csv') exportCsv(attempt);
    if (action === 'json') confirmAction('Exportar tentativa','O JSON leva respostas objetivas, pontuação e critérios. Você pode incluir o texto da discursiva.','Baixar JSON', include => exportJson(attempt,include),Boolean(attempt.texto.trim()));
    if (attempt.fim) return;
    if (action === 'finish') {
      confirmAction('Concluir simulado','O gabarito ficará disponível e esta tentativa ficará registrada no histórico.','Concluir',() => { finishAttempt(attempt,exam); window.scrollTo(0,0); });
    } else {
      stopClock();
      if (action === 'question') {
        attempt.posicao = Number(value);
        attempt.fase = 'questao';
      } else if (action === 'essay') attempt.fase = 'discursiva';
      else if (action === 'review') attempt.fase = 'revisao';
      else if (action === 'clear') answerFor(attempt,exam.questoes[attempt.posicao].id).resposta = '';
      persist();
      render();
      window.scrollTo(0,0);
    }
  }
});

function updateResponse(event) {
  const field = event.target;
  if (field.id === 'search') {
    document.querySelector('#chapters').innerHTML = chapterList(field.value);
    return;
  }
  if (!active || active.attempt.fim) return;
  const {attempt,exam} = active;
  if (field.id === 'essay') {
    attempt.texto = field.value;
    document.querySelector('#words').textContent = words(field.value) + ' palavras';
  } else if (attempt.fase === 'questao') {
    const answer = answerFor(attempt,exam.questoes[attempt.posicao].id);
    if (field.name === 'answer') answer.resposta = field.value;
    if (field.name === 'confidence') answer.confianca = field.value;
    if (field.id === 'justification') answer.justificativa = field.value;
    if (field.id === 'review') answer.revisar = field.checked;
    if (field.name === 'answer' || field.id === 'review') {
      document.querySelector('.jump').outerHTML = questionJump(attempt,exam);
      const clear = app.querySelector('[data-action="clear"]');
      if (field.name === 'answer' && !clear) {
        document.querySelector('#review').parentElement.insertAdjacentHTML('afterend',btn('Limpar resposta','clear'));
      }
    }
  }
  persist();
}
app.addEventListener('input',updateResponse);
window.addEventListener('hashchange', () => {
  const fromChapterNavigation = document.activeElement?.closest('.chapter-nav');
  render();
  if (fromChapterNavigation) app.querySelector('.reader-head h1')?.focus({preventScroll:true});
  window.scrollTo(0,0);
});
render();

