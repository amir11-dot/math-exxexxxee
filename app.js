(() => {
'use strict';

const Q = window.EXAM_QUESTIONS || [];

const $ = s => document.querySelector(s);
const root = $('#screen');
const BASE_EXAMS = [
  {id:'ELE2026',name:'ELE 2026 Final Exam (1).pdf',tag:'2026 / MODEL 2 / BOTH PARTS',symbol:'⚡',desc:'Complete scanned Model 2 final, rebuilt as 45 digital questions.',theme:'lime'},
  {id:'ECE2026',name:'Final ECE 2026, Math3.pdf',tag:'2026 / ECE / BOTH PARTS',symbol:'◈',desc:'Electronics and Communications exam, including the Gaussian-integral item previously absent.',theme:'purple'},
  {id:'MPE2026',name:'Final MPE2026, Math3.pdf',tag:'2026 / MPE / BOTH PARTS',symbol:'26',desc:'Mechanical Power exam, including the missing Laplace ODE question 36.',theme:'lime'},
  {id:'M12026',name:'M1-2026-electrical-Math3.pdf',tag:'2026 / ELECTRICAL / MODEL 1',symbol:'M1',desc:'Differential Equations section from Model 1, kept as a separate exam and attempt.',theme:'purple'},
  {id:'M22026',name:'M2-2026-electrical-Math3.pdf',tag:'2026 / ELECTRICAL / MODEL 2',symbol:'M2',desc:'Differential Equations section from Model 2; original option order differs from Model 1.',theme:'lime'},
  {id:'FINAELE',name:'fina ELE (1).pdf',tag:'2026 / ELECTRICAL / SEVERAL',symbol:'∭',desc:'Separate Several Variables section, retained under its original PDF filename.',theme:'purple'},
  {id:'ELE2023',name:'Math 3 2023 كهربا.pdf',tag:'2023 / ELECTRICAL / BOTH PARTS',symbol:'23',desc:'January 2023 exam, containing 18 Differential and 20 Several questions.',theme:'lime'},
  {id:'ELE2024',name:'Math 3 كهربا 2024.pdf',tag:'2024 / ELECTRICAL / BOTH PARTS',symbol:'24',desc:'January 2024 Electrical exam with both sections digitized.',theme:'purple'},
  {id:'HAMED2024',name:'final several solved by Hamed Elnwasani.pdf',tag:'2024 / CSED / WRITTEN RESPONSE',symbol:'24',desc:'Eight original written-response tasks converted to four-choice digital practice; the original was not a multiple-choice paper.',theme:'lime'},
  {id:'SEHAMCOM2025',name:'Communications · 2025 Final -Prof. Seham',tag:'2025 / COMMUNICATIONS / PROF. SEHAM',symbol:'25',desc:'13 digital questions from Questions 3 and 4. Written-response problems adapted to multiple-choice, including digitally redrawn polar and helix diagrams.',theme:'purple'},
  {id:'SEHAMELE2026',name:'Electrical Engineering · Model 1 (2026) -Prof. Seham',tag:'2026 / ELECTRICAL / PROF. SEHAM',symbol:'26',desc:'20 digital questions from the Several Variables section of the 2026 Model 1 exam.',theme:'lime'},
  {id:'SEHAMEXAMPLES',name:'Examples-several-Prof. Seham',tag:'SEVERAL / LECTURE EXAMPLES / PROF. SEHAM',symbol:'∭',desc:'46 numbered lecture examples expanded into 64 digital MCQs, with all subparts and independently checked solutions.',theme:'purple'}
];
const PARTS = [
  {id:'D',number:'01',label:'Differential Equations',short:'Differential',part:'Differential Equations & Laplace',summary:'ODEs, solution methods, Laplace transforms and applications.',icon:'∂',theme:'lime'},
  {id:'S',number:'02',label:'Several Variables',short:'Several',part:'Several Variables',summary:'Multivariable calculus, integrals and vector calculus.',icon:'∭',theme:'purple'},
  {id:'F',number:'03',label:'All Exams',short:'All',part:null,summary:'All archived exams and Prof. Seham examples.',icon:'Σ',theme:'blue'}
];
// All twelve exam sources have separate attempts. A model may contain the
// same mathematics as another model while still retaining its own exam entry.
const EXAMS = BASE_EXAMS.flatMap(paper => PARTS.filter(part =>
  part.id==='F' || Q.some(q => q.exam===paper.id && q.part===part.part)
).map(part => ({...paper,
  id:part.id==='F' ? paper.id : paper.id+'-'+part.id,
  paperId:paper.id,partId:part.id,part:part.part,
  name:paper.name+' · '+(part.id==='F'?'All Questions':part.short),desc:paper.desc
})));
const DEFAULT_DURATION = 3 * 60 * 60 * 1000;
const ATTEMPT_KEY = 'normalone_exam_v2_'; // Preserve earlier attempts.
const TIMER_KEY = 'normalone_timer_pref_';
const PAGE_KEY = 'normalone_question_page_size';
const THEME_KEY = 'normalone_color_theme';
let currentExam = null;
let attempt = null;
let atIndex = 0;
let timerInterval = null;
let view = 'home';
let reviewFilter = 'all';
let timerContext = null;
let selectedPart = 'F';

// Each in-site screen and question page gets a browser history entry.
// Saved answers and the original exam data remain in localStorage.
const NAV_MARKER = 'normal-one-math3-navigation-v1';
function navSnapshot() {
  return {site:NAV_MARKER, view, selectedPart, exam:currentExam,
    atIndex, reviewFilter};
}
function updateBackButton() {
  const button=$('#siteBack');
  if(button) button.hidden=!(history.state?.site===NAV_MARKER && history.state.depth>0);
}
function saveRoute(replace=false) {
  const old=history.state;
  const depth=old?.site===NAV_MARKER ? old.depth || 0 : 0;
  const state={...navSnapshot(),depth:replace?depth:depth+1};
  // Same URL keeps GitHub Pages, offline use and previously shared URLs working.
  if(replace) history.replaceState(state,''); else history.pushState(state,'');
  updateBackButton();
}
function goHome() { home(); saveRoute(); }
function goBack() {
  if(history.state?.site===NAV_MARKER && history.state.depth>0) history.back();
  else if(view!=='home') { home(); saveRoute(true); }
}
function restoreRoute(state) {
  $('#confirmOverlay').classList.add('hide');
  closeTimerSettings();
  clearInterval(timerInterval);
  selectedPart=PARTS.some(p=>p.id===state.selectedPart)?state.selectedPart:'F';
  reviewFilter=['all','correct','wrong','empty'].includes(state.reviewFilter)?state.reviewFilter:'all';
  const e=EXAMS.find(ex=>ex.id===state.exam);
  if(!e || (state.view!=='exam' && state.view!=='results')) {
    home(); updateBackButton(); return;
  }
  const saved=read(e.id);
  if(!saved) { home(); updateBackButton(); return; }
  if(saved.submitted && state.view==='exam') {
    // A submitted attempt cannot be reopened for editing.
    home(); updateBackButton(); return;
  }
  currentExam=e.id;
  attempt=saved;
  atIndex=Number.isInteger(state.atIndex)?Math.max(0,Math.min(state.atIndex,saved.order.length-1)):0;
  if(!attempt.pageSize) attempt.pageSize=initialPageSize(attempt.order.length);
  if(saved.submitted) renderResult();
  else enterExam(false);
  updateBackButton();
}

function esc(s) { return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'); }
function setMath(el, str) { el.textContent = str; }
function math() { if (window.MathJax?.typesetPromise) MathJax.typesetPromise([root]).catch(console.warn); }
function read(id) { try { return JSON.parse(localStorage.getItem(ATTEMPT_KEY + id) || 'null'); } catch { return null; } }
function store() { if (attempt) { try { localStorage.setItem(ATTEMPT_KEY + attempt.exam, JSON.stringify(attempt)); } catch (e) { console.warn(e); } } }
function shuffle(seed,n) { let x=seed>>>0; function rand(){x^=x<<13;x^=x>>>17;x^=x<<5;return(x>>>0)/4294967296;} const a=Array.from({length:n},(_,i)=>i); for(let i=n-1;i>0;i--){let j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; }
function hash(s) { let h=2166136261; for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);} return h>>>0; }
function examQ(exam) { const e=EXAMS.find(x=>x.id===exam); return e?.part ? Q.filter(q=>q.exam===e.paperId && q.part===e.part) : Q.filter(q=>q.exam===exam); }
function fmtTime(ms) { const secs=Math.max(0,Math.ceil(ms/1000)); return [Math.floor(secs/3600),Math.floor(secs%3600/60),secs%60].map(n=>String(n).padStart(2,'0')).join(':'); }
function getMarked(q) { return attempt.answers[q.id] ?? null; }
function attach(selector,handler) { document.querySelectorAll(selector).forEach(el=>el.addEventListener('click',handler)); }
function isExpired(saved) { return saved && !saved.submitted && saved.deadline != null && saved.deadline <= Date.now(); }
function isActive(saved) { return saved && !saved.submitted && (saved.deadline == null || saved.deadline > Date.now()); }
function durationLabel(ms) { return ms == null ? 'No time limit' : fmtTime(ms); }
function initialPageSize(total) { let size=Number(localStorage.getItem(PAGE_KEY) || 1); return Number.isFinite(size) ? Math.max(1, Math.min(Math.floor(size),total)) : 1; }
function applyTheme(mode) {
  const theme=mode==='dark'?'dark':'light';
  document.documentElement.dataset.theme=theme;
  const button=$('#themeToggle');
  if(button){
    button.setAttribute('aria-label',`Switch to ${theme==='light'?'dark':'light'} mode`);
    button.setAttribute('aria-pressed',String(theme==='dark'));
    const icon=button.querySelector('.theme-icon');
    const label=button.querySelector('.theme-label');
    if(icon) icon.textContent=theme==='light'?'☾':'☀';
    if(label) label.textContent=theme==='light'?'Dark mode':'Light mode';
  }
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta) meta.content=theme==='light'?'#ffffff':'#090f1e';
}
function toggleTheme(){
  const next=document.documentElement.dataset.theme==='dark'?'light':'dark';
  try{localStorage.setItem(THEME_KEY,next);}catch{}
  applyTheme(next);
}

function home() {
  view='home'; clearInterval(timerInterval); currentExam=null; attempt=null;
  const part=PARTS.find(p=>p.id===selectedPart)||PARTS[0];
  const papers=EXAMS.filter(ex=>ex.partId===part.id);
  const byPart=Object.fromEntries(PARTS.map(p=>[p.id,p.id==='F'?Q.length:Q.filter(q=>q.part===p.part).length]));
  root.innerHTML=`
  <div class="eyebrow">NORMAL ONE / MATHEMATICS III</div>
  <section class="hero"><div><h1>Practice each part. <em>Master every paper.</em></h1><p>Select Differential, Several Variables, or All Exams. Each exam source has its own exam entry, saved answers, adjustable timer and score.</p></div><div class="hero-mark">∂ ∭</div></section>
  <div class="section-title"><h2>Choose your exam section</h2><span>Two focused parts + every digital exam</span></div>
  <div class="part-switch" role="group" aria-label="Choose Math 3 exam section">${PARTS.map(p=>`<button type="button" class="part-card ${p.theme} ${p.id===selectedPart?'chosen':''}" data-part="${p.id}" aria-pressed="${p.id===selectedPart}"><span class="part-num">${p.id==='F'?'ALL EXAM SOURCES':'PART '+p.number}</span><span class="part-main"><b class="part-icon">${p.icon}</b><strong>${esc(p.label)}</strong></span><span class="part-details">${esc(p.summary)}</span><span class="part-footer"><span>${byPart[p.id]} questions in ${EXAMS.filter(ex=>ex.partId===p.id).length} exam files</span><span>${p.id===selectedPart?'✓ Selected':'Select →'}</span></span></button>`).join('')}</div>
  <div class="section-title"><div><div class="eyebrow part-selected-label">${part.id==='F'?'COMPLETE EXAM LIBRARY':'PART '+part.number}</div><h2>${esc(part.label)} · ${part.id==='F'?'Digital exam library':'Exam papers'}</h2></div><span>${byPart[part.id]} questions total · ${papers.length} papers</span></div>
  <div class="exam-grid">${papers.map(ex=>{const n=examQ(ex.id).length,saved=read(ex.id);return `<article class="exam-card ${ex.theme==='purple'?'purple':''}"><div class="exam-upper"><div class="exam-symbol">${ex.symbol}</div><div class="pill ${ex.theme==='purple'?'purple':''}">${esc(ex.tag)}</div></div><h3>${esc(ex.name.replace(' · '+(part.id==='F'?'All Questions':part.short),''))}</h3><p class="exam-desc">${esc(ex.desc)}</p><div class="card-bottom"><div class="metrics"><span><b>${n}</b> ${part.id==='F'?'digital questions':esc(part.short)+' questions'}</span><span><b>Custom</b> timer</span></div><button class="btn primary" data-start="${ex.id}">${saved?.submitted?'View results →':isActive(saved)?'Resume →':'Set up exam →'}</button></div></article>`}).join('')}</div>
  <div class="info-grid"><div class="info-card"><h3>Flexible exam practice</h3><p>Choose either subject on its own, or take all available questions from any exam source. Set a custom timer or no time limit, select questions per page, copy questions, and review your score after submitting.</p></div><div class="info-card"><h3>Every exam as a separate attempt</h3><p>${Q.length} digital question entries from ${BASE_EXAMS.length} exam sources: ${byPart.D} Differential and ${byPart.S} Several entries, including repeated mathematical problems that appear in different models. Answer explanations are shown after submission.</p></div></div>`;
  attach('[data-part]',e=>{if(selectedPart!==e.currentTarget.dataset.part){selectedPart=e.currentTarget.dataset.part;home();saveRoute();}});
  attach('[data-start]',e=>{const id=e.currentTarget.dataset.start,saved=read(id);if(saved?.submitted){attempt=saved;currentExam=id;selectedPart=EXAMS.find(ex=>ex.id===id)?.partId||selectedPart;renderResult();saveRoute();}else if(isActive(saved))resume(id,saved);else openTimerSettings(id,'new');});
}

// New attempts start with a configurable timer, and existing attempts retain their deadline.
function createAttempt(exam,durationMs) {
  clearInterval(timerInterval);
  const stamp=Date.now(),order=examQ(exam).map(q=>q.id),perms=Object.fromEntries(order.map(id=>[id,shuffle(hash(id+'_'+stamp),4)]));
  attempt={exam,createdAt:stamp,deadline:durationMs==null?null:stamp+durationMs,durationMs,submitted:null,answers:{},order,perms,pageSize:initialPageSize(order.length)};
  currentExam=exam; selectedPart=EXAMS.find(e=>e.id===exam)?.partId||selectedPart; atIndex=0; reviewFilter='all'; store();
  enterExam();
}
function resume(exam,saved) {
  clearInterval(timerInterval); attempt=saved; currentExam=exam; selectedPart=EXAMS.find(e=>e.id===exam)?.partId||selectedPart; atIndex=0; reviewFilter='all';
  if(!attempt.pageSize) attempt.pageSize=initialPageSize(attempt.order.length);
  enterExam();
}
function enterExam(recordRoute=true) {
  view='exam'; renderExam(); tickTimer();
  if(view==='exam') timerInterval=setInterval(tickTimer,500);
  if(recordRoute) saveRoute();
}
function tickTimer() {
  if(!attempt || view!=='exam') return;
  const left=attempt.deadline == null ? null : attempt.deadline-Date.now();
  const clock=$('#clock'); if(clock) clock.textContent=left==null?'UNTIMED':fmtTime(left);
  $('#timerBox')?.classList.toggle('urgent',left!=null && left<15*60*1000);
  if(left!=null && left<=0) submit(true);
}

function timerPref(exam) {
  try { const val=JSON.parse(localStorage.getItem(TIMER_KEY+exam)); if(val && (val.durationMs===null || Number.isFinite(val.durationMs))) return val.durationMs; } catch {}
  return DEFAULT_DURATION;
}
function openTimerSettings(exam,mode) {
  timerContext={exam,mode};
  const adjusting=mode==='adjust';
  const defaultMs=adjusting ? (attempt.deadline==null?null:Math.max(1000,attempt.deadline-Date.now())) : timerPref(exam);
  const seconds=defaultMs==null?DEFAULT_DURATION/1000:Math.ceil(defaultMs/1000);
  $('#timerTitle').textContent=adjusting?'Change remaining time':'Choose your exam timer';
  $('#timerIntro').textContent=adjusting?'Set a new time remaining for this attempt. Your answers and progress will not change.':'Choose a duration before starting. The default is 3 hours, but you can use any hours, minutes and seconds, or study without a timer.';
  $('#timerHours').value=Math.floor(seconds/3600);
  $('#timerMinutes').value=Math.floor(seconds%3600/60);
  $('#timerSeconds').value=seconds%60;
  $('#timerUnlimited').checked=defaultMs==null;
  $('#timerError').textContent='';
  $('#timerConfirm').textContent=adjusting?'Save remaining time':'Start exam →';
  toggleTimerFields();
  $('#timerOverlay').classList.remove('hide');
}
function toggleTimerFields() {
  const off=$('#timerUnlimited').checked;
  document.querySelectorAll('.time-field input').forEach(el=>el.disabled=off);
  $('#timeInputs').classList.toggle('muted-time',off);
}
function closeTimerSettings() { $('#timerOverlay').classList.add('hide'); timerContext=null; }
function saveTimerSettings() {
  if(!timerContext) return;
  const unlimited=$('#timerUnlimited').checked;
  const raw=[$('#timerHours').value,$('#timerMinutes').value,$('#timerSeconds').value];
  const vals=raw.map(Number);
  if(!unlimited && (raw.some(v=>v==='') || vals.some(x=>!Number.isInteger(x)) || vals[0]<0 || vals[0]>9999 || vals[1]<0 || vals[1]>59 || vals[2]<0 || vals[2]>59 || vals.every(x=>x===0))) {
    $('#timerError').textContent='Enter a duration of at least 1 second (0–9999 hours, 0–59 minutes, 0–59 seconds), or select No time limit.';
    return;
  }
  const ms=unlimited?null:((vals[0]*3600)+(vals[1]*60)+vals[2])*1000;
  const {exam,mode}=timerContext;
  localStorage.setItem(TIMER_KEY+exam,JSON.stringify({durationMs:ms}));
  closeTimerSettings();
  if(mode==='adjust') {
    if(!attempt || view!=='exam') return;
    attempt.deadline=ms==null?null:Date.now()+ms;
    attempt.durationMs=ms;
    store(); renderExam(); tickTimer();
  } else createAttempt(exam,ms);
}

function getPageInfo() {
  const questions=attempt.order.map(id=>Q.find(q=>q.id===id)).filter(Boolean);
  const size=Math.min(questions.length,Math.max(1,Number(attempt.pageSize)||1));
  const page=Math.floor(atIndex/size);
  const first=page*size, last=Math.min(first+size,questions.length);
  return {questions,size,page,first,last,totalPages:Math.ceil(questions.length/size)};
}
function pagerHTML(p,kind) {
  return `<div class="page-nav"><span>Showing <strong>${p.first+1}–${p.last}</strong> of ${p.questions.length} · Page ${p.page+1} / ${p.totalPages}</span><div><button class="btn secondary" data-prev-page ${p.page===0?'disabled':''}>← Previous page</button><button class="btn primary" data-next-page>${p.page===p.totalPages-1?'Review & submit →':'Next page →'}</button></div></div>`;
}
function updateCounters() {
  if(!attempt || view!=='exam') return;
  const questions=attempt.order.map(id=>Q.find(q=>q.id===id)).filter(Boolean), answered=questions.filter(q=>getMarked(q)!==null).length;
  if($('#answeredCounter')) $('#answeredCounter').textContent=`${answered} / ${questions.length} answered`;
  if($('#progressBar')) $('#progressBar').style.width=`${100*answered/questions.length}%`;
  document.querySelectorAll('[data-nav]').forEach(button=>{const q=questions[+button.dataset.nav];button.classList.toggle('answered',getMarked(q)!==null);});
}


// Source-authored vector diagrams; no screenshots or image files.
function drawPolar(){const CX=220,CY=178,S=47;let xy=(r,t)=>[CX+S*r*Math.cos(t),CY-S*r*Math.sin(t)];const path=(f,from,to,n=200)=>Array.from({length:n+1},(_,i)=>{const t=from+(to-from)*i/n;const p=xy(f(t),t);return (i?'L':'M')+p[0].toFixed(2)+' '+p[1].toFixed(2);}).join(' ');
const shade=path(t=>3*Math.sin(t),Math.PI/6,5*Math.PI/6)+' '+path(t=>1+Math.sin(t),5*Math.PI/6,Math.PI/6,200).replace('M','L')+' Z';
const circle=path(t=>3*Math.sin(t),0,Math.PI),cardioid=path(t=>1+Math.sin(t),0,2*Math.PI);
return `<svg class="diagram" viewBox="0 0 440 298" width="440" height="298" role="img" aria-label="Digitally redrawn polar curves with shaded area between the upper circle and cardioid"><line x1="20" y1="178" x2="415" y2="178" stroke="#96a9bb"/><line x1="220" y1="10" x2="220" y2="282" stroke="#96a9bb"/><path d="${shade}" fill="#f1c044" fill-opacity=".52"/><path d="${circle}" fill="none" stroke="#1574c8" stroke-width="2.5"/><path d="${cardioid}" fill="none" stroke="#d45757" stroke-width="2.5"/><text x="245" y="25" fill="currentColor" font-size="12">circle: r = 3 sin θ</text><text x="245" y="44" fill="currentColor" font-size="12">cardioid: r = 1 + sin θ</text><text x="409" y="196" fill="currentColor" font-size="12">x</text><text x="228" y="15" fill="currentColor" font-size="12">y</text></svg><div class="diagramlabel">Digitally redrawn diagram of the shaded region (not an exam screenshot).</div>`;}
function drawHelix(){const pts=[];const ax=(x,y,z)=>[225+x*62+y*33,253-y*29-z*12+x*8];for(let i=0;i<=280;i++){let t=3*Math.PI*i/280;pts.push(ax(Math.cos(t),Math.sin(t),t));}let d=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(2)+' '+p[1].toFixed(2)).join(' ');return `<svg class="diagram" viewBox="0 0 440 310" width="440" height="310" role="img" aria-label="Digitally generated 3D projection of the helix r(t)=(cos t, sin t, t)"><path d="M225 278 L225 25" stroke="#9eb0c0" stroke-width="1.5" stroke-dasharray="5 5"/><path d="M75 278 L375 278" stroke="#9eb0c0" stroke-width="1.5"/><path d="${d}" stroke="#d45f65" stroke-width="3.5" fill="none" stroke-linecap="round"/><text x="236" y="22" font-size="12" fill="currentColor">z</text><text x="377" y="278" font-size="12" fill="currentColor">x</text><text x="235" y="296" font-size="12" fill="currentColor">r(t) = (cos t, sin t, t)</text></svg><div class="diagramlabel">Digital parametric helix illustration.</div>`;}

// Vector-only illustrations for the Prof. Seham lecture examples.
// Every curve is generated from coordinates; no PDF scans, canvas bitmaps or images.
function drawLectureDiagram(kind){
  const W=440,H=300;
  const color='#4e86cf', red='#d35b6b',green='#6d9b32',axis='#9cadbc';
  const text=(x,y,s,anchor='start')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="13" fill="currentColor">${s}</text>`;
  const axes=(cx=220,cy=163)=>`<path d="M24 ${cy} H416 M${cx} 24 V278" stroke="${axis}" stroke-width="1.35"/><path d="M408 ${cy-4}l8 4 -8 4 M${cx-4} 32l4 -8 4 8" fill="none" stroke="${axis}"/>${text(417,cy+16,'x')}${text(cx+12,21,'y')}`;
  const path=(fn,a,b,N=200)=>Array.from({length:N+1},(_,i)=>{const p=fn(a+(b-a)*i/N);return `${i?'L':'M'}${p[0].toFixed(2)} ${p[1].toFixed(2)}`;}).join(' ');
  const circle=(x,y,r,stroke=color)=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${stroke}" stroke-width="2.4" fill="none"/>`;
  let content='',label='Vector diagram (digitally drawn, not a screenshot).';
  if(kind==='levels'||kind==='hemilevels'){
    content=axes();
    const radii=kind==='levels'?[0,43,80,111]:[113,88,53,0];
    const labels=kind==='levels'?['c = 0','c = 1','c = 4','c = 9']:['z = 0','z = 1','z = 2','z = 3'];
    radii.forEach((r,i)=>{content+=r===0?`<circle cx="220" cy="163" r="4" fill="${red}"/>`:circle(220,163,r,i%2?color:green);
      content+=text(230+r/1.5,155-r/1.5,labels[i]);});
    label=kind==='levels'?'Concentric level curves of z = x² + y².':'Concentric level curves on the upper hemisphere z = √(9 − x² − y²).';
  } else if(kind==='circle'){
    content=axes()+circle(220,163,110)+`<circle cx="220" cy="53" r="5" fill="${red}"/><circle cx="220" cy="273" r="5" fill="${red}"/><circle cx="110" cy="163" r="5" fill="${green}"/><circle cx="330" cy="163" r="5" fill="${green}"/>`+text(237,50,'maximum')+text(339,181,'minimum');
    label='Unit circle: maxima at (0, ±1), minima at (±1, 0).';
  } else if(kind==='rose'){
    const xy=t=>{let r=108*Math.cos(2*t);return [220+r*Math.cos(t),158-r*Math.sin(t)];};
    content=axes(220,158)+`<path d="${path(xy,0,Math.PI*2,500)}" fill="#8b74dc22" stroke="${red}" stroke-width="3"/>`+text(22,285,'r = cos(2θ)');
    label='Four-petal rose r = cos(2θ).';
  } else if(kind==='polar_common_example'){
    const C=148,Y=162,S=68;
    const xy=(r,t)=>[C+S*r*Math.cos(t),Y-S*r*Math.sin(t)];
    const cardio=t=>xy(1+Math.cos(t),t), circ=t=>xy(3*Math.cos(t),t);
    const common=t=>xy(Math.min(3*Math.cos(t),1+Math.cos(t)),t);
    content=axes(C,Y)+`<path d="${path(common,-Math.PI/2,Math.PI/2,250)} Z" fill="#92bf514d" stroke="none"/>`+
      `<path d="${path(cardio,0,2*Math.PI,340)}" fill="none" stroke="${red}" stroke-width="2.8"/>`+
      `<path d="${path(circ,-Math.PI/2,Math.PI/2,240)}" fill="none" stroke="${color}" stroke-width="2.8"/>`+
      text(210,48,'r = 3 cos θ')+text(210,67,'r = 1 + cos θ');
    label='Cardioid (red), circle (blue) and common interior (shaded).';
  } else if(kind==='parabola_line'){
    const map=(x,y)=>[51+(x+4)*66,253-(y+12)*12];
    const parab=x=>map(x,4-x*x),line=x=>map(x,3*x);
    content=`<path d="M22 253 H417" stroke="${axis}"/><path d="${path(parab,-4,1)} ${path(line,1,-4).replace('M','L')} Z" fill="#7daa4d50"/>`+
      `<path d="${path(parab,-4,1)}" fill="none" stroke="${red}" stroke-width="2.8"/>`+
      `<path d="${path(line,-4,1)}" fill="none" stroke="${color}" stroke-width="2.8"/>`+
      text(75,45,'y = 4 − x²')+text(276,247,'y = 3x')+text(55,278,'(−4, −12)')+text(338,138,'(1, 3)');
    label='Region between the parabola and the straight line, x from −4 to 1.';
  } else if(kind==='semidisk'){
    content=axes()+`<path d="M100 163 A120 120 0 0 1 340 163 L100 163 Z" fill="#8ebf5044" stroke="${color}" stroke-width="2.6"/>`+text(90,184,'(−2, 0)')+text(334,184,'(2, 0)')+text(232,88,'upper half-disk');
    label='Counterclockwise upper half-disk bounded by semicircle and diameter.';
  } else if(kind==='parallelogram'){
    const p=(x,y)=>[60+125*x,256-94*y],coords=[[0,0],[1,2],[2,2],[1,0]];
    content=`<path d="M55 256 H412 M60 262 V20" stroke="${axis}"/>`+
      `<polygon points="${coords.map(v=>p(...v).join(',')).join(' ')}" stroke="${color}" fill="#8ab47d42" stroke-width="2.8"/>`+
      coords.map(v=>text(p(...v)[0],p(...v)[1]-9,`(${v[0]},${v[1]})`)).join('');
    label='Parallelogram with the four supplied vertices.';
  } else if(kind==='triangle'||kind==='triangle_plane'||kind==='triangle_density'){
    const coords=kind==='triangle_density'?[[0,0],[1,0],[1,2]]:kind==='triangle_plane'?[[0,0],[4,0],[0,2]]:[[0,0],[4,0],[0,4]];
    const xmax=kind==='triangle_density'?1:4,ymax=kind==='triangle_plane'||kind==='triangle_density'?2:4;
    const xy=([x,y])=>[65+x*315/xmax,254-y*195/ymax];
    content=`<path d="M54 254 H418 M65 268 V20" stroke="${axis}"/>`+
      `<polygon points="${coords.map(c=>xy(c).join(',')).join(' ')}" fill="#96bc5745" stroke="${color}" stroke-width="2.8"/>`+
      coords.map(c=>{let [xx,yy]=xy(c);return text(xx+6,yy-8,`(${c[0]},${c[1]})`);}).join('');
    label=kind==='triangle_density'?'Triangular plate: y = 0, x = 1, y = 2x.':kind==='triangle_plane'?'Projection of the plane: x + 2y ≤ 4.':'Triangle: x = 0, y = 0, x + y = 4.';
  } else if(kind==='sphere_cone'||kind==='cone_lid'){
    // r-z cross-section; for sphere use circle centered (0,0.5) radius 0.5.
    const cx=220,base=255,S=205;
    const X=r=>cx+S*r,Z=z=>base-S*z;
    content=`<path d="M50 ${base} H393 M${cx} 275 V20" stroke="${axis}"/>`+text(397,base+15,'r')+text(cx+9,21,'z');
    if(kind==='sphere_cone'){
      content+=`<circle cx="${cx}" cy="${Z(.5)}" r="${S*.5}" stroke="${color}" stroke-width="2.8" fill="#8fb5ec33"/>`+
        `<path d="M${X(-.5)} ${Z(.5)} L${cx} ${base} L${X(.5)} ${Z(.5)}" stroke="${red}" stroke-width="2.8" fill="none"/>`+
        text(233,49,'ρ = cos φ')+text(281,204,'z = |r|');
      label='Meridional cross-section of sphere ρ = cos φ and cone φ = π/4.';
    } else {
      content+=`<polygon points="${X(-1)},${Z(1)} ${X(1)},${Z(1)} ${cx},${base}" fill="#9cbb6950" stroke="${red}" stroke-width="2.6"/>`+
        text(227,47,'z = 1')+text(242,190,'z = |r|');
      label='Cross-section of cone capped by plane z = 1.';
    }
  }
  if(!content) return '';
  return `<svg class="diagram" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${label}">${content}</svg><div class="diagramlabel">${label}</div>`;
}

function addDigitalDiagram(container,q){
  if(!q.diagram) return;
  const figure=document.createElement('div');figure.className='digital-diagram';
  figure.innerHTML=q.diagram==='polar'?drawPolar():q.diagram==='helix'?drawHelix():drawLectureDiagram(q.diagram);
  if(figure.childElementCount) container.append(figure);
}

function buildQuestion(q,i) {
  const chosen=getMarked(q),perm=attempt.perms[q.id]||[0,1,2,3];
  const card=document.createElement('article'); card.className='question-card'; card.id='question-'+i;
  card.innerHTML=`<div class="q-meta"><div class="question-index">QUESTION ${String(i+1).padStart(2,'0')} / ${attempt.order.length}</div><div class="q-meta-right"><span class="topic-label">${esc(q.group)}</span><button class="btn outline copy-button" type="button" aria-label="Copy question ${i+1} and choices">⧉ Copy question</button></div></div><div class="question-text"></div><div class="option-set"></div><div class="q-bottom"><button class="btn outline clear-button" type="button">Clear choice</button><span class="tip mini-tip">Choose one answer (A–D)</span></div>`;
  setMath(card.querySelector('.question-text'),q.question);
  if(q.diagram){ const diagramHolder=document.createElement('div');
    addDigitalDiagram(diagramHolder,q); card.querySelector('.option-set').before(...diagramHolder.children); }
  const choices=card.querySelector('.option-set');
  perm.forEach((originalIndex,screenIndex)=>{
    const bt=document.createElement('button');bt.className='option'+(chosen===originalIndex?' selected':'');bt.type='button';bt.dataset.choice=originalIndex;
    bt.setAttribute('aria-pressed',chosen===originalIndex?'true':'false');
    const letter=document.createElement('span');letter.className='letter';letter.textContent='ABCD'[screenIndex];
    const body=document.createElement('span');setMath(body,q.choices[originalIndex]);bt.append(letter,body);
    bt.addEventListener('click',()=>{attempt.answers[q.id]=originalIndex;store();refreshChoice(choices,originalIndex);updateCounters();});
    choices.append(bt);
  });
  card.querySelector('.clear-button').onclick=()=>{delete attempt.answers[q.id];store();refreshChoice(choices,null);updateCounters();};
  card.querySelector('.copy-button').onclick=e=>copyQuestion(q,i,e.currentTarget);
  return card;
}
function refreshChoice(choices,value) {
  choices.querySelectorAll('[data-choice]').forEach(bt=>{const selected=value!==null && Number(bt.dataset.choice)===value;bt.classList.toggle('selected',selected);bt.setAttribute('aria-pressed',String(selected));});
}
async function writeClipboard(value) {
  try { if(navigator.clipboard?.writeText){ await navigator.clipboard.writeText(value);return true; } } catch {}
  // Works on many local-file and older browser environments without Clipboard API.
  const field=document.createElement('textarea');field.value=value;field.style.cssText='position:fixed;left:-10000px;top:0;opacity:0;';document.body.append(field);field.select();
  let ok=false;try{ok=document.execCommand('copy');}catch{}field.remove();return ok;
}
function questionCopyText(q,i) {
  const perm=attempt.perms[q.id]||[0,1,2,3];
  return `Question ${i+1} — ${q.group}\n${q.question}\n\n${perm.map((originalIndex,screenIndex)=>`${'ABCD'[screenIndex]}. ${q.choices[originalIndex]}`).join('\n')}`;
}
async function copyQuestion(q,i,button) {
  const ok=await writeClipboard(questionCopyText(q,i));
  const original=button.textContent;button.textContent=ok?'✓ Copied!':'Copy not available';button.classList.toggle('copy-done',ok);
  setTimeout(()=>{if(button.isConnected){button.textContent=original;button.classList.remove('copy-done');}},1800);
}

function renderExam() {
  if(!attempt) return;
  view='exam';
  const e=EXAMS.find(x=>x.id===currentExam),p=getPageInfo();
  if(!p.questions.length){home();return;}
  const answered=p.questions.filter(q=>getMarked(q)!==null).length;
  root.innerHTML=`
    <div class="exam-banner"><div class="crumb"><button id="backHome">← Dashboard</button> / ${esc(e.name)}</div><div class="timer-controls"><button id="editTimer" class="btn outline edit-timer" title="Change the remaining time">⚙ Change timer</button><div class="timer" id="timerBox"><div><span class="timer-label">${attempt.deadline==null?'PRACTICE MODE':'TIME LEFT'}</span><span id="clock">${attempt.deadline==null?'UNTIMED':fmtTime(attempt.deadline-Date.now())}</span></div><span>◷</span></div></div></div>
    <div class="exam-head"><div><div class="eyebrow">${e.partId==='D'?'PART 01 / DIFFERENTIAL EQUATIONS':e.partId==='S'?'PART 02 / SEVERAL VARIABLES':'DIGITAL EXAM / ALL INCLUDED QUESTIONS'}</div><h1>${esc(e.name)}</h1><p>Choose your answers, copy a question, or change your page layout. Your score stays hidden until submission.</p></div><div class="small-tag" id="answeredCounter">${answered} / ${p.questions.length} answered</div></div>
    <div class="progress-outer"><div class="progress-inner" id="progressBar" style="width:${100*answered/p.questions.length}%"></div></div>
    <div class="question-toolbar"><div class="page-size-group"><label for="perPage">Questions per page</label><input id="perPage" type="number" min="1" max="${p.questions.length}" step="1" value="${p.size}" inputmode="numeric" aria-label="Questions per page"><button class="btn outline" id="showAll" type="button">Show all</button></div><span class="toolbar-note">Choose any number from 1 to ${p.questions.length}.</span></div>
    <div class="exam-layout"><div class="questions-area">${pagerHTML(p,'top')}<div id="questionStack" class="question-stack"></div>${pagerHTML(p,'bottom')}</div><aside class="palette"><h3>Question navigator</h3><p>Jump to any question or page</p><div class="palette-grid">${p.questions.map((q,i)=>`<button data-nav="${i}" title="Question ${i+1}" class="palette-num ${getMarked(q)!==null?'answered':''} ${i>=p.first&&i<p.last?'in-page':''} ${i===atIndex?'active':''}">${i+1}</button>`).join('')}</div><div class="legend"><span><b class="l-green"></b> Answered</span><span><b></b> Empty</span><span><b class="l-violet"></b> Current page</span></div><button id="submitExam" class="btn primary submit-btn">Submit exam →</button><p class="tip">Selections are saved locally. Countdown continues if you leave the tab. A no-limit practice session stays open until you submit.</p></aside></div>`;
  const stack=$('#questionStack');for(let i=p.first;i<p.last;i++) stack.append(buildQuestion(p.questions[i],i));
  $('#backHome').onclick=()=>showDialog('Leave the exam?','Your answers are saved. If a timer is active, it continues running while you are away.',goHome,'Leave exam');
  $('#editTimer').onclick=()=>openTimerSettings(currentExam,'adjust');
  $('#submitExam').onclick=askSubmit;
  $('#perPage').onchange=e=>{const raw=Number(e.currentTarget.value); if(!Number.isFinite(raw)){e.currentTarget.value=p.size;return;} const size=Math.max(1,Math.min(p.questions.length,Math.floor(raw)));attempt.pageSize=size;atIndex=Math.floor(atIndex/size)*size;localStorage.setItem(PAGE_KEY,String(size));store();renderExam();saveRoute(true);};
  $('#showAll').onclick=()=>{attempt.pageSize=p.questions.length;atIndex=0;localStorage.setItem(PAGE_KEY,String(p.questions.length));store();renderExam();saveRoute(true);};
  attach('[data-prev-page]',()=>{if(p.page>0){atIndex=(p.page-1)*p.size;renderExam();saveRoute();window.scrollTo({top:0,behavior:'instant'});}});
  attach('[data-next-page]',()=>{if(p.page<p.totalPages-1){atIndex=(p.page+1)*p.size;renderExam();saveRoute();window.scrollTo({top:0,behavior:'instant'});}else askSubmit();});
  attach('[data-nav]',e=>{atIndex=Number(e.currentTarget.dataset.nav);renderExam();saveRoute();const node=document.getElementById('question-'+atIndex);node?.scrollIntoView({behavior:'smooth',block:'center'});});
  math();tickTimer();
}

function showDialog(title,txt,yes,label) {
  $('#dialogTitle').textContent=title;$('#dialogText').textContent=txt;$('#acceptDialog').textContent=label||'Submit exam';
  $('#confirmOverlay').classList.remove('hide');
  $('#cancelDialog').onclick=()=>$('#confirmOverlay').classList.add('hide');
  $('#acceptDialog').onclick=()=>{$('#confirmOverlay').classList.add('hide');yes();};
}
function askSubmit() {
  const all=attempt.order.length,got=Object.keys(attempt.answers).length,missing=all-got;
  showDialog('Submit your exam?',missing?`You answered ${got} of ${all} questions. ${missing} are unanswered and will be marked incorrect. Submission ends this attempt.`:`All ${all} questions are answered. Your score and explanations will now become visible.`,()=>submit(false),'Submit & reveal score');
}
function submit(auto) {
  if(!attempt || attempt.submitted) return;
  attempt.submitted={at:Date.now(),auto:!!auto};store();clearInterval(timerInterval);renderResult();saveRoute();
}
function renderResult() {
  if(!attempt) return;view='results';clearInterval(timerInterval);
  const qs=attempt.order.map(id=>Q.find(q=>q.id===id)).filter(Boolean),total=qs.length;
  const correct=qs.filter(q=>getMarked(q)===q.answer).length,blank=qs.filter(q=>getMarked(q)===null).length,wrong=total-correct-blank,pct=Math.round(correct/total*100);
  const e=EXAMS.find(x=>x.id===attempt.exam),elapsed=Math.max(0,attempt.submitted.at-attempt.createdAt);
  root.innerHTML=`<div class="exam-banner"><div class="crumb"><button id="backHome">← Dashboard</button> / Exam results</div><span class="small-tag">Completed in ${fmtTime(elapsed)}</span></div><div class="eyebrow">YOUR ${e.partId==='D'?'DIFFERENTIAL':e.partId==='S'?'SEVERAL':'DIGITAL'} EXAM REPORT</div><div class="score-hero"><div class="score-ring" style="--p:${pct}%"><div class="score-number">${pct}%<small>FINAL SCORE</small></div></div><div class="result-info"><h1>${esc(e.name)}</h1><p>${attempt.submitted.auto?'Time expired — the exam was submitted automatically.':'You submitted your exam.'} Answers are checked using the digital grading key, not handwritten markings.</p><div class="stat-row"><div class="stat good"><b>${correct}</b>Correct</div><div class="stat bad"><b>${wrong}</b>Wrong</div><div class="stat"><b>${blank}</b>Unanswered</div><div class="stat"><b>${total}</b>Total</div></div></div></div><div class="result-actions"><button class="btn secondary" id="backDash">← Dashboard</button><button class="btn primary" id="tryAgain">Start fresh attempt ↻</button></div><div class="section-title"><h2>Answer review</h2><span>Every answer includes its reasoning</span></div><div class="filterrow">${[['all','All'],['correct','Correct'],['wrong','Wrong'],['empty','Unanswered']].map(([v,label])=>`<button class="filter ${reviewFilter===v?'active':''}" data-filter="${v}">${label}</button>`).join('')}</div><div id="reviewGrid" class="review-grid"></div>`;
  $('#backHome').onclick=$('#backDash').onclick=goHome;
  $('#tryAgain').onclick=()=>showDialog('Start a new attempt?','Your previous result for this paper will be replaced, and you can set a new timer.',()=>openTimerSettings(currentExam,'new'),'Choose timer');
  attach('[data-filter]',ev=>{reviewFilter=ev.currentTarget.dataset.filter;renderResult();saveRoute(true);});
  const holder=$('#reviewGrid');
  qs.forEach((q,i)=>{
    const ans=getMarked(q),status=ans===null?'empty':ans===q.answer?'correct':'wrong';if(reviewFilter!=='all'&&status!==reviewFilter)return;
    const card=document.createElement('article');card.className='review';
    const top=document.createElement('div');top.className='review-top';top.innerHTML=`<span class="question-index">QUESTION ${String(i+1).padStart(2,'0')}</span><span class="status ${status}">${status==='correct'?'✓ CORRECT':status==='wrong'?'✕ WRONG':'– UNANSWERED'}</span>`;
    const stem=document.createElement('div');stem.className='review-q';setMath(stem,q.question);
    const copy=document.createElement('button');copy.className='btn outline copy-button review-copy';copy.textContent='⧉ Copy question';copy.onclick=()=>copyQuestion(q,i,copy);
    const options=document.createElement('div');options.className='review-choices';const perm=attempt.perms[q.id]||[0,1,2,3];
    perm.forEach((index,oi)=>{const d=document.createElement('div');d.className='review-choice'+(index===q.answer?' right':'')+(index===ans&&ans!==q.answer?' wrong':'');const l=document.createElement('b');l.textContent='ABCD'[oi]+'.';const t=document.createElement('span');setMath(t,q.choices[index]);const mark=document.createElement('span');mark.style.marginLeft='auto';mark.textContent=index===q.answer?'✓':index===ans?'✕':'';d.append(l,t,mark);options.append(d);});
    const why=document.createElement('div');why.className='review-explanation';const label=document.createElement('b');label.textContent='WHY THIS IS CORRECT  ';const desc=document.createElement('span');setMath(desc,q.explanation);why.append(label,desc);
    card.append(top,copy,stem);
    if(q.diagram) addDigitalDiagram(card,q);
    card.append(options,why);holder.append(card);
  });
  if(!holder.children.length) holder.innerHTML='<p style="color:var(--muted)">No questions in this filter.</p>';
  math();
}

$('#timerUnlimited').onchange=toggleTimerFields;
$('#timerCancel').onclick=closeTimerSettings;
$('#timerConfirm').onclick=saveTimerSettings;
$('#timerOverlay').addEventListener('click',e=>{if(e.target===$('#timerOverlay')) closeTimerSettings();});
window.addEventListener('beforeunload',store);
$('#brand').onclick=e=>{e.preventDefault();if(view==='exam')showDialog('Leave the exam?','Your answers are saved. An active timer will continue running.',goHome,'Leave exam');else goHome();};
$('#siteBack').onclick=goBack;
window.addEventListener('popstate',e=>{if(e.state?.site===NAV_MARKER) restoreRoute(e.state);});
function init() {
  applyTheme(document.documentElement.dataset.theme);
  $('#themeToggle').addEventListener('click',toggleTheme);
  EXAMS.forEach(ex=>{const x=read(ex.id);if(isExpired(x)){x.submitted={at:x.deadline,auto:true};localStorage.setItem(ATTEMPT_KEY+ex.id,JSON.stringify(x));}});
  if(history.state?.site===NAV_MARKER) restoreRoute(history.state);
  else { home(); saveRoute(true); }
}
init();
})();
