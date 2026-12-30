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
  {id:'SEHAMEXAMPLES',name:'Examples-several-Prof. Seham',tag:'SEVERAL / LECTURE EXAMPLES / PROF. SEHAM',symbol:'∭',desc:'46 numbered lecture examples expanded into 64 digital MCQs, with all subparts and independently checked solutions.',theme:'purple'},
  {id:'ENERGYMID26M2',name:'Mid-term Nov 2026 — Model 2 (MUR235)',tag:'ENERGY ISSUES / 2026 / MID-TERM / MODEL 2',symbol:'26',desc:'Mansoura University · 11 Nov 2026 · 25 original MCQs · 30-minute paper. Answer key independently checked; handwritten markings corrected where needed.',theme:'lime'},
  {id:'ENERGY2022',name:'Final 2022 -STF- 01.pdf',tag:'ENERGY ISSUES / 2022 / MODEL ANSWERS',symbol:'22',desc:'50 independently reconstructed MCQs; provided highlighted model key checked against physics and formulas.',theme:'lime'},
  {id:'ENERGY2023',name:'Final 2023.pdf',tag:'ENERGY ISSUES / 2023 / MODEL 1',symbol:'23',desc:'40 digitally rewritten questions including power, PV and hydropower diagrams reconstructed as SVG.',theme:'purple'},
  {id:'ENERGY2024',name:'امتحان القضايا 2024 د. مجدي.pdf',tag:'ENERGY ISSUES / 2024 / MODEL 1',symbol:'24',desc:'50 typed questions with a vector-rendered grid-connected PV system diagram.',theme:'lime'},
  {id:'ENERGY2025',name:'Final Energy Issue 2025.pdf',tag:'ENERGY ISSUES / 2025 / MODEL 2',symbol:'25',desc:'50 verified digital MCQs with a newly drawn geothermal power station diagram.',theme:'purple'},
  {id:'ELE22',name:'كهربا 2022.pdf',tag:'CIRCUITS 1 / ELECTRICAL / 2022',symbol:'22',desc:'Full Electrical 2022 problem set, plus 35 magnetism questions and magnetic/three-phase MCQs. Repeated Magnetism 22 source combined here.',theme:'lime'},
  {id:'BME22',name:'طبية 2022.pdf',tag:'CIRCUITS 1 / BIOMEDICAL / 2022',symbol:'22',desc:'Biomedical 2022 digital circuit exams: power balance, controlled-source nodal method, maximum power, AC superposition and floating three-phase load.',theme:'purple'},
  {id:'ELE23',name:'كهربا 2023.pdf',tag:'CIRCUITS 1 / ELECTRICAL / 2023',symbol:'23',desc:'Electrical 2023 numerical circuits, three-phase power, magnetic core design, mutual inductance and capacitor problems.',theme:'lime'},
  {id:'ELE24',name:'كهربا 2024.pdf',tag:'CIRCUITS 1 / ELECTRICAL / 2024',symbol:'24',desc:'Electrical 2024 mixed exam: circuits, switching transients, magnetic induction and air-gap calculations.',theme:'purple'},
  {id:'ELE25',name:'كهربا 2025.pdf',tag:'CIRCUITS 1 / ELECTRICAL / 2025 · MODEL KEY',symbol:'25',desc:'2025 Electrical circuits with supplied official worked solutions used for Questions 1–3; magnetic and three-phase problems also rebuilt.',theme:'lime'},
  {id:'BME25',name:'طبية 2025.pdf',tag:'CIRCUITS 1 / BIOMEDICAL / 2025 · MODEL KEY',symbol:'25',desc:'2025 Biomedical Circuits exams with provided official model solutions for DC loops, mesh, Thevenin and series/parallel RLC.',theme:'purple'},
  {id:'ELE26',name:'كهربا 2026.pdf',tag:'CIRCUITS 1 / ELECTRICAL / 2026',symbol:'26',desc:'Electrical 2026 circuits, AC network power, magnetic materials, capacitor, and unbalanced delta loads.',theme:'lime'},
  {id:'FINAL26',name:'Final2026 Circuits 1.pdf',tag:'CIRCUITS 1 / 2026 / SECOND SCAN',symbol:'26',desc:'The separate 2026 named paper kept as its own timed exam; overlaps substantially with Electrical 2026, but preserves its distinct stated parameter.',theme:'purple'}
  ,{id:'THERMO23',name:'2022-2023.pdf',tag:'THERMO & FLUIDS / 2022–2023 / WRITTEN',symbol:'23',desc:'Original 2022–2023 written examination; all six source tasks and their subparts converted into 22 graded digital MCQs.',theme:'lime'}
  ,{id:'THERMO24',name:'امتحان الثيرمو و الفلويد  2024.pdf',tag:'THERMO & FLUIDS / FILE LABEL 2024 / WRITTEN',symbol:'24',desc:'Original six-question calculation exam (the scan itself prints January 2023); expanded to 19 digital MCQs and fresh diagrams.',theme:'purple'}
  ,{id:'THERMO25',name:'Final 2025 Thermo&fluid.pdf',tag:'THERMO & FLUIDS / 2025 / MODEL 2',symbol:'25',desc:'45 typed MCQs from both Thermodynamics and Fluid Mechanics; source answer markings independently audited.',theme:'lime'}
  ,{id:'THERMO26',name:'Thermo&Fluid Final 2026.pdf',tag:'THERMO & FLUIDS / 2026 / MODEL 2',symbol:'26',desc:'47 typed MCQs from the gas-mixture, steam, piston-cylinder, Rankine and Fluid Mechanics sections.',theme:'purple'}
  ,{id:'MAT2024',name:'Final 2024 solution model (matrials) (1).pdf',tag:'ELECTRICAL MATERIALS / 2024 / MODEL ANSWERS',symbol:'24',desc:'60 original 2024 questions with independently digitized choices, corrected formula formatting and model answers.',theme:'lime'}
  ,{id:'MAT2025',name:'Final 2025 .pdf',tag:'ELECTRICAL MATERIALS / 2025 / ANSWER KEY',symbol:'25',desc:'75 typed questions from the original 2025 final; source answer key and solved duplicate consulted.',theme:'purple'}
  ,{id:'MAT2026',name:'Final 2026.pdf',tag:'ELECTRICAL MATERIALS / 2026 / MODEL 1',symbol:'26',desc:'75 digitally reconstructed questions from the January 2026 scan. Values and answer keys checked against earlier model papers.',theme:'lime'},
  {"id":"ELX_ECE11R","name":"Final ECE 2011 تخلفات.pdf","tag":"ELECTRONICS / 2011 / ECE / RETAKE","symbol":"11","desc":"ECE / RETAKE · 21 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"lime"},
  {"id":"ELX_ECE13","name":"Final ECE 2013.pdf","tag":"ELECTRONICS / 2013 / ECE / BASIC ELECTRONICS","symbol":"13","desc":"ECE / BASIC ELECTRONICS · 17 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"purple"},
  {"id":"ELX_ECE23","name":"Final ECE 2023.pdf","tag":"ELECTRONICS / 2023 / ECE / MODEL 3","symbol":"23","desc":"ECE / MODEL 3 · 28 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"lime"},
  {"id":"ELX_ECE24","name":"Final ECE 2024.pdf","tag":"ELECTRONICS / 2024 / ECE / MODEL 2","symbol":"24","desc":"ECE / MODEL 2 · 33 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"purple"},
  {"id":"ELX_ECE25","name":"Final ECE 2025.pdf","tag":"ELECTRONICS / 2025 / ECE / FINAL","symbol":"25","desc":"ECE / FINAL · 22 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"lime"},
  {"id":"ELX_ELE20","name":"Final ELE 2020.pdf","tag":"ELECTRONICS / 2020 / ELECTRICAL / FINAL","symbol":"20","desc":"ELECTRICAL / FINAL · 23 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"purple"},
  {"id":"ELX_ELE23","name":"Final ELE 2023.pdf","tag":"ELECTRONICS / 2023 / ELECTRICAL / MODEL 1","symbol":"23","desc":"ELECTRICAL / MODEL 1 · 13 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"lime"},
  {"id":"ELX_ELE23R","name":"Final ELE 2023 تخلفات.pdf","tag":"ELECTRONICS / 2023 / ELECTRICAL / RETAKE","symbol":"23","desc":"ELECTRICAL / RETAKE · 13 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"purple"},
  {"id":"ELX_ELE24","name":"Final 2024 electronics model 1 Answer.pdf","tag":"ELECTRONICS / 2024 / ELECTRICAL / ANSWER MODEL","symbol":"24","desc":"ELECTRICAL / ANSWER MODEL · 45 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"lime"},
  {"id":"ELX_ELE26","name":"Final 2026.pdf","tag":"ELECTRONICS / 2026 / ELECTRICAL / FINAL","symbol":"26","desc":"ELECTRICAL / FINAL · 27 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"purple"},
  {"id":"ELX_CCE22M1","name":"Final CCE 2022.pdf — Model 1","tag":"ELECTRONICS / 2022 / CCE / MODEL 1","symbol":"22","desc":"CCE / MODEL 1 · 11 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"lime"},
  {"id":"ELX_CCE22M2","name":"Final CCE 2022.pdf — Model 2","tag":"ELECTRONICS / 2022 / CCE / MODEL 2","symbol":"22","desc":"CCE / MODEL 2 · 11 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"purple"},
  {"id":"ELX_CCE22M3","name":"Final CCE 2022.pdf — Model 3","tag":"ELECTRONICS / 2022 / CCE / MODEL 3","symbol":"22","desc":"CCE / MODEL 3 · 11 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"lime"},
  {"id":"ELX_CCE26","name":"final2026 CSE electronics 1.pdf","tag":"ELECTRONICS / 2026 / COMPUTER & CONTROL / GROUP 2","symbol":"26","desc":"COMPUTER & CONTROL / GROUP 2 · 25 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"purple"},
  {"id":"ELX_CIE18","name":"Final CIE 2018.pdf","tag":"ELECTRONICS / 2018 / CIE / FINAL","symbol":"18","desc":"CIE / FINAL · 24 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"lime"},
  {"id":"ELX_CIE19","name":"Final CIE 2019.pdf","tag":"ELECTRONICS / 2019 / CIE / FINAL","symbol":"19","desc":"CIE / FINAL · 22 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"purple"},
  {"id":"ELX_MTE23","name":"Final Programs 2023.pdf","tag":"ELECTRONICS / 2023 / MTE / MODEL 1","symbol":"23","desc":"MTE / MODEL 1 · 13 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"lime"},
  {"id":"ELX_MTE24","name":"Final MTE 2024.pdf","tag":"ELECTRONICS / 2024 / MTE / MODEL 1","symbol":"24","desc":"MTE / MODEL 1 · 17 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"purple"},
  {"id":"ELX_MTE25","name":"Final MTE 2025.pdf","tag":"ELECTRONICS / 2025 / MTE / FINAL","symbol":"25","desc":"MTE / FINAL · 17 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"lime"},
  {"id":"ELX_MTE26","name":"Final MTE 2026.pdf","tag":"ELECTRONICS / 2026 / MTE / FINAL","symbol":"26","desc":"MTE / FINAL · 24 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"purple"}
];
// Display papers newest-to-oldest in every course and Math 3 filter.
// Read the tagged exam year rather than relying on insertion order or ID;
// for academic-year ranges (e.g. 2022–2023) use their final year.
// Undated lecture examples remain available at the end of their list.
function examYear(paper) {
  const years = String(paper.tag || paper.name || '').match(/\b(?:19|20)\d{2}\b/g);
  return years ? Math.max(...years.map(Number)) : 0;
}
BASE_EXAMS.sort((a, b) => examYear(b) - examYear(a));

const PARTS = [
  {id:'D',number:'01',label:'Differential Equations',short:'Differential',part:'Differential Equations & Laplace',summary:'ODEs, solution methods, Laplace transforms and applications.',icon:'∂',theme:'lime'},
  {id:'S',number:'02',label:'Several Variables',short:'Several',part:'Several Variables',summary:'Multivariable calculus, integrals and vector calculus.',icon:'∭',theme:'purple'},
  {id:'E',number:'03',label:'Energy Issues',short:'Energy',part:'Energy Issues & Environment',summary:'Renewables, environment, energy conversion and power systems.',icon:'⚡',theme:'lime'},
  {id:'C',number:'04',label:'Circuits 1',short:'Circuits',part:'Circuits 1',summary:'Circuit analysis, magnetism, phasors, resonance and power.',icon:'⌁',theme:'blue'},
  {id:'T',number:'05',label:'Thermo & Fluids',short:'Thermo',part:'Thermodynamics & Fluid Mechanics',summary:'Energy balances, steam cycles, hydrostatics, momentum and viscous flow.',icon:'♨',theme:'lime'},
  {id:'M',number:'06',label:'Electrical Materials',short:'Materials',part:'Electrical Materials',summary:'Conductors, dielectrics, semiconductors, magnetics and carrier transport.',icon:'⬡',theme:'blue'},
  {id:'X',number:'07',label:'Electronics',short:'Electronics',part:'Electronics 1',summary:'Semiconductor devices, rectifiers, regulators, BJT/FET bias and amplifiers.',icon:'◉',theme:'purple'},
  {id:'F',number:'08',label:'All Exams',short:'All',part:null,summary:'Every Math 3, Energy Issues, Circuits 1, Thermo & Fluids, Electrical Materials and Electronics exam.',icon:'Σ',theme:'blue'}
];
// All twelve exam sources have separate attempts. A model may contain the
// same mathematics as another model while still retaining its own exam entry.
const EXAMS = BASE_EXAMS.flatMap(paper => PARTS.filter(part =>
  part.id==='F' || Q.some(q => q.exam===paper.id && q.part===part.part)
).map(part => ({...paper,
  id:part.id==='F' ? paper.id : paper.id+'-'+part.id,
  paperId:paper.id,partId:part.id,part:part.part,
  name:['T','M','X'].includes(part.id)?paper.name:paper.name+' · '+(part.id==='F'?'All Questions':part.short),desc:paper.desc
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
let selectedCourse = 'dashboard';

// Each in-site screen and question page gets a browser history entry.
// Saved answers and the original exam data remain in localStorage.
const NAV_MARKER = 'normal-one-math3-navigation-v1';
function navSnapshot() {
  return {site:NAV_MARKER, view, selectedPart, selectedCourse, exam:currentExam,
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
  selectedPart=['F','D','S'].includes(state.selectedPart)?state.selectedPart:'F';
  selectedCourse=['dashboard','math3','energy','circuits','thermo','materials','electronics'].includes(state.selectedCourse)?state.selectedCourse:'dashboard';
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

// Two independent course sections. Math 3 retains its Differential / Several
// filters, while Energy Issues always displays only Energy Issues papers.
const ENERGY_PART = 'Energy Issues & Environment';
const CIRCUIT_PART = 'Circuits 1';
const THERMO_PART = 'Thermodynamics & Fluid Mechanics';
const MATERIALS_PART = 'Electrical Materials';
const ELECTRONICS_PART = 'Electronics 1';
const isEnergyExam = id => String(id || '').startsWith('ENERGY');
const isThermoExam = id => String(id || '').startsWith('THERMO');
const isMaterialsExam = id => String(id || '').startsWith('MAT');
const isElectronicsExam = id => String(id || '').startsWith('ELX_');
const isCircuitExam = id => ['ELE22','BME22','ELE23','ELE24','ELE25','BME25','ELE26','FINAL26'].includes(String(id||''));
const isMathExam = id => !isEnergyExam(id) && !isCircuitExam(id) && !isThermoExam(id) && !isMaterialsExam(id) && !isElectronicsExam(id);
const MATH_FILTERS = [
  {id:'F', label:'All Math 3 exams'},
  {id:'D', label:'Differential Equations'},
  {id:'S', label:'Several Variables'}
];
function courseCard(ex, partLabel) {
  const n=examQ(ex.id).length, saved=read(ex.id);
  const title=ex.name.replace(/ · (All Questions|Differential|Several|Energy|Electronics)$/,'');
  return `<article class="exam-card ${ex.theme==='purple'?'purple':''}"><div class="exam-upper"><div class="exam-symbol">${esc(ex.symbol)}</div><div class="pill ${ex.theme==='purple'?'purple':''}">${esc(ex.tag)}</div></div><h3>${esc(title)}</h3><p class="exam-desc">${esc(ex.desc)}</p><div class="card-bottom"><div class="metrics"><span><b>${n}</b> ${esc(partLabel)} questions</span><span><b>Custom</b> timer</span></div><button class="btn primary" data-start="${esc(ex.id)}">${saved?.submitted?'View results →':isActive(saved)?'Resume →':'Set up exam →'}</button></div></article>`;
}
function setSidebarActive(){
  const active = view==='home'?selectedCourse:(isEnergyExam(EXAMS.find(e=>e.id===currentExam)?.paperId)?'energy':isCircuitExam(EXAMS.find(e=>e.id===currentExam)?.paperId)?'circuits':isThermoExam(EXAMS.find(e=>e.id===currentExam)?.paperId)?'thermo':isMaterialsExam(EXAMS.find(e=>e.id===currentExam)?.paperId)?'materials':isElectronicsExam(EXAMS.find(e=>e.id===currentExam)?.paperId)?'electronics':'math3');
  document.querySelectorAll('[data-site-section]').forEach(button=>{
    const match=button.dataset.siteSection===active;
    button.classList.toggle('active',match);
    if(match)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');
  });
  const label=active==='math3'?'Math 3':active==='energy'?'Energy Issues':active==='circuits'?'Circuits 1':active==='thermo'?'Thermo & Fluids':active==='materials'?'Electrical Materials':active==='electronics'?'Electronics':'Dashboard';
  document.title=`${view==='exam'?'Exam · ':view==='results'?'Results · ':''}${label} — Normal One`;
}
function toggleSidebar(open){
  const value=Boolean(open);
  document.body.classList.toggle('sidebar-open',value);
  $('#sidebarToggle').setAttribute('aria-expanded',String(value));
}
function navigateCourse(course){
  if(!['dashboard','math3','energy','circuits','thermo','materials','electronics'].includes(course))return;
  const go=()=>{selectedCourse=course;home();saveRoute();toggleSidebar(false);window.scrollTo({top:0,behavior:'instant'});};
  if(view==='exam' && attempt && !attempt.submitted){
    showDialog('Leave the exam?', 'Your answers are saved. If you started a timer, it will continue running.',go,'Leave exam');
    return;
  }
  go();
}
function home() {
  view='home';clearInterval(timerInterval);currentExam=null;attempt=null;
  if(!['F','D','S'].includes(selectedPart))selectedPart='F';
  if(!['dashboard','math3','energy','circuits','thermo','materials','electronics'].includes(selectedCourse))selectedCourse='dashboard';
  const mathQuestions=Q.filter(q=>q.part!==ENERGY_PART && q.part!==CIRCUIT_PART && q.part!==THERMO_PART && q.part!==MATERIALS_PART && q.part!==ELECTRONICS_PART),energyQuestions=Q.filter(q=>q.part===ENERGY_PART),circuitQuestions=Q.filter(q=>q.part===CIRCUIT_PART),thermoQuestions=Q.filter(q=>q.part===THERMO_PART),materialsQuestions=Q.filter(q=>q.part===MATERIALS_PART),electronicsQuestions=Q.filter(q=>q.part===ELECTRONICS_PART);
  const mathSources=BASE_EXAMS.filter(e=>isMathExam(e.id)),energySources=BASE_EXAMS.filter(e=>isEnergyExam(e.id)),circuitSources=BASE_EXAMS.filter(e=>isCircuitExam(e.id)),thermoSources=BASE_EXAMS.filter(e=>isThermoExam(e.id)),materialsSources=BASE_EXAMS.filter(e=>isMaterialsExam(e.id)),electronicsSources=BASE_EXAMS.filter(e=>isElectronicsExam(e.id));
  const mathPapers=EXAMS.filter(ex=>ex.partId===selectedPart && isMathExam(ex.paperId));
  const circuitPapers=circuitSources.map(source=>EXAMS.find(ex=>ex.id===source.id+'-C')).filter(Boolean);
  const thermoPapers=thermoSources.map(source=>EXAMS.find(ex=>ex.id===source.id+'-T')).filter(Boolean);
  const materialsPapers=materialsSources.map(source=>EXAMS.find(ex=>ex.id===source.id+'-M')).filter(Boolean);
  const electronicsPapers=electronicsSources.map(source=>EXAMS.find(ex=>ex.id===source.id+'-X')).filter(Boolean);
  const energyPapers=energySources.map(source=>{
    const sectionExam=EXAMS.find(ex=>ex.id===source.id+'-E');
    const fullExam=EXAMS.find(ex=>ex.id===source.id);
    return sectionExam && (!fullExam || read(sectionExam.id) || !read(fullExam.id))?sectionExam:fullExam;
  }).filter(Boolean);
  const mathPartCounts={F:mathQuestions.length,D:mathQuestions.filter(q=>q.part===PARTS[0].part).length,S:mathQuestions.filter(q=>q.part===PARTS[1].part).length};
  const completed=BASE_EXAMS.filter(paper=>EXAMS.some(ex=>ex.paperId===paper.id && !!read(ex.id)?.submitted)).length;
  if(selectedCourse==='dashboard'){
    root.innerHTML=`
      <div class="dashboard-eyebrow"><span class="eyebrow">YOUR WORKSPACE / DASHBOARD</span><span class="dashboard-owner">made by Amir Hamdi</span></div>
      <section class="dashboard-hero"><div class="dashboard-hero-content"><span class="dash-welcome">WELCOME TO NORMAL ONE</span><h1>Study smarter.<br><em>One course at a time.</em></h1><p>Your exam dashboard for Mathematics 3, Energy Issues, Circuits 1, Thermo &amp; Fluids, Electrical Materials, and Electronics. Choose a course to see its exams, track your practice, and pick up where you left off.</p><button class="btn primary" type="button" data-open-course="math3">Explore Math 3 <span aria-hidden="true">→</span></button></div><div class="dashboard-hero-art" aria-hidden="true"><span class="art-mark art-mark-one">∂</span><span class="art-mark art-mark-two">∭</span><span class="art-mark art-mark-three">⚡</span></div></section>
      <div class="dashboard-stats" aria-label="Exam library statistics"><div class="dashboard-stat"><span>AVAILABLE COURSES</span><strong>6</strong><small>Organized study tracks</small></div><div class="dashboard-stat"><span>EXAM PAPERS</span><strong>${BASE_EXAMS.length}</strong><small>Separate digital exams</small></div><div class="dashboard-stat"><span>QUESTIONS</span><strong>${Q.length}</strong><small>Practice at your own pace</small></div><div class="dashboard-stat"><span>COMPLETED PAPERS</span><strong>${completed}</strong><small>Saved in this browser</small></div></div>
      <div class="dash-section-head"><div><span class="eyebrow">QUICK ACCESS</span><h2>Your courses</h2><p>Choose a course to view its exams and lessons sections.</p></div><span class="dash-section-count">06 COURSES</span></div>
      <div class="dashboard-courses">
        <button type="button" class="dashboard-course-card math" data-open-course="math3"><span class="dashboard-card-icon">∭</span><span class="dashboard-card-heading">01 / MATHEMATICS</span><strong>Math 3</strong><span class="dashboard-card-copy">Differential Equations &amp; Laplace · Several Variables</span><span class="dashboard-card-bottom"><span>${mathSources.length} exams <span class="inline-dot">·</span> ${mathQuestions.length} questions</span><b>Open course →</b></span></button>
        <button type="button" class="dashboard-course-card energy" data-open-course="energy"><span class="dashboard-card-icon">⚡</span><span class="dashboard-card-heading">02 / ENERGY &amp; ENVIRONMENT</span><strong>Energy Issues</strong><span class="dashboard-card-copy">Renewables · Environment · Energy conversion &amp; Power</span><span class="dashboard-card-bottom"><span>${energySources.length} exams <span class="inline-dot">·</span> ${energyQuestions.length} questions</span><b>Open course →</b></span></button>
        <button type="button" class="dashboard-course-card circuits" data-open-course="circuits"><span class="dashboard-card-icon">⌁</span><span class="dashboard-card-heading">03 / CIRCUIT THEORY &amp; ANALYSIS</span><strong>Circuits 1</strong><span class="dashboard-card-copy">DC networks · AC &amp; resonance · Three-phase · Magnetics</span><span class="dashboard-card-bottom"><span>${circuitSources.length} exams <span class="inline-dot">·</span> ${circuitQuestions.length} questions</span><b>Open course →</b></span></button>
        <button type="button" class="dashboard-course-card thermo" data-open-course="thermo"><span class="dashboard-card-icon">♨</span><span class="dashboard-card-heading">04 / THERMODYNAMICS &amp; FLUIDS</span><strong>Thermo &amp; Fluids</strong><span class="dashboard-card-copy">Thermodynamics · Rankine cycles · Hydrostatics · Fluid dynamics</span><span class="dashboard-card-bottom"><span>${thermoSources.length} exams <span class="inline-dot">·</span> ${thermoQuestions.length} questions</span><b>Open course →</b></span></button>
        <button type="button" class="dashboard-course-card materials" data-open-course="materials"><span class="dashboard-card-icon">⬡</span><span class="dashboard-card-heading">05 / ELECTRICAL MATERIALS</span><strong>Electrical Materials</strong><span class="dashboard-card-copy">Conductors · Magnetism · Dielectrics · Semiconductor devices</span><span class="dashboard-card-bottom"><span>${materialsSources.length} exams <span class="inline-dot">·</span> ${materialsQuestions.length} questions</span><b>Open course →</b></span></button>
        <button type="button" class="dashboard-course-card electronics" data-open-course="electronics"><span class="dashboard-card-icon">◉</span><span class="dashboard-card-heading">06 / SEMICONDUCTOR ELECTRONICS</span><strong>Electronics</strong><span class="dashboard-card-copy">PN junctions · Rectifiers · Zener · BJT · JFET · MOSFET</span><span class="dashboard-card-bottom"><span>${electronicsSources.length} exams <span class="inline-dot">·</span> ${electronicsQuestions.length} questions</span><b>Open course →</b></span></button>
      </div>
      <div class="dashboard-footnote"><span>✦</span><div><strong>Built for exam practice</strong><p>Timed and untimed attempts, saved answers, digital diagrams, and detailed grading and explanations. Choose a course to begin.</p></div></div>`;
  } else if(selectedCourse==='math3'){
    root.innerHTML=`
      <div class="course-breadcrumb"><button type="button" data-open-course="dashboard">Dashboard</button><span>›</span><strong>Math 3</strong></div>
      <section class="course-section course-single" aria-labelledby="math3-title"><div class="course-heading"><div><div class="eyebrow">COURSE 01 · MATHEMATICS</div><h2 id="math3-title">Math 3 <span class="course-heading-icon">∭</span></h2><p>Differential Equations &amp; Laplace · Several Variables</p></div><span class="course-count">${mathSources.length} exams · ${mathQuestions.length} questions</span></div>
      <div class="course-filters" role="group" aria-label="Filter Math 3 exams">${MATH_FILTERS.map(f=>`<button type="button" data-part="${f.id}" class="course-filter ${selectedPart===f.id?'active':''}" aria-pressed="${selectedPart===f.id}">${esc(f.label)} <span>${mathPartCounts[f.id]}</span></button>`).join('')}</div>
      <div class="section-title course-exam-heading"><h3>${selectedPart==='F'?'All Math 3 exams':selectedPart==='D'?'Differential Equations exams':'Several Variables exams'}</h3><span>${mathPapers.length} papers · ${mathPartCounts[selectedPart]} questions</span></div>
      <div class="exam-grid">${mathPapers.map(ex=>courseCard(ex,selectedPart==='F'?'digital':selectedPart==='D'?'Differential':'Several')).join('')}</div></section>`;
  } else if(selectedCourse==='energy') {
    root.innerHTML=`
      <div class="course-breadcrumb"><button type="button" data-open-course="dashboard">Dashboard</button><span>›</span><strong>Energy Issues</strong></div>
      <section class="course-section course-single" aria-labelledby="energy-title"><div class="course-heading"><div><div class="eyebrow">COURSE 02 · ENERGY &amp; ENVIRONMENT</div><h2 id="energy-title">Energy Issues <span class="course-heading-icon">⚡</span></h2><p>Renewable energy · Environment · Energy conversion · Power systems</p></div><span class="course-count">${energySources.length} exams · ${energyQuestions.length} questions</span></div>
      <div class="section-title course-exam-heading"><h3>Energy Issues exams</h3><span>${energyPapers.length} papers · ${energyQuestions.length} questions</span></div>
      <div class="exam-grid">${energyPapers.map(ex=>courseCard(ex,'digital')).join('')}</div></section>`;
  } else if(selectedCourse==='circuits') {
    root.innerHTML=`
      <div class="course-breadcrumb"><button type="button" data-open-course="dashboard">Dashboard</button><span>›</span><strong>Circuits 1</strong></div>
      <section class="course-section course-single" aria-labelledby="circuits-title"><div class="course-heading"><div><div class="eyebrow">COURSE 03 · ELECTRICAL CIRCUITS</div><h2 id="circuits-title">Circuits 1 <span class="course-heading-icon">⌁</span></h2><p>DC &amp; AC networks · Mesh &amp; nodal analysis · Magnetics · Three-phase systems</p></div><span class="course-count">${circuitSources.length} exams · ${circuitQuestions.length} questions</span></div>
      <div class="section-title course-exam-heading"><h3>Circuits 1 exams</h3><span>${circuitPapers.length} papers · ${circuitQuestions.length} questions</span></div>
      <div class="exam-grid">${circuitPapers.map(ex=>courseCard(ex,'digital')).join('')}</div></section>`;
  } else if(selectedCourse==='thermo') {
    root.innerHTML=`
      <div class="course-breadcrumb"><button type="button" data-open-course="dashboard">Dashboard</button><span>›</span><strong>Thermo &amp; Fluids</strong></div>
      <section class="course-section course-single" aria-labelledby="thermo-title"><div class="course-heading"><div><div class="eyebrow">COURSE 04 · THERMODYNAMICS &amp; FLUID MECHANICS</div><h2 id="thermo-title">Thermo &amp; Fluids <span class="course-heading-icon">♨</span></h2><p>Heat &amp; work · Rankine and Carnot cycles · Viscosity · Manometers · Momentum</p></div><span class="course-count">${thermoSources.length} exams · ${thermoQuestions.length} questions</span></div>
      <div class="section-title course-exam-heading"><h3>Thermo &amp; Fluids exams</h3><span>${thermoPapers.length} papers · ${thermoQuestions.length} questions</span></div>
      <div class="exam-grid">${thermoPapers.map(ex=>courseCard(ex,'digital')).join('')}</div></section>`;
  } else if(selectedCourse==='materials') {
    root.innerHTML=`
      <div class="course-breadcrumb"><button type="button" data-open-course="dashboard">Dashboard</button><span>›</span><strong>Electrical Materials</strong></div>
      <section class="course-section course-single" aria-labelledby="materials-title"><div class="course-heading"><div><div class="eyebrow">COURSE 05 · ELECTRICAL MATERIALS</div><h2 id="materials-title">Electrical Materials <span class="course-heading-icon">⬡</span></h2><p>Conductors · Carrier transport · Semiconductors · Magnetism · Dielectrics</p></div><span class="course-count">${materialsSources.length} exams · ${materialsQuestions.length} questions</span></div>
      <div class="section-title course-exam-heading"><h3>Electrical Materials exams</h3><span>${materialsPapers.length} papers · ${materialsQuestions.length} questions</span></div>
      <div class="exam-grid">${materialsPapers.map(ex=>courseCard(ex,'digital')).join('')}</div></section>`;
  } else if(selectedCourse==='electronics') {
    root.innerHTML=`
      <div class="course-breadcrumb"><button type="button" data-open-course="dashboard">Dashboard</button><span>›</span><strong>Electronics</strong></div>
      <section class="course-section course-single" aria-labelledby="electronics-title"><div class="course-heading"><div><div class="eyebrow">COURSE 06 · ELECTRONICS</div><h2 id="electronics-title">Electronics <span class="course-heading-icon">◉</span></h2><p>Diodes &amp; rectifiers · Zener regulators · BJT bias &amp; amplifiers · JFET &amp; MOSFET</p></div><span class="course-count">${electronicsSources.length} exams · ${electronicsQuestions.length} questions</span></div>
      <div class="section-title course-exam-heading"><h3>Electronics exams</h3><span>${electronicsPapers.length} papers · ${electronicsQuestions.length} questions</span></div>
      <div class="exam-grid">${electronicsPapers.map(ex=>courseCard(ex,'digital')).join('')}</div></section>`;
  }
  setSidebarActive();
  attach('[data-open-course]',e=>navigateCourse(e.currentTarget.dataset.openCourse));
  attach('[data-part]',e=>{const next=e.currentTarget.dataset.part;if(selectedPart!==next){selectedPart=next;home();saveRoute();}});
  attach('[data-start]',e=>{const id=e.currentTarget.dataset.start,saved=read(id);if(saved?.submitted){attempt=saved;currentExam=id;renderResult();saveRoute();}else if(isActive(saved))resume(id,saved);else openTimerSettings(id,'new');});
}

// New attempts start with a configurable timer, and existing attempts retain their deadline.
function createAttempt(exam,durationMs) {
  clearInterval(timerInterval);
  const stamp=Date.now(),order=examQ(exam).map(q=>q.id),perms=Object.fromEntries(order.map(id=>[id,shuffle(hash(id+'_'+stamp),4)]));
  attempt={exam,createdAt:stamp,deadline:durationMs==null?null:stamp+durationMs,durationMs,submitted:null,answers:{},order,perms,pageSize:initialPageSize(order.length)};
  currentExam=exam; if(isMathExam(EXAMS.find(e=>e.id===exam)?.paperId)) selectedPart=['D','S','F'].includes(EXAMS.find(e=>e.id===exam)?.partId)?EXAMS.find(e=>e.id===exam).partId:selectedPart; atIndex=0; reviewFilter='all'; store();
  enterExam();
}
function resume(exam,saved) {
  clearInterval(timerInterval); attempt=saved; currentExam=exam; if(isMathExam(EXAMS.find(e=>e.id===exam)?.paperId)) selectedPart=['D','S','F'].includes(EXAMS.find(e=>e.id===exam)?.partId)?EXAMS.find(e=>e.id===exam).partId:selectedPart; atIndex=0; reviewFilter='all';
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
  return exam && String(exam).startsWith('ENERGYMID26M2') ? 30 * 60 * 1000 : DEFAULT_DURATION;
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

// Standalone vector-based redraws of the energy diagrams.
// These are DOM-created SVG strings, not source-page images.
function drawEnergyDiagram(kind) {
  const stroke='#8ac8d9', accent='#7ab56e', warm='#e4ac5f', ink='#a4b4c8';
  const pre=`<svg class="diagram energy-svg" viewBox="0 0 640 350" width="640" height="350" role="img" aria-label="Digitally recreated ${kind.replaceAll('-', ' ')} system diagram"><defs><marker id="arrow-energy-${kind}" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0 0 L8 3 L0 6" fill="none" stroke="${ink}" stroke-width="1.5"/></marker></defs>`;
  const box=(x,y,w,h,s,n='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="11" fill="#57a5c51b" stroke="${stroke}" stroke-width="2"/><text x="${x+w/2}" y="${y+h/2-2}" fill="currentColor" font-size="15" font-weight="650" text-anchor="middle">${s}</text>${n?`<circle cx="${x+13}" cy="${y+12}" r="11" fill="${warm}"/><text x="${x+13}" y="${y+17}" text-anchor="middle" font-size="14" font-weight="700" fill="#262a38">${n}</text>`:''}`;
  const line=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1} L${x2} ${y2}" fill="none" stroke="${ink}" stroke-width="2.5" marker-end="url(#arrow-energy-${kind})"/>`;
  const lbl=(x,y,v)=>`<text x="${x}" y="${y}" font-size="13" fill="currentColor">${v}</text>`;
  let content='',caption='Digital reconstruction of an energy system diagram.';
  if(kind==='powertrain'){
   content=box(155,125,115,88,'Prime mover',2)+box(370,125,127,88,'Alternator',3)+line(90,165,150,165)+line(270,169,366,169)+line(435,125,435,67)+lbl(60,143,'Primary input')+lbl(416,51,'R · Y · B  AC')+`<circle cx="90" cy="165" r="14" fill="${warm}"/>`+lbl(85,170,'1')+lbl(250,266,'Shaft coupling →');
   caption='Prime mover → alternator: three-phase AC generation. Labels 1, 2 and 3 match the source figure.';
  } else if(kind==='standalone-pv'){
   content=box(204,35,162,70,'Solar PV module',2)+box(208,150,151,66,'Charge controller')+box(208,260,151,65,'Battery',3)+box(20,150,154,75,'Inverter',1)+box(432,155,171,64,'DC loads')+box(19,259,153,65,'AC loads')+line(284,105,284,146)+line(208,183,177,183)+line(86,225,86,255)+line(284,216,284,256)+line(359,182,427,182)+lbl(402,91,'DC generated by solar cell');
   caption='Off-grid photovoltaic system. Component 1: inverter; 2: PV module; 3: battery.';
  } else if(kind==='hydro'){
   content=`<path d="M30 153 H230 V100 H350 V265 H30Z" fill="#6d95b52a" stroke="${stroke}" stroke-width="3"/><path d="M225 95 V285" stroke="${warm}" stroke-width="8"/>`+lbl(53,130,'Reservoir / dam ②')+`<path d="M225 218 L340 275" stroke="${stroke}" stroke-width="11" fill="none"/>`+lbl(232,236,'④ Penstock')+box(341,238,110,64,'Turbine',1)+box(486,238,135,64,'Generator',3)+line(451,271,482,271)+line(558,235,558,128)+lbl(478,106,'Transformer &amp; grid')+lbl(40,306,'Hydraulic head drives the turbine');
   caption='Hydropower: dam/reservoir 2, penstock 4, turbine 1, generator 3.';
  } else if(kind==='grid-pv'){
   content=`<g transform="translate(50 25) rotate(-10 70 40)"><rect width="128" height="82" fill="#17425e" stroke="${stroke}" stroke-width="3"/><path d="M0 27 H128 M0 54 H128 M32 0 V82 M64 0 V82 M96 0 V82" stroke="#85c1cc" stroke-width="2"/></g>`+lbl(45,129,'PV module')+box(225,38,135,72,'DC controller',1)+box(416,38,142,72,'Inverter',4)+box(416,225,141,64,'Grid meter',5)+box(213,225,147,64,'AC loads',2)+line(170,76,217,76)+line(360,76,412,76)+line(483,114,483,219)+line(410,255,360,255)+lbl(558,192,'Grid');
   caption='Grid-connected PV. Source components 1 (DC-side converter), 2 (AC loads), 4 (inverter), 5 (meter).';
  } else if(kind==='geothermal'){
   content=`<rect x="38" y="194" width="570" height="132" fill="#cc865e20" stroke="#d4ac8c" stroke-width="2"/><path d="M38 195 H608" stroke="${stroke}" stroke-dasharray="8 6" stroke-width="3"/>`+box(185,50,147,65,'Turbine · gen.',3)+box(421,51,155,66,'Condenser',4)+line(330,86,414,86)+`<path d="M89 268 V111 H185" fill="none" stroke="${warm}" stroke-width="8"/>`+`<path d="M498 115 V267" fill="none" stroke="${stroke}" stroke-width="8"/>`+lbl(54,292,'1')+lbl(107,96,'2 · Steam')+lbl(515,291,'5 · Reinjection')+lbl(44,346,'Hot geothermal reservoir')+`<path d="M30 320 Q75 290 140 320 T260 318 T390 318 T540 320" fill="none" stroke="${warm}" stroke-width="3"/>`;
   caption='Geothermal steam plant: hot-fluid well 1, steam 2, turbine/generator 3, condenser 4 and reinjection 5.';
  } else return '';
  return pre+content+'</svg><div class="diagramlabel">'+caption+' • Digitally redrawn, not a source screenshot.</div>';
}

function addDigitalDiagram(container,q){
  if(!q.diagram) return;
  const figure=document.createElement('div');figure.className='digital-diagram';
  figure.innerHTML=q.part===CIRCUIT_PART?(window.NORMALONE_CIRCUIT_DIAGRAMS?.[q.diagram]||'<div class=\"diagramlabel\">Digital circuit diagram unavailable</div>'):q.part===THERMO_PART?(window.NORMALONE_THERMO_DIAGRAMS?.[q.diagram]||'No digital diagram available'):q.part===MATERIALS_PART?(window.NORMALONE_MATERIALS_DIAGRAMS?.[q.diagram]||'Digital materials diagram unavailable'):q.part===ELECTRONICS_PART?(window.NORMALONE_ELECTRONICS_DIAGRAMS?.[q.diagram]||'Digital electronics diagram unavailable'):q.diagram==='polar'?drawPolar():q.diagram==='helix'?drawHelix():q.part===ENERGY_PART?drawEnergyDiagram(q.diagram):drawLectureDiagram(q.diagram);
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
  view='exam'; setSidebarActive();
  const e=EXAMS.find(x=>x.id===currentExam),p=getPageInfo();
  if(!p.questions.length){home();return;}
  const answered=p.questions.filter(q=>getMarked(q)!==null).length;
  root.innerHTML=`
    <div class="exam-banner exam-banner--sticky" role="region" aria-label="Exam navigation and persistent countdown"><div class="crumb"><button id="backHome">← Exams</button><span class="exam-banner-examname"> / ${esc(e.name)}</span></div><div class="timer-controls"><button id="editTimer" class="btn outline edit-timer" title="Change the remaining time">⚙ Change timer</button><div class="timer" id="timerBox"><div><span class="timer-label">${attempt.deadline==null?'PRACTICE MODE':'TIME LEFT'}</span><span id="clock">${attempt.deadline==null?'UNTIMED':fmtTime(attempt.deadline-Date.now())}</span></div><span>◷</span></div></div></div>
    <div class="exam-head"><div><div class="eyebrow">${e.partId==='D'?'PART 01 / DIFFERENTIAL EQUATIONS':e.partId==='S'?'PART 02 / SEVERAL VARIABLES':e.partId==='E'?'ENERGY ISSUES / ENVIRONMENT':e.partId==='T'?'THERMODYNAMICS &amp; FLUID MECHANICS':e.partId==='M'?'ELECTRICAL MATERIALS / PROPERTIES':e.partId==='X'?'ELECTRONICS / SEMICONDUCTOR DEVICES':'DIGITAL EXAM / ALL INCLUDED QUESTIONS'}</div><h1>${esc(e.name)}</h1><p>Choose your answers, copy a question, or change your page layout. Your score stays hidden until submission.</p></div><div class="small-tag" id="answeredCounter">${answered} / ${p.questions.length} answered</div></div>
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
  if(!attempt) return;view='results';clearInterval(timerInterval);setSidebarActive();
  const qs=attempt.order.map(id=>Q.find(q=>q.id===id)).filter(Boolean),total=qs.length;
  const correct=qs.filter(q=>getMarked(q)===q.answer).length,blank=qs.filter(q=>getMarked(q)===null).length,wrong=total-correct-blank,pct=Math.round(correct/total*100);
  const e=EXAMS.find(x=>x.id===attempt.exam),elapsed=Math.max(0,attempt.submitted.at-attempt.createdAt);
  root.innerHTML=`<div class="exam-banner"><div class="crumb"><button id="backHome">← Course exams</button> / Exam results</div><span class="small-tag">Completed in ${fmtTime(elapsed)}</span></div><div class="eyebrow">YOUR ${e.partId==='D'?'DIFFERENTIAL':e.partId==='S'?'SEVERAL':e.partId==='E'?'ENERGY':e.partId==='C'?'CIRCUITS':e.partId==='T'?'THERMO':e.partId==='M'?'MATERIALS':e.partId==='X'?'ELECTRONICS':'DIGITAL'} EXAM REPORT</div><div class="score-hero"><div class="score-ring" style="--p:${pct}%"><div class="score-number">${pct}%<small>FINAL SCORE</small></div></div><div class="result-info"><h1>${esc(e.name)}</h1><p>${attempt.submitted.auto?'Time expired — the exam was submitted automatically.':'You submitted your exam.'} Answers are checked using the digital grading key, not handwritten markings.</p><div class="stat-row"><div class="stat good"><b>${correct}</b>Correct</div><div class="stat bad"><b>${wrong}</b>Wrong</div><div class="stat"><b>${blank}</b>Unanswered</div><div class="stat"><b>${total}</b>Total</div></div></div></div><div class="result-actions"><button class="btn secondary" id="backDash">← Course exams</button><button class="btn primary" id="tryAgain">Start fresh attempt ↻</button></div><div class="section-title"><h2>Answer review</h2><span>Every answer includes its reasoning</span></div><div class="filterrow">${[['all','All'],['correct','Correct'],['wrong','Wrong'],['empty','Unanswered']].map(([v,label])=>`<button class="filter ${reviewFilter===v?'active':''}" data-filter="${v}">${label}</button>`).join('')}</div><div id="reviewGrid" class="review-grid"></div>`;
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
$('#brand').onclick=e=>{e.preventDefault();navigateCourse('dashboard');};
$('#siteBack').onclick=goBack;
$('#sidebarToggle').onclick=()=>toggleSidebar(!document.body.classList.contains('sidebar-open'));
$('#sidebarClose').onclick=()=>toggleSidebar(false);
$('#sidebarBackdrop').onclick=()=>toggleSidebar(false);
attach('[data-site-section]',e=>navigateCourse(e.currentTarget.dataset.siteSection));
window.addEventListener('keydown',e=>{if(e.key==='Escape')toggleSidebar(false);});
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
