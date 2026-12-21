var EN=document.documentElement.lang==='en',ROOT=EN?'../':'';
function t(e,n){return EN?n:e}
function M(v,d){var s=v<0?'-':'';return EN?s+'€'+nf(v,d):s+nf(v,d)+' €'}
function P(v){return (v<0?'-':'')+nf(v,1)+(EN?'%':' %')}
var tabs=[].slice.call(document.querySelectorAll('[role=tab]'));
function pick(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on})}
tabs.forEach(function(t,i){t.onclick=function(){pick(t)};t.onkeydown=function(e){var d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();var n=tabs[(i+d+tabs.length)%tabs.length];pick(n);n.focus()}}});
if(tabs[0])pick(tabs[0]);
document.querySelectorAll('.menu a').forEach(function(a){a.onclick=function(){document.querySelector('.menu').open=false}});
var fl=document.getElementById('flow');
if(fl&&'IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){fl.classList.add('go');new IntersectionObserver(function(e,o){if(e[0].isIntersecting){fl.classList.add('on');o.disconnect()}},{threshold:.35}).observe(fl)}
/* ---------- everything connected: isometric flow ---------- */
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,NS='http://www.w3.org/2000/svg';
var L=ROOT+'img/logos/',ic={ // simple line icons, 24x24
 ins:'M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z',pol:'M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5',rec:'M3 7h18v11H3zM3 11h18M7 15h3',com:'M6 18L18 6M8 10a2 2 0 100-4 2 2 0 000 4M16 18a2 2 0 100-4 2 2 0 000 4',sin:'M12 4l9 16H3zM12 10v4M12 17v.2',cli:'M12 11a4 4 0 100-8 4 4 0 000 8M4 21c0-5 4-7 8-7s8 2 8 7',ren:'M4 20h16M5 15l5-5 3 3 6-7M15 6h4v4',agt:'M11 4l1.8 5.2L18 11l-5.2 1.8L11 18l-1.8-5.2L4 11l5.2-1.8zM19 16v4M17 18h4'};
var IN=[['CIMA',t('Aseguradoras','Insurers')],['tirea.png','TIREA'],['whatsapp.svg','WhatsApp'],['gmail.svg','Google'],['outlook.svg','Outlook'],['agt',t('Tus agentes','Your agents')]],
 OUT=[['pol',t('Pólizas','Policies')],['rec',t('Recibos','Receipts')],['sin',t('Siniestros','Claims')],['com',t('Comisiones','Commissions')],['holded.png',t('Contabilidad','Accounting')],['ren',t('Rentabilidad','Profitability')]];
var stories=[[2,2,t('Foto por WhatsApp','WhatsApp photo'),t('Añadida al siniestro de Lucía Martín','Added to Lucía Martín’s claim')],[0,1,t('Recibo que llega por CIMA','Receipt arriving through CIMA'),t('Comprobado con la comisión pactada','Checked against the agreed commission')],[3,4,t('Factura en Gmail','Invoice in Gmail'),t('Registrada en tu contabilidad','Recorded in your accounts')],[1,5,t('Renovaciones por TIREA','Renewals through TIREA'),t('Margen de la correduría, al día','Brokerage margin up to date')],[4,0,t('Correo con un suplemento','Email with an endorsement'),t('Adjunto a la póliza de Talleres Demo','Attached to the Talleres Demo policy')],[0,3,t('Liquidación de enero','January statement'),t('Comisión comprobada, recibo a recibo','Commission checked, receipt by receipt')],[5,5,t('Pregunta de tu agente','Question from your agent'),t('Margen por ramo, al momento','Margin by line, right away')]];
var net=document.getElementById('net'),nodes,gen=0;
function el(p,t,a){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e}
function tile(p,x,y,w,d,top,side){var h=w*.577;el(p,'path',{d:'M'+(x-w)+' '+y+'L'+x+' '+(y+h)+'L'+(x+w)+' '+y+'v'+d+'L'+x+' '+(y+h+d)+'L'+(x-w)+' '+(y+d)+'z',fill:side});el(p,'path',{d:'M'+(x-w)+' '+y+'L'+x+' '+(y-h)+'L'+(x+w)+' '+y+'L'+x+' '+(y+h)+'z',fill:top})}
function route(a,b,one){var dx=b[0]-a[0],dy=b[1]-a[1],p=(dx/.866+dy/.5)/2,q=(dx/.866-dy/.5)/2,f=one?1:.5;
 return 'M'+a[0]+' '+a[1]+'l'+p*f*.866+' '+p*f*.5+'l'+q*.866+' '+-q*.5+(one?'':'l'+p*(1-f)*.866+' '+p*(1-f)*.5)}
function build(){
 var tall=net.parentNode.clientWidth<640;if(net.dataset.t===String(tall))return;net.dataset.t=tall;net.textContent='';nodes={i:[],o:[]};
 var C=tall?[180,352]:[590,300],pi=tall?[[76,86],[284,86],[76,206],[284,206]]:[[278,120],[174,180],[382,60],[174,420],[278,480],[382,540]],
  po=tall?[[76,512],[284,512],[76,632],[284,632]]:[[798,60],[902,120],[1006,180],[1006,420],[902,480],[798,540]];
 net.setAttribute('viewBox',tall?'-14 0 388 690':'60 -34 1060 650');
 var ii=tall?[0,1,2,3]:[0,1,2,3,4,5],oo=tall?[1,2,5,4]:[0,1,2,3,4,5];
 var lines=el(net,'g',{fill:'none','stroke-width':tall?1.5:2,'stroke-linejoin':'round'}),mv=el(net,'g',{id:'mv'}),top=el(net,'g',{});
 function wire(a,b){var d=route(a,b,tall);el(lines,'path',{d:d,stroke:'#C98F70'});return d}
 var all=[];
 ii.forEach(function(n,k){all.push({k:'i',n:n,at:pi[k],d:wire(pi[k],C),s:IN[n]})});
 oo.forEach(function(n,k){all.push({k:'o',n:n,at:po[k],d:wire(C,po[k]),s:OUT[n]})});
 all.push({c:1,at:C});all.sort(function(a,b){return a.at[1]-b.at[1]});
 all.forEach(function(o){var x=o.at[0],y=o.at[1],g=el(top,'g',{});
  if(o.c){var w=tall?84:124;tile(g,x,y,w,tall?14:20,'#23252A','#0B0C0D');tile(g,x,y-6,w*.84,0,'#2E3036','#2E3036');
   var u=el(g,'g',{transform:'translate('+x+' '+(y-6)+') matrix(.866 .5 -.866 .5 0 0) scale('+(tall?.85:1.25)+') translate(-50 -50)','stroke-width':11,'stroke-linecap':'round',fill:'none'});
   el(u,'path',{d:'M26 28H74',stroke:'#FF5B2E'});el(u,'path',{d:'M26 50H64M26 72H74',stroke:'#fff'});return}
  var out=o.k==='o',w=tall?42:50;tile(g,x,y,w,9,out?'#FF8A63':'#FFF8EE',out?'#DB5A32':'#E3C9B0');
  var up=el(g,'g',{'class':'up'});el(up,'path',{d:'M'+x+' '+(y-4)+'v-12',stroke:'#8d6a55','stroke-width':1.5});
  el(up,'rect',{'class':'chip',x:x-24,y:y-62,width:48,height:48,rx:13,filter:'drop-shadow(0 6px 8px rgba(110,55,20,.22))'});
  if(ic[o.s[0]])el(up,'path',{d:ic[o.s[0]],transform:'translate('+(x-14)+' '+(y-52)+') scale(1.16)',fill:'none',stroke:out?'#D8451B':'#111214','stroke-width':1.7,'stroke-linecap':'round','stroke-linejoin':'round'});
  else if(o.s[0]==='CIMA'){var ct=el(up,'text',{x:x,y:y-33.5,'class':'ct'});ct.textContent='CIMA'}
  else el(up,'image',{href:L+o.s[0],x:x-14,y:y-52,width:28,height:28});
  var tx=el(g,'text',{x:x,y:y+w*.577+27});tx.textContent=o.s[1];nodes[o.k][o.n]={g:g,d:o.d}});
}
function packet(d,ms){return new Promise(function(done){var m=document.getElementById('mv'),p=el(m,'path',{d:d,fill:'none',stroke:'#FF5B2E','stroke-width':3,'stroke-linecap':'round','stroke-linejoin':'round'}),n=p.getTotalLength(),c=el(m,'circle',{r:6,fill:'#FF5B2E',stroke:'#fff','stroke-width':2}),t0;
 p.setAttribute('stroke-dasharray','0 '+n);
 requestAnimationFrame(function f(t){t0=t0||t;var k=Math.min(1,(t-t0)/ms),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,q=p.getPointAtLength(n*e),tail=Math.min(n*e,90);
  c.setAttribute('cx',q.x);c.setAttribute('cy',q.y);p.setAttribute('stroke-dasharray','0 '+(n*e-tail)+' '+tail+' '+n);
  if(k<1)requestAnimationFrame(f);else{c.remove();p.remove();done()}})})}
function wait(ms){return new Promise(function(r){setTimeout(r,ms)})}
var sa=document.getElementById('sa'),sb=document.getElementById('sb'),st=sa&&sa.parentNode,netOn=false,running=false,si=0;
async function loop(){if(running)return;running=true;
 while(netOn){var s=stories[si++%stories.length],a=nodes.i[s[0]],b=nodes.o[s[1]];if(!a||!b)continue;
  st.style.opacity=0;await wait(250);sa.textContent=s[2];sb.textContent=s[3];st.style.opacity=1;
  a.g.classList.add('hot');await packet(a.d,1100);a.g.classList.remove('hot');
  b.g.classList.add('hot');await packet(b.d,1000);await wait(1300);b.g.classList.remove('hot')}
 running=false}
if(net){build();addEventListener('resize',build)}

/* ---------- numbers that count up (es-ES format kept from the text) ---------- */
function nf(v,d){var p=Math.abs(v).toFixed(d).split('.');p[0]=p[0].replace(/\B(?=(\d{3})+$)/g,EN?',':'.');return p.join(EN?'.':',')}
function count(e,txt,ms){if(txt)e.dataset.v=txt;var full=e.dataset.v||(e.dataset.v=e.textContent),m=full.match(EN?/\d[\d,]*(\.\d+)?/:/\d[\d.]*(,\d+)?/);if(calm||!m){e.textContent=full;return}
 var end=parseFloat(EN?m[0].replace(/,/g,''):m[0].replace(/\./g,'').replace(',','.')),d=m[1]?m[1].length-1:0,t0,id=e._c=(e._c||0)+1;
 requestAnimationFrame(function f(t){if(e._c!==id)return;t0=t0||t;var k=Math.min(1,(t-t0)/(ms||1100)),v=end*(1-Math.pow(1-k,4));e.textContent=k<1?full.replace(m[0],nf(v,d)):full;if(k<1)requestAnimationFrame(f)})}
function countAll(p,ms){p.querySelectorAll('.kp b,.num').forEach(function(b){count(b,null,ms)})}

/* ---------- invented figures, all adding up to 352.400 EUR income and 52.400 EUR margin ---------- */
var appOn=false,pfOn=false,di=0,setDim,grow;
var NOW=[26.1,25.4,28.2,27.9,29,30.3,31.8,24.6,29.7,32.1,33.4,33.9],PRE=[24,23.1,25.3,25,26.1,26.8,27.5,22,26.2,28,28.9,29.1],MES=t('EFMAMJJASOND','JFMAMJJASOND').split(''),MESL=t('Enero Febrero Marzo Abril Mayo Junio Julio Agosto Septiembre Octubre Noviembre Diciembre','January February March April May June July August September October November December').split(' ');
var PER=[[0,M(352400,0),M(52400,0),'+'+P(12.9)],[9,M(99400,0),M(15300,0),'+'+P(15.6)],[11,M(33900,0),M(5300,0),'+'+P(16.5)]];
function segs(id,fn){var b=[].slice.call(document.querySelectorAll('#'+id+' button'));function go(i){b.forEach(function(x,j){x.setAttribute('aria-pressed',j===i)});fn(i)}b.forEach(function(x,i){x.onclick=function(){go(i)}});return go}

if(document.getElementById('line'))(function(){
/* hero chart */
var line=document.getElementById('line'),xh=innerWidth>1180?90:0,lx=function(i){return 14+i*48.2},ly=function(v){return 290+xh-(v-18)*(14.6+xh/18)};
function dpath(a){return a.map(function(v,i){if(!i)return'M'+lx(0)+' '+ly(v);var mx=(lx(i-1)+lx(i))/2;return'C'+mx+' '+ly(a[i-1])+' '+mx+' '+ly(v)+' '+lx(i)+' '+ly(v)}).join('')}
(function(){line.setAttribute('viewBox','0 0 560 '+(330+xh));var g=el(line,'defs',{}),lg=el(g,'linearGradient',{id:'ar',x1:0,y1:0,x2:0,y2:1});el(lg,'stop',{offset:0,'stop-color':'#FF5B2E','stop-opacity':.26});el(lg,'stop',{offset:1,'stop-color':'#FF5B2E','stop-opacity':0});
 el(el(g,'clipPath',{id:'cl'}),'rect',{id:'cr',x:0,y:0,width:560,height:330+xh});
 [20,25,30,35].forEach(function(v){el(line,'path',{d:'M14 '+ly(v)+'H546',stroke:'#F0EFEA'})});
 el(line,'rect',{id:'hl',x:0,y:12,width:546,height:284+xh,rx:8,fill:'#FFF1EC',opacity:0});
 el(line,'path',{d:dpath(PRE),fill:'none',stroke:'#CFCABD','stroke-width':2.5,'stroke-linecap':'round'});
 var c=el(line,'g',{'clip-path':'url(#cl)'});el(c,'path',{d:dpath(NOW)+'L'+lx(11)+' '+(294+xh)+'L14 '+(294+xh)+'Z',fill:'url(#ar)'});el(c,'path',{d:dpath(NOW),fill:'none',stroke:'#FF5B2E','stroke-width':3.5,'stroke-linecap':'round'});
 MES.forEach(function(m,i){var t=el(line,'text',{x:lx(i),y:322+xh,'text-anchor':'middle','class':'ax'});t.textContent=m});
 el(line,'circle',{id:'dot',r:6,fill:'#FF5B2E',stroke:'#fff','stroke-width':3});var tg=el(line,'g',{id:'tp'});el(tg,'rect',{x:-78,y:-52,width:156,height:36,rx:10,fill:'#111214'});el(tg,'text',{x:0,y:-27.5,'text-anchor':'middle','class':'tip'})})();
function mark(i){var x=lx(i),y=ly(NOW[i]);document.getElementById('dot').setAttribute('cx',x);document.getElementById('dot').setAttribute('cy',y);var t=document.getElementById('tp');t.setAttribute('transform','translate('+Math.max(80,Math.min(480,x))+' '+Math.max(54,y-2)+')');t.lastChild.textContent=MESL[i].slice(0,3)+' '+M(NOW[i]*1000,0)}
function draw(){if(calm){mark(11);return}var c=document.getElementById('cr'),t0,id=draw.id=(draw.id||0)+1;requestAnimationFrame(function f(t){if(draw.id!==id)return;t0=t0||t;var k=Math.min(1,(t-t0)/1500),e=1-Math.pow(1-k,3);c.setAttribute('width',560*e);mark(Math.round(11*e));if(k<1)requestAnimationFrame(f)})}
line.addEventListener('pointermove',function(e){var b=line.getBoundingClientRect();draw.id++;document.getElementById('cr').setAttribute('width',560);mark(Math.max(0,Math.min(11,Math.round(((e.clientX-b.left)/b.width*560-14)/48.2))))});
var setPer=segs('per',function(i){var p=PER[i],hl=document.getElementById('hl');['k0','k1','k2'].forEach(function(k,j){count(document.getElementById(k),p[j+1],900)});hl.setAttribute('opacity',i?1:0);if(i){var x=lx(p[0])-20;hl.setAttribute('x',x);hl.setAttribute('width',Math.min(552,lx(11)+18)-x)}draw()});

/* live feed */
var EV=[[t('Comisión comprobada','Commission checked'),t('Aseguradora Norte','Insurer North'),'+'+M(96,2),'ok'],[t('Recibo cobrado','Receipt collected'),t('Lucía Martín · Hogar','Lucía Martín · Home'),M(312.4,2),'ok'],[t('Póliza renovada','Policy renewed'),'Talleres Demo S.L.',t('Flota','Fleet'),''],[t('Foto por WhatsApp','WhatsApp photo'),t('Siniestro de Lucía Martín','Lucía Martín’s claim'),t('Nueva','New'),'warn'],[t('Liquidación casada','Statement matched'),t('Aseguradora Sur','Insurer South'),t('Cuadra','Matches'),'ok'],[t('Oportunidad ganada','Opportunity won'),t('Nuria Campos · Comercio','Nuria Campos · Shop'),'+'+M(118,2),'ok',1],[t('Suplemento aplicado','Endorsement applied'),t('Andrés Vidal · Auto','Andrés Vidal · Car'),'CIMA','']],fi=4,feed=document.getElementById('feed');
function ev(k){var e=EV[k%EV.length],li=document.createElement('li');li.innerHTML='<span>'+e[0]+'<small>'+e[1]+'</small></span><span class="b '+e[3]+'">'+e[2]+'</span>';return li}
[3,2,1,0].forEach(function(k){feed.appendChild(ev(k))});

/* the app plays by itself until somebody uses it */
var app=document.querySelector('.app'),hands=false,over=false,ti=0,pol=2148;
function open(i){pick(tabs[i]);ti=i;var p=document.getElementById(tabs[i].getAttribute('aria-controls'));countAll(p);if(!i)draw()}
tabs.forEach(function(t,i){t.addEventListener('click',function(){open(i)})});
app.addEventListener('pointerdown',function(){hands=true});app.addEventListener('keydown',function(){hands=true});app.addEventListener('pointerenter',function(){over=true});app.addEventListener('pointerleave',function(){over=false});
draw();
if(!calm){countAll(document.getElementById('v0'),1500);var tick=0;setInterval(function(){if(!appOn||document.hidden)return;tick++;
  if(!ti&&tick%2===0){var n=ev(fi++);n.className='new';feed.insertBefore(n,feed.firstChild);while(feed.children.length>6)feed.lastChild.remove();if(EV[(fi-1)%EV.length][4]){var k3=document.getElementById('k3');k3._c=(k3._c||0)+1;k3.dataset.v=k3.textContent=nf(++pol,0)}}
  if(!hands&&!over&&tick%(ti?5:11)===0){tick=0;open((ti+1)%tabs.length)}},1000)}

})();

/* ---------- profitability ---------- */
if(document.getElementById('pf'))(function(){
var DIM=[[[t('Hogar','Home'),24.5,23500],[t('Comercio','Shops'),22.4,13000],[t('Salud','Health'),15,5100],[t('Autos','Car'),7,9900],[t('Vida','Life'),4.1,900]],
 [[t('Aseguradora Norte','Insurer North'),18.2,26900],[t('Aseguradora Sur','Insurer South'),15.6,17500],[t('Aseguradora Este','Insurer East'),10.5,6100],[t('Aseguradora Oeste','Insurer West'),5.6,1900]],
 [[t('Oficina','Office'),19.2,31600],['Marta R.',16,14700],['Olga S.',13,7300],['Leo D.',-3,-1200]],
 [['Lucía Martín',31.3,150],['Talleres Demo S.L.',30.6,1900],[t('Resto de clientes','Other clients'),14.6,50440],['Andrés Vidal',-29,-90]]],bars=document.getElementById('bars'),pfHands=false;
setDim=segs('dim',function(i){di=i;bars.innerHTML=DIM[i].map(function(b){var ok=b[1]>=12;return'<div class="br"><span>'+b[0]+'<small>'+M(b[2],0)+'</small></span><span class="tr"><i style="background:'+(ok?'#1F9D63':'#E5484D')+'" data-w="'+Math.max(2,b[1]/35*100)+'"></i></span><span class="v" style="color:var(--'+(ok?'ok':'bad')+')">'+P(b[1])+'</span></div>'}).join('');
 bars.style.minHeight='300px';requestAnimationFrame(function(){requestAnimationFrame(function(){bars.querySelectorAll('i').forEach(function(x,k){x.style.transitionDelay=k*90+'ms';x.style.width=x.dataset.w+'%'})})})});
var cols=document.getElementById('cols'),cb=[];
[10,20,30].forEach(function(v){el(cols,'path',{d:'M0 '+(228-v*6)+'H480',stroke:'#F0EDE4'});var t=el(cols,'text',{x:0,y:222-v*6,'class':'ax'});t.textContent=nf(v*1000,0)});
MES.forEach(function(m,i){var x=58+i*35;[[PRE,0,'#CFCABD'],[NOW,14,'#FF5B2E']].forEach(function(s){var hh=s[0][i]*6,q=el(cols,'rect',{x:x+s[1],y:228-hh,width:12,height:hh,rx:3,fill:s[2]});q.style.cssText='transform-origin:0 228px;transition:transform .7s cubic-bezier(.2,.8,.2,1) '+i*55+'ms';cb.push(q)});var t=el(cols,'text',{x:x+13,y:248,'text-anchor':'middle','class':'ax'});t.textContent=m});
grow=function(){if(calm)return;cb.forEach(function(q){q.style.transitionDuration='0s';q.style.transform='scaleY(0)'});cols.getBoundingClientRect();cb.forEach(function(q){q.style.transitionDuration='.7s';q.style.transform=''})};
setDim(0);var pf=document.getElementById('pf');pf.addEventListener('pointerdown',function(){pfHands=true});pf.addEventListener('keydown',function(){pfHands=true});
if(!calm)setInterval(function(){if(pfOn&&!pfHands&&!document.hidden)setDim((di+1)%4)},4500);

})();

/* ---------- migration and security ---------- */
var mig=document.getElementById('mig'),sh=document.querySelector('.shield'),LG=[[t('Acceso de un colaborador','A collaborator signs in'),t('Solo su cartera','Own book only'),'ok'],[t('Búsqueda masiva de documentos','Mass search for ID documents'),t('Frenada','Stopped'),'bad'],[t('Cambio de cuenta bancaria','Bank account change'),t('Pide aprobación','Needs approval'),'warn'],[t('Un agente redacta un correo','An agent drafts an email'),t('Espera tu OK','Waits for your OK'),'warn'],[t('Cambio en una póliza','Change to a policy'),t('Registrado','Logged'),'ok']],li2=0;
if(sh&&!calm)setInterval(function(){if(!sh.classList.contains('play')||document.hidden)return;var b=sh.querySelector('.log');b.style.opacity=0;setTimeout(function(){var l=LG[++li2%LG.length],e=document.getElementById('lg2');document.getElementById('lg1').textContent=l[0];e.textContent=l[1];e.className='b '+l[2];b.style.opacity=1},300)},3000);

/* run animations only while they are on screen */
if(!calm&&'IntersectionObserver' in window){var app=document.querySelector('.app'),pf=document.getElementById('pf'),io=new IntersectionObserver(function(es){es.forEach(function(e){var on=e.isIntersecting;
  if(e.target===net){netOn=on;if(on)loop()}else if(e.target===app)appOn=on;else if(e.target===pf){if(on&&!pfOn){countAll(pf);grow();setDim(di)}pfOn=on}else if(e.target===mig){mig.classList.toggle('play',on);if(on)countAll(mig,1800)}else e.target.classList.toggle('play',on)})},{threshold:.3});
 [net,app,pf,mig,sh].concat([].slice.call(document.querySelectorAll('.anim'))).filter(Boolean).forEach(function(x){io.observe(x)});
 if(fl)setInterval(function(){if(fl.classList.contains('on')){fl.classList.remove('on');setTimeout(function(){fl.classList.add('on')},500)}},9500)}

/* ---------- menu and contact form ---------- */
(function(){
 var d=document.querySelector('.dd');if(d){var b=d.querySelector('button'),set=function(o){b.setAttribute('aria-expanded',o)},tm;
  b.onclick=function(){set(b.getAttribute('aria-expanded')!=='true')};
  if(matchMedia('(hover:hover)').matches){d.onmouseenter=function(){clearTimeout(tm);set(true)};d.onmouseleave=function(){tm=setTimeout(function(){set(false)},180)};b.onclick=function(e){if(!e.detail)set(b.getAttribute('aria-expanded')!=='true');else set(true)}}
  document.addEventListener('click',function(e){if(!d.contains(e.target))set(false)});d.addEventListener('focusout',function(e){if(e.relatedTarget&&!d.contains(e.relatedTarget))set(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&b.getAttribute('aria-expanded')==='true'){set(false);b.focus()}})}
 var f=document.getElementById('f');if(!f)return;var m=document.getElementById('m'),n=f.elements;
 f.onsubmit=async function(e){e.preventDefault();if(n.website.value)return;var s=f.querySelector('button'),lab=s.textContent,x=[];
  [['telefono',t('Teléfono','Phone')],['polizas',t('Pólizas','Policies')],['sistema',t('Sistema actual','Current system')]].forEach(function(k){if(n[k[0]].value)x.push(k[1]+': '+n[k[0]].value)});
  s.disabled=true;s.textContent=t('Enviando…','Sending…');m.className='f';
  try{var r=await fetch('https://woqkgfjxbwbrnnqvjkjp.supabase.co/rest/v1/rpc/contact_submit',{method:'POST',headers:{apikey:'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndvcWtnZmp4Yndicm5ucXZqa2pwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTA2NjU2NTMsImV4cCI6MjEwNjI0MTY1M30.cGHtpD5dHGh9J7KxQLcvl89VDnfXsLDleCaiRImS_Vw',Authorization:'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndvcWtnZmp4Yndicm5ucXZqa2pwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTA2NjU2NTMsImV4cCI6MjEwNjI0MTY1M30.cGHtpD5dHGh9J7KxQLcvl89VDnfXsLDleCaiRImS_Vw','Content-Type':'application/json'},body:JSON.stringify({p_name:n.nombre.value,p_email:n.email.value,p_company:n.correduria.value,p_message:n.mensaje.value+(x.length?'\n\n'+x.join('\n'):''),p_source:(location.hostname||'local')+(EN?'/en':'')})});
   if(!r.ok)throw 0;f.reset();m.className='f ok';m.textContent=t('Gracias. Te escribimos en breve.','Thank you. We’ll be in touch soon.')}
  catch(_){m.className='f err';m.textContent=t('No se ha podido enviar. Inténtalo de nuevo o escríbenos a info@anexa360.com.','It could not be sent. Try again or write to info@anexa360.com.')}
  s.disabled=false;s.textContent=lab}
})();

/* insurers slide: the list is copied once so the loop has no gap */
document.querySelectorAll('.ins ul').forEach(function(u){var m=document.createElement('div');m.className='mq';u.parentNode.insertBefore(m,u);m.appendChild(u);var c=u.cloneNode(true);c.setAttribute('aria-hidden','true');c.querySelectorAll('img').forEach(function(i){i.alt=''});m.appendChild(c)});
/* system of record: three agents move between the records */
(function(){var so=document.getElementById('sor');if(!so)return;var en=document.documentElement.lang==='en',L=function(a,b){return en?b:a},ti=so.querySelectorAll('.ti'),step=0,on=false;
 var A=[[L('Agente de comisiones','Commissions agent'),[[2,L('Lee 428 recibos','Reads 428 receipts')],[3,L('Compara con lo pactado','Compares with your terms')],[5,L('Redacta la reclamación','Drafts the claim email')],[7,L('Prepara la factura','Prepares the invoice')]]],
 [L('Agente de siniestros','Claims agent'),[[5,L('Recibe una foto','Receives a photo')],[4,L('La añade al siniestro','Adds it to the claim')],[1,L('Comprueba la póliza','Checks the policy')],[0,L('Prepara el aviso','Prepares the update')]]],
 [L('Agente de cobros','Collections agent'),[[0,L('Comprueba la cuenta','Checks the account')],[2,L('Prepara la remesa','Prepares the debit')],[6,L('Avisa al colaborador','Tells the collaborator')],[2,L('Propone un nuevo cobro','Proposes a new charge')]]]];
 A.forEach(function(a){var d=document.createElement('div');d.className='ag';d.innerHTML='<small>'+a[0]+'</small><span></span>';so.appendChild(d);a.el=d});
 function put(){ti.forEach(function(x){x.classList.remove('on')});A.forEach(function(a){var s=a[1][step%4],x=ti[s[0]],p=innerWidth<561?8:12;a.el.style.width=(x.offsetWidth-2*p)+'px';a.el.lastChild.textContent=s[1];a.el.style.transform='translate('+(x.offsetLeft+p)+'px,'+(x.offsetTop+x.offsetHeight-a.el.offsetHeight-p)+'px)';x.classList.add('on')})}
 put();addEventListener('resize',put);if(document.fonts)document.fonts.ready.then(put);
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 new IntersectionObserver(function(e){on=e[0].isIntersecting},{threshold:.2}).observe(so);setInterval(function(){if(on&&!document.hidden){step++;put()}},2600)})();
