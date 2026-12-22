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

/* Fuel leak management (from Flight Tools iPad) */
(function(){
var K='fjet_fl2',S={};try{S=JSON.parse(localStorage.getItem(K)||'{}')||{};}catch(e){S={};}
function save(){try{localStorage.setItem(K,JSON.stringify(S));}catch(e){}}
var $=function(i){return document.getElementById(i);};
function num(v){var n=parseFloat(v);return(v===''||v==null||isNaN(n))?null:n;}
function f1(v){return v==null?'—':v.toFixed(1);}
function sg(v){return v==null?'—':(v>0?'+':'')+v.toFixed(1)+' t';}
function pT(v){var m=String(v||'').replace(/[^0-9]/g,'');if(m.length<3||m.length>4)return null;var h=+m.slice(0,m.length-2),mi=+m.slice(-2);if(h>23||mi>59)return null;return h*60+mi;}
function elap(a,b){var x=pT(S[a]),y=pT(S[b]);return(x==null||y==null)?null:(y-x+1440)%1440;}
function p2(n){return('0'+n).slice(-2);}
function es(m){return m==null?'—':('0'+Math.floor(m/60)).slice(-2)+':'+('0'+m%60).slice(-2);}
function inp(k,ph){return '<input type="number" step="0.1" inputmode="decimal" data-k="'+k+'" placeholder="'+(ph||'0.0')+'">';}
function trow(label,a){return '<div class="fl-tr"><label>'+label+' (UTC)</label><input class="fl-t" type="text" inputmode="numeric" maxlength="5" autocomplete="off" data-k="'+a+'" data-time="1" placeholder="HHMM"><button type="button" class="fl-now" data-now="'+a+'">Now</button></div>';}
function res(label,id){return '<div class="result"><span class="r-label">'+label+'</span><span class="r-value" id="'+id+'">—</span></div>';}
function eic3(n){return trow('Reading '+n+' time','t'+n)+'<div class="fl-eic"><div class="fl-fq"><b>FUEL QTY</b>'+
 '<div><i><span class="mk" id="mkL'+n+'"></span>L<span class="mk"></span></i>'+inp('r'+n+'L')+'</div><div><i>C</i>'+inp('r'+n+'C')+'</div><div><i><span class="mk"></span>R<span class="mk" id="mkR'+n+'"></span></i>'+inp('r'+n+'R')+'</div></div>'+
 '<div class="fl-tot"><em>TOTAL FUEL</em><strong id="tot'+n+'">—</strong><small>KGS X<br>1000</small></div></div>';}
var FMC="<div class=\"scr\"><div class=\"t h\" style=\"left:501px;transform:translateX(-50%);top:58px\">UAE348 PROGRESS 2/</div><div class=\"t s\" style=\"left:200px;top:98px\">H/WIND</div><div class=\"t s\" style=\"left:501px;transform:translateX(-50%);top:98px\">WIND</div><div class=\"t s\" style=\"right:166px;top:98px\">X/WIND</div><div class=\"t v\" style=\"left:200px;top:132px\">2<span class=\"u\">KT</span></div><div class=\"t v\" style=\"left:501px;transform:translateX(-50%);top:132px\">180`/30</div><div class=\"t v\" style=\"right:166px;top:132px\">R 28<span class=\"u\">KT</span></div><div class=\"t s\" style=\"left:200px;top:171px\">XTK ERROR</div><div class=\"t s\" style=\"right:166px;top:171px\">VTK ERROR</div><div class=\"t v\" style=\"left:172px;top:206px\">L 0.1<span class=\"u\">NM</span></div><div class=\"t v\" style=\"right:166px;top:206px\">+10<span class=\"u\">FT</span></div><div class=\"t s\" style=\"left:200px;top:246px\">TAS</div><div class=\"t s\" style=\"right:166px;top:246px\">SAT</div><div class=\"t v\" style=\"left:172px;top:276px\">420<span class=\"u\">KT</span></div><div class=\"t v\" style=\"right:166px;top:276px\">-25`<span class=\"u\">C</span></div><div class=\"t s\" style=\"left:200px;top:319px\">LEFT</div><div class=\"t s\" style=\"left:521px;transform:translateX(-50%);top:319px\">FUEL USED</div><div class=\"t s\" style=\"right:166px;top:319px\">RIGHT</div><div class=\"t v\" style=\"left:200px;top:352px\">0.0</div><div class=\"t s\" style=\"left:398px;top:352px\">TOT</div><div class=\"t v\" style=\"left:534px;top:352px\">0.0</div><div class=\"t v\" style=\"right:166px;top:352px\">0.0</div><div class=\"t s\" style=\"left:501px;transform:translateX(-50%);top:429px\">FUEL QTY</div><div class=\"t s\" style=\"left:172px;top:465px\">TOTALIZER</div><div class=\"t s\" style=\"right:166px;top:465px\">CALCULATED</div>@@A@@@@B@@</div>";
function eic2(n){return trow('Reading '+n+' time','z'+n)+'<div class="fl-fw"><div class="fl-fmc">'+FMC.replace('@@A@@','<input class="a" type="number" step="0.1" inputmode="decimal" data-k="z'+n+'tot" placeholder="0.0">').replace('@@B@@','<input class="b" type="number" step="0.1" inputmode="decimal" data-k="z'+n+'cal" placeholder="0.0">')+'</div></div>';}
$('flRoot').innerHTML=
 '<div class="card"><h2>Step 1 · Engine fuel leak</h2><div class="fl-two"><div class="fl-left">'+eic3(1)+'<div style="height:8px"></div>'+eic3(2)+'</div><div class="fl-right"><h2>Summary</h2>'+
 res('Reading 1 imbalance','imb1')+res('Reading 2 imbalance','imb2')+res('Elapsed','elapsed')+res('Δ Imbalance (L−R)','delta')+'<div class="fl-st" id="st1">Awaiting both readings</div><button class="fl-rst" id="rst1">Reset Step 1</button></div></div></div>'+
 '<div class="card"><h2>Step 2 · Main tank leak</h2><div class="fl-lock" id="lock2">Available once Step 1 confirms an engine fuel leak.</div>'+
 '<div id="sec2" style="display:none"><div class="fl-two"><div class="fl-left">'+eic2(1)+'<div style="height:8px"></div>'+eic2(2)+'</div><div class="fl-right"><h2>Summary</h2>'+res('Reading 1 discrepancy','disc1')+res('Reading 2 discrepancy','disc2')+res('Elapsed','zel')+res('Δ Discrepancy','zdelta')+'<div class="fl-st" id="st2">Awaiting both readings</div><button class="fl-rst" id="rst2">Reset Step 2</button></div></div></div></div>';
function status(el,delta,elp,txtYes){
  if(delta==null||elp==null||elp===0){el.className='fl-st';el.textContent=(elp===0)?'Need time between readings':'Awaiting both readings';return false;}
  if(elp<=30&&Math.abs(delta)>=0.5){el.className='fl-st bad';el.textContent=txtYes;return true;}
  el.className='fl-st ok';el.textContent='Not confirmed';return false;
}
function calc(){
  var imb=[null,null,null];
  [1,2].forEach(function(n){
    var l=num(S['r'+n+'L']),c=num(S['r'+n+'C']),r=num(S['r'+n+'R']);
    var tot=(l!=null&&c!=null&&r!=null)?l+c+r:null,im=(l!=null&&r!=null)?l-r:null;imb[n]=im;
    $('tot'+n).textContent=f1(tot);
    $('imb'+n).textContent=sg(im)+(im==null||im===0?'':(im<0?' ◂':' ▸'));
    $('mkL'+n).textContent=(im!=null&&im<0)?'◀':'';$('mkR'+n).textContent=(im!=null&&im>0)?'▶':'';
  });
  var e1=elap('t1','t2');$('elapsed').textContent=es(e1);
  var d1=(imb[1]!=null&&imb[2]!=null)?imb[2]-imb[1]:null;$('delta').textContent=d1==null?'—':d1.toFixed(1)+' t';
  var conf=status($('st1'),d1,e1,'ENGINE LEAK CONFIRMED');
  $('sec2').style.display=conf?'block':'none';$('lock2').style.display=conf?'none':'block';if(conf)fit();
  var dc=[null,null,null];
  [1,2].forEach(function(n){var t=num(S['z'+n+'tot']),c=num(S['z'+n+'cal']);dc[n]=(t!=null&&c!=null)?t-c:null;$('disc'+n).textContent=sg(dc[n]);});
  var e2=elap('z1','z2');$('zel').textContent=es(e2);
  var d2=(dc[1]!=null&&dc[2]!=null)?dc[2]-dc[1]:null;$('zdelta').textContent=d2==null?'—':d2.toFixed(1)+' t';
  status($('st2'),d2,e2,'MAIN TANK LEAK CONFIRMED');
}
var root=$('flRoot');
function fit(){root.querySelectorAll('.fl-fw').forEach(function(w){var W=w.clientWidth;if(!W)return;var k=W/1000;w.style.height=(606*k)+'px';w.firstChild.style.transform='scale('+k+')';w.firstChild.style.margin='0';});}
if(window.ResizeObserver){var ro=new ResizeObserver(fit);root.querySelectorAll('.fl-fw').forEach(function(w){ro.observe(w);});}
window.addEventListener('resize',fit);
root.querySelectorAll('input[data-k]').forEach(function(e){var k=e.dataset.k;e.value=S[k]==null?'':S[k];
  e.addEventListener('input',function(){
    if(e.dataset.time){var v=e.value.replace(/[^0-9:]/g,''),d=v.replace(/:/g,'');if(d.length>=3)v=d.slice(0,d.length-2)+':'+d.slice(-2);e.value=v;}
    if(/^(r[12][LCR]|z[12](tot|cal))$/.test(k)){var raw=e.value,dots=(raw.match(/\./g)||[]).length;
      if(dots===0||(e._auto&&dots===1)){var dg=raw.replace(/\./g,'').replace(/[^0-9]/g,'').slice(0,4);
        if(dg.length>=3){e.value=dg.slice(0,-1)+'.'+dg.slice(-1);e._auto=true;}else{e.value=dg;e._auto=false;}}
      else{e._auto=false;}}
    S[k]=e.value;save();calc();});});
root.querySelectorAll('input[data-k]').forEach(function(e){e.addEventListener('pointerdown',function(){if(e.value!==''){e.value='';e._auto=false;e.dispatchEvent(new Event('input',{bubbles:true}));}});});
root.querySelectorAll('[data-now]').forEach(function(b){b.addEventListener('click',function(){var d=new Date(),i=root.querySelector('input[data-k="'+b.dataset.now+'"]');i.value=p2(d.getUTCHours())+':'+p2(d.getUTCMinutes());S[b.dataset.now]=i.value;save();calc();});});
function reset(pre){Object.keys(S).forEach(function(k){if(pre.test(k))delete S[k];});root.querySelectorAll('input[data-k]').forEach(function(e){if(pre.test(e.dataset.k))e.value='';});save();calc();}
$('rst1').addEventListener('click',function(){reset(/^(t[12]|r[12][LCR])$/);});
$('rst2').addEventListener('click',function(){reset(/^z/);});
calc();
})();
