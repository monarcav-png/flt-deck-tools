/* Night mode */
(function(){var h=document.documentElement,b=document.getElementById('nm'),K='fjet_night';
function set(on){h.classList.toggle('night',on);b.textContent=on?'NIGHT ●':'NIGHT ○';b.setAttribute('aria-pressed',on?'true':'false')}
var on=false;try{on=localStorage.getItem(K)==='1'}catch(e){}
set(on);
b.addEventListener('click',function(){on=!on;set(on);try{localStorage.setItem(K,on?'1':'0')}catch(e){}});})();

/* Fuel jettison main */
(function(){
var K='fjet_v2',$=function(i){return document.getElementById(i)};
var L=['223.1','251.2','260.8','264.4','c'],T=['777-200LR','777-300ER','777F','777-300ERSF','Custom'];
var S={zfw:'',ml:1,cm:'',mode:'trip',tf:''};
try{var l=JSON.parse(localStorage.getItem(K)||'null');if(l)for(var k in l)if(k in S)S[k]=l[k];}catch(e){}
if(typeof S.ml!=='number'||S.ml<0||S.ml>4)S.ml=1;
function save(){try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
function num(v){var n=parseFloat(v);return isNaN(n)?null:n}
function f1(v){return v.toFixed(1)}
function bind(id,mn){mn=mn||3;
  var e=$(id);e.value=S[id];
  e.addEventListener('pointerdown',function(ev){ev.stopPropagation();if(e.value!==''){e.value='';e._a=false;S[id]='';calc();save();}});
  e.addEventListener('click',function(ev){ev.stopPropagation()});
  e.addEventListener('input',function(){
    var raw=e.value,d=(raw.match(/\./g)||[]).length;
    if(d===0||(e._a&&d===1)){var g=raw.replace(/[^0-9]/g,'').slice(0,4);
      if(g.length>=mn){e.value=g.slice(0,-1)+'.'+g.slice(-1);e._a=true}else{e.value=g;e._a=false}}
    else e._a=false;
    S[id]=e.value;calc();save();});
}
bind('zfw');bind('cm');bind('tf',2);
$('mlb').addEventListener('click',function(){S.ml=(S.ml+1)%L.length;paint();calc();save();});
$('mode').addEventListener('click',function(){S.mode=S.mode==='trip'?'ldn':'trip';paint();calc();save();});
function paint(){
  var c=L[S.ml]==='c';
  $('mlv').classList.toggle('hide',c);$('cm').classList.toggle('hide',!c);
  $('mlv').textContent=c?'':L[S.ml];$('mlt').textContent=T[S.ml];
  $('modeT').textContent=S.mode==='trip'?'TRIP':'LDN';
  $('ftrRow').classList.toggle('hide',S.mode!=='trip');
}
var jOpen=false;
function calc(){
  var zfw=num(S.zfw),ml=L[S.ml]==='c'?num(S.cm):parseFloat(L[S.ml]),tf=num(S.tf);
  var mlf=(ml!==null&&zfw!==null)?ml-zfw:null;
  var ftr=(mlf!==null&&tf!==null)?mlf+tf:null;
  var lw=null;
  if(S.mode==='trip')lw=(zfw!==null&&ftr!==null&&tf!==null)?(zfw+ftr)-tf:null;
  else lw=(zfw!==null&&tf!==null)?zfw+tf:null;
  $('mlf').textContent=mlf===null?'—':f1(mlf);
  $('lw').textContent=lw===null?'—':f1(lw);
  $('ftr').textContent=ftr===null?'—':f1(ftr);
  var tot=window.__fuel?window.__fuel.total:null,q=null;
  var hasT=(tot!==null&&tot!==undefined&&!isNaN(tot));
  if(S.mode==='trip')q=hasT?(ftr!==null?tot-ftr:(mlf!==null?tot-mlf:null)):null;
  else q=(lw!==null&&ml!==null)?lw-ml:((hasT&&mlf!==null)?tot-mlf:null);
  var jr=$('jtRow');
  if(q===null||isNaN(q)){jr.classList.add('hide')}
  else{jr.classList.remove('hide');
    if(q>0.05){var cT=(window.__fuel&&window.__fuel.C>0)?window.__fuel.C:0;var min=Math.max(1,Math.round(Math.min(q,cT)/2.4+Math.max(q-cT,0)/1.4));jr.innerHTML='<div class="jh"><i class="bk">[]</i> FUEL JETTISON</div><div class="jd'+(jOpen?'':' hide')+'"><b>'+f1(q)+' T</b> <b>≈ '+min+' MIN</b></div>'}
    else{jr.classList.add('hide')}}
 if(window.__qSync)window.__qSync();
}
window.addEventListener('fuelchange',calc);
$('jtRow').addEventListener('click',function(){jOpen=!jOpen;calc()});
paint();calc();
})();

/* Fuel quantity panel */
(function(){var K='fjet_qty2',MAX=31.3,$=function(i){return document.getElementById(i)},e=$('qT'),T='',O=null,A=false;
try{T=localStorage.getItem(K)||''}catch(x){}
function fmt(v){return v.toFixed(1)}
function render(){var t=parseFloat(T),d=(O!==null)?O:t,L,C,R;
 if(isNaN(d)){$('qL').textContent=$('qC').textContent=$('qR').textContent='0.0';return}
 if(d<=2*MAX){L=R=d/2;C=0}else{L=R=MAX;C=d-2*MAX}
 $('qL').textContent=fmt(L);$('qC').textContent=fmt(C);$('qR').textContent=fmt(R);
 if(O!==null)e.value=fmt(O);}
function show(){var t=parseFloat(T);
 if(isNaN(t)){window.__fuel=null}else{var L,C,R;if(t<=2*MAX){L=R=t/2;C=0}else{L=R=MAX;C=t-2*MAX}window.__fuel={total:t,L:L,C:C,R:R}}
 render();window.dispatchEvent(new Event('fuelchange'));}
e.value=T;show();
e.addEventListener('pointerdown',function(){if(e.value!==''){e.value='';e._a=false;T='';O=null;A=false;show();try{localStorage.setItem(K,T)}catch(x){}}});
e.addEventListener('input',function(){O=null;A=false;var raw=e.value,d=(raw.match(/\./g)||[]).length;
 if(d===0||(e._a&&d===1)){var g=raw.replace(/[^0-9]/g,'').slice(0,4);if(g.length>=2){e.value=g.slice(0,-1)+'.'+g.slice(-1);e._a=true}else{e.value=g;e._a=false}}else e._a=false;
 T=e.value;show();try{localStorage.setItem(K,T)}catch(x){}});
/* Ldn fuel (Ldn mode) or Fuel to Remain (Trip mode) -> panel shows it; typed start total stays stored for the jettison calc */
var tf=$('tf'),md=$('mode');
function target(){var v=($('modeT').textContent==='LDN')?parseFloat(tf.value):parseFloat($('ftr').textContent);return isNaN(v)?null:v}
function sync(){if(!A){render();return}var t=target();if(t===null){O=null;e.value=T}else O=t;render()}
window.__qSync=sync;
tf.addEventListener('input',function(){A=tf.value!=='';sync()});
md.addEventListener('click',function(){sync()});
})();

/* Maneuver speeds */
(function(){var e=document.getElementById('r30'),K='fjet_r30',bs=document.querySelectorAll('.man b');
function paint(){var v=parseInt(e.value,10);for(var i=0;i<bs.length;i++)bs[i].textContent=isNaN(v)?'—':Math.round(v+parseFloat(bs[i].getAttribute('data-o')))}
try{e.value=localStorage.getItem(K)||''}catch(x){}
e.addEventListener('pointerdown',function(){if(e.value!==''){e.value='';paint();try{localStorage.setItem(K,'')}catch(x){}}});
e.addEventListener('input',function(){e.value=e.value.replace(/[^0-9]/g,'').slice(0,3);paint();try{localStorage.setItem(K,e.value)}catch(x){}});
paint();})();

/* Runway condition: tap Cond. (OPT) to highlight footnotes */
(function(){var P=document.getElementById('pgR');if(!P)return;var notes=[].slice.call(P.querySelectorAll('.rwn[data-n]')),det=P.querySelector('details'),cur=null;
[].slice.call(P.querySelectorAll('tbody tr')).forEach(function(tr){var c=tr.cells[2];if(!c)return;
c.addEventListener('click',function(){var on=cur!==tr;cur=on?tr:null;notes.forEach(function(n){n.classList.remove('hl')});
if(!on)return;var ns={};[].slice.call(tr.querySelectorAll('sup')).forEach(function(u){var td=u.closest('td');if(td!==tr.cells[1]&&td!==tr.cells[3])return;ns[u.textContent.trim().length]=1});
notes.forEach(function(n){if(ns[n.getAttribute('data-n')])n.classList.add('hl')});
if(det&&Object.keys(ns).length)det.open=true})})})();

/* PBN equipment: tap a row to highlight footnotes */
(function(){var P=document.getElementById('pgP');if(!P)return;
var rows=[].slice.call(P.querySelectorAll('tbody tr')),notes=[].slice.call(P.querySelectorAll('.rwn[data-n]')),det=P.querySelector('details');
function sel(tr){var on=!tr.classList.contains('sel');rows.forEach(function(r){r.classList.remove('sel')});notes.forEach(function(n){n.classList.remove('hl')});
if(!on)return;tr.classList.add('sel');var last=tr.cells[tr.cells.length-1],ns={};
[].slice.call(last.querySelectorAll('sup')).forEach(function(u){ns[u.textContent.trim().length]=1});
notes.forEach(function(n){if(ns[n.getAttribute('data-n')])n.classList.add('hl')});
if(det&&Object.keys(ns).length)det.open=true}
rows.forEach(function(tr){tr.addEventListener('click',function(){sel(tr)})})})();

/* Aircraft dimensions */
(function(){var B=document.getElementById('dBody'),V=document.getElementById('dImg'),W=document.getElementById('dSw'),T=document.getElementById('dSwT');if(!B||!V||!W)return;
var G=[{t:'777-200LR / 777F',img:'dim0.png',x:'<tr><td>777F height</td><td class="v">62 ft 4 in</td><td class="v">18.99 m</td></tr>',pav:['157.4 ft','48.0 m']},{t:'777-300ER / 300ERSF',img:'dim1.png',x:'',pav:['185.5 ft','56.5 m']}];
var i=0;try{i=parseInt(localStorage.getItem('fjet_dim'))===1?1:0}catch(e){}
function draw(){var g=G[i];T.textContent=g.t;V.src=g.img;B.innerHTML=g.x+'<tr class="hd"><td colspan="3">Turning radius</td></tr><tr><td>Min. pavement width, 180° turn</td><td class="v">'+g.pav[0]+'</td><td class="v">'+g.pav[1]+'</td></tr>';try{localStorage.setItem('fjet_dim',String(i))}catch(e){}}
W.addEventListener('click',function(){i=1-i;draw()});draw()})();

/* Non-normal announcements */
(function(){var h=document.getElementById('nnOx'),q=document.getElementById('nnOxQ');if(h&&q){var st=0;var T=['If oxygen is still required:','If oxygen is no longer required:'],Q=['“You must remain seated and continue to wear your oxygen masks. Cabin Crew may move in the cabin using portable oxygen.”','“You must remain seated. Oxygen is no longer required and you may remove your oxygen masks. Cabin Crew may move in the cabin.”'];h.addEventListener('click',function(){st=1-st;h.textContent=T[st];q.textContent=Q[st]})}
var h2=document.getElementById('nnBomb'),q2=document.getElementById('nnBombQ');if(h2&&q2){var s2=0;var T2=['Red Warning &ndash; Aircraft at the Gate','Red Warning &ndash; During Aircraft Taxi','Red Warning In-Flight'],Q2=['&ldquo;This is the Captain, Ladies and Gentlemen, we have been advised of a security threat to one of our aircraft. This will mean that this aircraft must be searched. You will have to disembark and take all personal belongings with you. Please follow the instructions of the cabin crew.&rdquo;','&ldquo;This is the Captain. Ladies and Gentlemen, we have received a message that a threat has been made against one of our aircraft. Airlines receive many such threats. However, we intend to take all possible precautions, therefore you will have to disembark. Please follow the instruction of the cabin crew.&rdquo;','&ldquo;This is the Captain, Ladies and Gentlemen, we have received a message that a threat has been made against one of our aircraft. Airlines receive many such threats. However, we intend to take all possible precautions therefore we will be landing at <i>[&nbsp;&nbsp;&nbsp;&nbsp;]</i> airport in <i>[&nbsp;&nbsp;&nbsp;&nbsp;]</i> minutes. Once we have stopped I will talk to you again. In the meantime, please follow the cabin crew&rsquo;s instructions&rdquo;'];h2.addEventListener('click',function(){s2=(s2+1)%3;h2.innerHTML=T2[s2];q2.innerHTML=Q2[s2]})}})();

/* RVR conversion: tap a cell to highlight its RVR / SM / M group */
(function(){var P=document.getElementById('uTbl');if(!P)return;P.addEventListener('click',function(e){var td=e.target.closest('tbody td');if(!td)return;var tr=td.parentNode,i=td.cellIndex,a=i<3?0:3,on=td.classList.contains('sel');[].forEach.call(P.querySelectorAll('td.sel'),function(c){c.classList.remove('sel')});if(!on)for(var k=a;k<a+3;k++)tr.cells[k].classList.add('sel')})})();

/* EICAS malfunction flow */
(function(){var host=document.getElementById('mfHost');if(!host)return;
function init(){var S=document.getElementById('melSvg');if(!S)return;var A={},R={};
function walk(){var L={};var g=function(x){L[x]=1};
if(A.d1==null)return L;g('e0');g('eic');g('ver');
if(A.d1===1){g('d1y');g('cont');return L}
g('d1n');g('q2');if(A.d2==null)return L;
if(A.d2===0){g('d2y');g('cont');return L}
g('d2n');g('disp');if(A.d3==null)return L;
if(A.d3===0){g('d3n');g('eng');return L}
g('d3y');g('maint');if(A.d4==null)return L;
if(A.d4===0){g('d4m');g('eng');return L}
if(A.d4===1){g('d4c');g('mcd');g('oc');g('cont');return L}
g('d4n');g('no');g('on');g('cont');return L}
function prune(){if(A.d1==null||A.d1===1){delete A.d2}
if(A.d2==null||A.d2===0){delete A.d3}
if(A.d3==null||A.d3===0){delete A.d4}
if(A.d1==null)delete A.d2}
function draw(){prune();prune();prune();var L=walk(),any=Object.keys(L).length>0;
[].forEach.call(S.querySelectorAll('.mb'),function(e){var on=!!L[e.getAttribute('data-id')];e.classList.toggle('lit',on);e.classList.toggle('dim',any&&!on)});
[].forEach.call(S.querySelectorAll('.eb'),function(e){var on=!!L[e.getAttribute('data-id')];e.style.opacity=any&&!on?.25:1});
[].forEach.call(S.querySelectorAll('.eo'),function(e){e.style.display=L[e.getAttribute('data-id')]?'':'none'});
[].forEach.call(S.querySelectorAll('.lb'),function(e){var d=e.getAttribute('data-d'),i=+e.getAttribute('data-i');var on=A[d]===i;e.classList.toggle('on',on);
var vis=(d==='d1')||(d==='d2'&&A.d1===0)||(d==='d3'&&A.d2===1)||(d==='d4'&&A.d3===1);
e.style.opacity=(any&&!vis&&A[d]==null)?.3:1})}
S.addEventListener('click',function(e){var bx=e.target.closest('.mb');if(bx&&!e.target.closest('.lb')){var id=bx.getAttribute('data-id');R[id]=!R[id];bx.classList.toggle('read',R[id]);return}var t=e.target.closest('.lb');if(!t)return;var d=t.getAttribute('data-d'),i=+t.getAttribute('data-i');
var vis=(d==='d1')||(d==='d2'&&A.d1===0)||(d==='d3'&&A.d2===1)||(d==='d4'&&A.d3===1);if(!vis)return;
if(A[d]===i)delete A[d];else A[d]=i;draw()});
document.getElementById('melReset').addEventListener('click',function(){A={};R={};[].forEach.call(S.querySelectorAll('.mb.read'),function(e){e.classList.remove('read')});draw()});
draw()}
fetch('mflow.svg').then(function(r){return r.text()}).then(function(t){host.innerHTML=t;init()}).catch(function(){host.textContent='Flow chart could not be loaded.'})})();

/* Tabs: five on the right, two on the left */
(function(){var T=[{n:'JETT',c:'#D9A441'},{n:'RWY COND',c:'#4CAF6D'},{n:'PBN EQUIP',c:'#3C9A9A'},{n:'A/C DIM',c:'#5E7CA8'},{n:'USA',c:'#7C8CA8'}];
var nav=document.getElementById('tabs'),$=function(i){return document.getElementById(i)};
var pages=[document.querySelector('.stage'),$('pgR'),$('pgP'),$('pgD'),$('pgU'),$('pgN'),$('pgM'),$('pgF')];
var bs=[],cur=0,last=0;
function go(i){for(var k=0;k<pages.length;k++)pages[k].hidden=k!==i;
 for(k=0;k<bs.length;k++)bs[k].classList.toggle('on',k===i);
 $('tabN').classList.toggle('on',i===5);$('tabM').classList.toggle('on',i===6);$('tabF').classList.toggle('on',i===7);
 cur=i;if(i<5)last=i;try{localStorage.setItem('fjet_tab',String(i))}catch(e){}window.scrollTo(0,0)}
T.forEach(function(t,i){var b=document.createElement('button');b.type='button';b.className='tb';b.style.background=t.c;b.textContent=t.n;b.setAttribute('aria-label',t.n);b.addEventListener('click',function(){go(i)});nav.appendChild(b);bs.push(b)});
function side(id,label,aria,page){var b=document.createElement('button');b.type='button';b.id=id;b.textContent=label;b.setAttribute('aria-label',aria);b.addEventListener('click',function(){go(cur===page?last:page)});document.body.appendChild(b)}
side('tabN','NON NORMAL','Non-normal announcements',5);
side('tabM','MALF FLOW','Malfunction flow',6);
side('tabF','FUEL LEAK','Fuel leak management',7);
var s=0;try{s=parseInt(localStorage.getItem('fjet_tab'))||0}catch(e){}if(s<0||s>4)s=0;go(s)})();

/* Fuel leak management */
(function(){
var $=function(i){return document.getElementById('fl-'+i)};
var STORAGE_KEY="fjet_fleak";
var localDB={get:async function(k){try{var r=localStorage.getItem(k);return r?{key:k,value:r}:null}catch(e){return null}},set:async function(k,v){try{localStorage.setItem(k,v);return{key:k,value:v}}catch(e){return null}}};
// ---------- State ----------
const state = {
  time1h:null, time1m:null, r1qtyL:null, r1qtyC:null, r1qtyR:null,
  time2h:null, time2m:null, r2qtyL:null, r2qtyC:null, r2qtyR:null,
  tz1h:null, tz1m:null, tz1tot:null, tz1cal:null,
  tz2h:null, tz2m:null, tz2tot:null, tz2cal:null
};

let saveTimeout;
function scheduleSave(){
  clearTimeout(saveTimeout);
  const statusEl = $('saveStatus');
  statusEl.textContent = "SAVING...";
  saveTimeout = setTimeout(async ()=>{
    const saved = await localDB.set(STORAGE_KEY, JSON.stringify(state));
    statusEl.textContent = saved ? "SAVED" : "SAVE FAILED";
    setTimeout(()=>{ if(statusEl.textContent==="SAVED") statusEl.textContent=""; }, 1200);
  }, 400);
}

function fmt(v, d=1){ return (v===null||v===undefined||isNaN(v)) ? "—" : v.toFixed(d); }
function toMinutes(h,m){
  if(h===null||h===undefined||m===null||m===undefined) return null;
  if(isNaN(h)||isNaN(m)) return null;
  if(h<0||h>23||m<0||m>59) return null;
  return h*60+m;
}
function elapsedMinutesRaw(h1,m1,h2,m2){
  const a = toMinutes(h1,m1), b = toMinutes(h2,m2);
  if(a===null || b===null) return null;
  return (b-a+1440)%1440;
}
function elapsedStr(h1,m1,h2,m2){
  const mins = elapsedMinutesRaw(h1,m1,h2,m2);
  if(mins===null) return '—';
  const h = Math.floor(mins/60), mm = mins%60;
  return `${String(h).padStart(2,'0')}:${String(mm).padStart(2,'0')}`;
}

// ---------- STEP 1: L/C/R Tank Check (Engine Fuel Leak) ----------
function renderReading(prefix){
  const l = state[prefix+'qtyL'], c = state[prefix+'qtyC'], r = state[prefix+'qtyR'];
  const total = (l!==null && c!==null && r!==null) ? l+c+r : null;
  const imbalance = (l!==null && r!==null) ? l-r : null;
  $(prefix+'qtyTotal').textContent = total===null ? '—' : fmt(total);
  const imbEl = $(prefix+'imbalance');
  imbEl.textContent = imbalance===null ? '—' : (imbalance>0?'+':'')+fmt(imbalance)+' t';

  const triEl = $(prefix+'triangle');
  if(triEl){
    if(imbalance===null || imbalance===0){
      triEl.className = 'low-tri hidden';
    }else if(imbalance<0){
      // L is lower than R — point left, toward L
      triEl.className = 'low-tri left';
    }else{
      // R is lower than L — point right, toward R
      triEl.className = 'low-tri right';
    }
  }

  const lMark = $(prefix+'Lmark');
  const rMark = $(prefix+'Rmark');
  if(lMark && rMark){
    if(imbalance===null || imbalance===0){
      lMark.className = 'low-tri-down hidden';
      rMark.className = 'low-tri-down hidden';
    }else if(imbalance<0){
      lMark.className = 'low-tri-down';
      rMark.className = 'low-tri-down hidden';
    }else{
      lMark.className = 'low-tri-down hidden';
      rMark.className = 'low-tri-down';
    }
  }
  return imbalance;
}

function recalcStep1(){
  const imb1 = renderReading('r1');
  const imb2 = renderReading('r2');

  $('lcImb1').textContent = imb1===null ? '—' : (imb1>0?'+':'')+fmt(imb1)+' t';
  $('lcImb2').textContent = imb2===null ? '—' : (imb2>0?'+':'')+fmt(imb2)+' t';

  const haveT1 = state.time1h!==null && state.time1m!==null;
  const haveT2 = state.time2h!==null && state.time2m!==null;
  const elapsedMin = (haveT1 && haveT2) ? elapsedMinutesRaw(state.time1h, state.time1m, state.time2h, state.time2m) : null;
  $('elapsed').textContent = (haveT1 && haveT2) ? elapsedStr(state.time1h, state.time1m, state.time2h, state.time2m) : '—';

  const delta = (imb1!==null && imb2!==null) ? imb2-imb1 : null;
  $('delta').textContent = delta===null ? '—' : fmt(delta)+' t';

  const statusEl = $('status');
  if(delta===null || elapsedMin===null || elapsedMin===0){
    statusEl.className = 'leak-status pending';
    statusEl.textContent = (elapsedMin===0) ? 'Need time between readings' : 'Awaiting both readings';
  }else if(elapsedMin<=30 && Math.abs(delta) >= 0.5){
    statusEl.className = 'leak-status confirmed';
    statusEl.textContent = 'ENGINE LEAK CONFIRMED';
  }else{
    statusEl.className = 'leak-status not-confirmed';
    statusEl.textContent = 'Not confirmed';
  }

  const step1Confirmed = statusEl.className.indexOf('confirmed')>=0 && statusEl.className.indexOf('not-confirmed')<0;
  $('step2Section').style.display = step1Confirmed ? 'block' : 'none';
  $('step2Locked').style.display = step1Confirmed ? 'none' : 'block';
}

// ---------- STEP 2: Totalizer vs Calculated (Main Tank Leak) ----------
function recalcStep2(){
  const disc1 = (state.tz1tot!==null && state.tz1cal!==null) ? state.tz1tot - state.tz1cal : null;
  const disc2 = (state.tz2tot!==null && state.tz2cal!==null) ? state.tz2tot - state.tz2cal : null;
  $('tz1disc').textContent = disc1===null ? '—' : (disc1>0?'+':'')+fmt(disc1)+' t';
  $('tz2disc').textContent = disc2===null ? '—' : (disc2>0?'+':'')+fmt(disc2)+' t';

  const haveT1 = state.tz1h!==null && state.tz1m!==null;
  const haveT2 = state.tz2h!==null && state.tz2m!==null;
  const elapsedMin = (haveT1 && haveT2) ? elapsedMinutesRaw(state.tz1h, state.tz1m, state.tz2h, state.tz2m) : null;
  $('tzElapsed').textContent = (haveT1 && haveT2) ? elapsedStr(state.tz1h, state.tz1m, state.tz2h, state.tz2m) : '—';

  const delta = (disc1!==null && disc2!==null) ? disc2-disc1 : null;
  $('tzDelta').textContent = delta===null ? '—' : fmt(delta)+' t';

  const statusEl = $('tzStatus');
  if(delta===null || elapsedMin===null || elapsedMin===0){
    statusEl.className = 'leak-status pending';
    statusEl.textContent = (elapsedMin===0) ? 'Need time between readings' : 'Awaiting both readings';
  }else if(elapsedMin<=30 && Math.abs(delta) >= 0.5){
    statusEl.className = 'leak-status confirmed';
    statusEl.textContent = 'MAIN TANK LEAK CONFIRMED';
  }else{
    statusEl.className = 'leak-status not-confirmed';
    statusEl.textContent = 'Not confirmed';
  }
}

// ---------- Wiring ----------
function wireTimeField(elId, stateKey, max, onChange){
  $(elId).addEventListener('input', (e)=>{
    let v = e.target.value === "" ? null : parseInt(e.target.value, 10);
    if(v!==null && (isNaN(v) || v<0 || v>max)) v = null;
    state[stateKey] = v;
    onChange(); scheduleSave();
  });
}

wireTimeField('time1h','time1h',23, recalcStep1);
wireTimeField('time1m','time1m',59, recalcStep1);
wireTimeField('time2h','time2h',23, recalcStep1);
wireTimeField('time2m','time2m',59, recalcStep1);
['r1qtyL','r1qtyC','r1qtyR','r2qtyL','r2qtyC','r2qtyR'].forEach(id=>{
  $(id).addEventListener('input', (e)=>{
    state[id] = e.target.value === "" ? null : parseFloat(e.target.value);
    recalcStep1(); scheduleSave();
  });
});
$('resetBtn').addEventListener('click', ()=>{
  Object.assign(state, {
    time1h:null, time1m:null, r1qtyL:null, r1qtyC:null, r1qtyR:null,
    time2h:null, time2m:null, r2qtyL:null, r2qtyC:null, r2qtyR:null
  });
  applyStep1ToUI();
  scheduleSave();
});

wireTimeField('tz1h','tz1h',23, recalcStep2);
wireTimeField('tz1m','tz1m',59, recalcStep2);
wireTimeField('tz2h','tz2h',23, recalcStep2);
wireTimeField('tz2m','tz2m',59, recalcStep2);
['tz1tot','tz1cal','tz2tot','tz2cal'].forEach(id=>{
  $(id).addEventListener('input', (e)=>{
    state[id] = e.target.value === "" ? null : parseFloat(e.target.value);
    recalcStep2(); scheduleSave();
  });
});
$('tzResetBtn').addEventListener('click', ()=>{
  Object.assign(state, {
    tz1h:null, tz1m:null, tz1tot:null, tz1cal:null,
    tz2h:null, tz2m:null, tz2tot:null, tz2cal:null
  });
  applyStep2ToUI();
  scheduleSave();
});

function applyStep1ToUI(){
  $('time1h').value = state.time1h===null ? '' : state.time1h;
  $('time1m').value = state.time1m===null ? '' : state.time1m;
  $('time2h').value = state.time2h===null ? '' : state.time2h;
  $('time2m').value = state.time2m===null ? '' : state.time2m;
  ['r1qtyL','r1qtyC','r1qtyR','r2qtyL','r2qtyC','r2qtyR'].forEach(id=>{
    $(id).value = state[id]===null ? '' : state[id];
  });
  recalcStep1();
}

function applyStep2ToUI(){
  $('tz1h').value = state.tz1h===null ? '' : state.tz1h;
  $('tz1m').value = state.tz1m===null ? '' : state.tz1m;
  $('tz2h').value = state.tz2h===null ? '' : state.tz2h;
  $('tz2m').value = state.tz2m===null ? '' : state.tz2m;
  ['tz1tot','tz1cal','tz2tot','tz2cal'].forEach(id=>{
    $(id).value = state[id]===null ? '' : state[id];
  });
  recalcStep2();
}

// ---------- Init ----------
async function loadState(){
  try{
    const result = await localDB.get(STORAGE_KEY);
    if(result && result.value){
      Object.assign(state, JSON.parse(result.value));
    }
  }catch(e){ /* start fresh */ }
  applyStep1ToUI();
  applyStep2ToUI();
}

loadState();

})();

