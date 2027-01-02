'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');
const source = fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8');

function setup(saved = {}) {
  class Element {
    constructor() {
      this.listeners = {}; this.attributes = {}; this.hidden = false; this.value = '';
      this.classList = {toggle() {}};
    }
    addEventListener(type,fn) { (this.listeners[type] ||= []).push(fn); }
    emit(type) { for (const fn of this.listeners[type] || []) fn({target:this}); }
    click() { this.emit('click'); }
    setAttribute(key,value) { this.attributes[key] = String(value); }
    toggleAttribute(key,on) { if (on) this.attributes[key] = ''; else delete this.attributes[key]; }
    querySelector() { return null; }
    closest() { return null; }
  }
  class Media extends Element {
    constructor() {
      super(); this.paused = true; this.duration = 120; this.currentTime = 0; this.readyState = 1;
      this.playCalls = 0; this.block = false;
    }
    set src(value) { this._src = value; this.currentTime = 0; this.paused = true; }
    get src() { return this._src; }
    play() {
      this.playCalls++;
      if (this.block) return Promise.reject(new Error('Not allowed'));
      this.paused = false; this.emit('play'); return Promise.resolve();
    }
    pause() { if (!this.paused) { this.paused = true; this.emit('pause'); } }
    finish() { this.currentTime = this.duration; this.paused = true; this.emit('ended'); }
  }
  const media = new Media();
  const elements = new Map([['#audio',media]]);
  const get = key => { if (!elements.has(key)) elements.set(key,new Element()); return elements.get(key); };
  const window = new Element();
  window.scrollTo = () => {};
  const ids = ['1a.1','1a.2','1a.3','1a.4'];
  const chapters = Object.fromEntries(ids.map((id,i) => [id,{
    id, title:'Teste '+id, titulo:'Capítulo '+id, subitens:'1.1', angle:'Caso', paragraphs:['Texto'],
    visual:[['a','b'],['c','d']], question:'Pergunta', choices:['A)','B)','C)','D)','E)'],
    sources:[], answer:'A', explanation:'Explicação', pdf:id+'.pdf', roteiro:id+'.txt',
    audio:i===1?null:id+'-v2.mp3', duracao:120
  }]));
  // Chapter 1a.2 has obsolete audio, which must never be auto-played.
  window.BACEN = {capitulos:[{id:'1a.2',titulo:'Antigo',paginas:[],audio:'obsolete.mp3',pdf:'obsolete.pdf'}],simulados:[]};
  window.BACEN_EDITORIAL = {capitulos:chapters,ordem:ids,simulados:[],pratica:[],totalPlanejado:ids.length};
  const location = {hash:'#capitulo/1a.1'};
  let stored = JSON.stringify(saved);
  const history = {pushState(_state,_title,hash) { location.hash=hash; }};
  const document = {querySelector:get,querySelectorAll:()=>[],body:new Element(),activeElement:null,addEventListener() {}};
  const localStorage = {getItem:()=>stored,setItem:(_key,value)=>{stored=value;}};
  vm.runInNewContext(source,{window,document,localStorage,history,location,URL,Blob,Date,setTimeout,clearTimeout,setInterval:()=>0,clearInterval,console});
  return {media,get,location,store:()=>JSON.parse(stored),navigate(hash){location.hash=hash;window.emit('hashchange');}};
}

test('default off: finishing does not change chapter or start another track',() => {
  const s = setup();
  assert.equal(s.get('#auto-advance').attributes['aria-pressed'],'false');
  s.get('#play').click(); s.media.finish();
  assert.equal(s.location.hash,'#capitulo/1a.1'); assert.equal(s.media.playCalls,1);
});

test('enabled: skip pending chapter, never use obsolete audio, restart next track, keep speed',() => {
  const s = setup({speed:1.5,reading:{'1a.3-v2':{page:0,time:65}}});
  s.get('#auto-advance').click(); assert.equal(s.store().autoAdvance,true);
  s.get('#play').click(); s.media.finish();
  assert.equal(s.location.hash,'#capitulo/1a.3');
  assert.equal(s.media.src,'1a.3-v2.mp3');
  assert.equal(s.media.currentTime,0);
  assert.equal(s.store().reading['1a.3-v2'].time,0);
  assert.equal(s.media.playbackRate,1.5);
  assert.equal(s.media.paused,false);
  s.media.finish();
  assert.equal(s.location.hash,'#capitulo/1a.4');
  s.media.finish();
  assert.equal(s.location.hash,'#capitulo/1a.4');
  assert.equal(s.media.paused,true);
  assert.match(s.get('#audio-error').textContent,/Fim da sequência/);
});

test('turn off during playback and preserve user preference across reload',() => {
  const s = setup({autoAdvance:true});
  assert.equal(s.get('#auto-advance').attributes['aria-pressed'],'true');
  assert.equal(s.media.playCalls,0);
  s.get('#play').click(); s.get('#auto-advance').click(); s.media.finish();
  assert.equal(s.location.hash,'#capitulo/1a.1'); assert.equal(s.store().autoAdvance,false);
  assert.equal(setup(s.store()).get('#auto-advance').attributes['aria-pressed'],'false');
});

test('manual navigation does not auto-play even if preference is enabled',() => {
  const s = setup({autoAdvance:true});
  s.get('#play').click(); s.navigate('#capitulo/1a.3');
  assert.equal(s.media.playCalls,1);
  assert.equal(s.media.paused,true);
  assert.equal(s.media.src,'1a.3-v2.mp3');
});

test('if browser blocks automatic playback, next chapter remains available for manual play',async () => {
  const s = setup({autoAdvance:true});
  s.get('#play').click(); s.media.block=true; s.media.finish();
  await Promise.resolve();
  assert.equal(s.location.hash,'#capitulo/1a.3');
  assert.equal(s.media.paused,true);
  assert.match(s.get('#audio-error').textContent,/Toque em Reproduzir/);
});
