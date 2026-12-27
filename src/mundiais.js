/* ===== Chefes mundiais: cinco titãs com mecânicas próprias ===== */

const MUNDIAIS={
 campos:{n:'O Colosso Ancestral',aura:'#8fd06a',hp:9000,d:34,nv:12,fraco:['arcano','veneno'],
  h:'Ergueu as primeiras muralhas de Alvora. Acordou quando o rei morreu.',dica:'A pedra absorve os golpes. Depois de esmagar o chão, o núcleo fica exposto.',
  fases:[['esmagar','rochas'],['esmagar','rochas','investida'],['esmagar','terremoto','rochas','terremoto']],premio:['Braçadeira do Colosso (espinhos)','anel','espinhos'],mat:'Núcleo de pedra',titulo:'Quebra-montanhas'},
 neve:{n:'Skjorn, o Devorador de Inverno',aura:'#7fd8ff',hp:15000,d:44,nv:16,fraco:['fogo','gelo'],
  h:'Engoliu o primeiro verão de Geada e ainda tem fome.',dica:'Na nevasca você anda devagar: saia dos círculos cedo.',
  fases:[['rajada','investida'],['rajada','nevasca','estacas'],['nevasca','estacas','investida','rajada']],premio:['Coroa de Skjorn (congela)','elmo','gelo'],mat:'Gelo eterno',titulo:'Senhor do inverno'},
 deserto:{n:'A Serpente das Areias',aura:'#ffcf4a',hp:21000,d:52,nv:19,fraco:['gelo','veneno'],
  h:'As caravanas que sumiram em Sahir estão todas na barriga dela.',dica:'Quando mergulha não pode ser ferida. A sombra mostra onde vai emergir.',
  fases:[['mergulho','rajada'],['mergulho','investida','estacas'],['mergulho','mergulho','estacas','invocar']],premio:['Escama das Dunas (fortuna)','armadura','fortuna'],mat:'Presa de areia',titulo:'Caçador das dunas'},
 brasa:{n:'Ignar, o Titã Vulcânico',aura:'#ff5a1a',hp:30000,d:62,nv:23,fraco:['gelo','fogo'],
  h:'O coração do vulcão ganhou braços.',dica:'A lava fica no chão. Não se deixe encurralar.',
  fases:[['esmagar','estacas'],['lava','rajada','investida'],['lava','esmagar','estacas','terremoto']],premio:['Coração Vulcânico (fúria)','amuleto','furia'],mat:'Obsidiana viva',titulo:'Domador do fogo'},
 luna:{n:'A Entidade Lunar',aura:'#c89aff',hp:40000,d:72,nv:26,fraco:['sombra','arcano'],
  h:'Veio antes dos reinos. Observou o primeiro eclipse.',dica:'Ataca de longe e muda de lugar. Aproxime-se logo depois do teleporte.',
  fases:[['espiral','estacas'],['teleporte','espiral','estacas'],['teleporte','nevasca','espiral','invocar','estacas']],premio:['Olho da Lua (fênix)','elmo','fenix'],mat:'Luz lunar',titulo:'Testemunha do eclipse'}};
for(const k in MUNDIAIS)FRAQ['w_'+k]=MUNDIAIS[k].fraco;
const ESPERA=300;
let perigos=[],pocas=[],nevasca=0;
const estadoM=k=>P.mb[k]||(P.mb[k]={quando:P.tempo+120,n:0,onde:0});
const vivoM=()=>foes.find(f=>f.mundo&&!f.dead);
function ganharFrag(){P.frag++;if(P.frag>=3){P.frag-=3;P.selos++;toast('Três fragmentos: Selo de Invocação!')}}
function surgir(){const k=P.mapa,d=MUNDIAIS[k],e=estadoM(k);if(masm||vivoM()||!MUNDIAL_PONTOS.length)return false;const [tx,ty]=MUNDIAL_PONTOS[e.onde%MUNDIAL_PONTOS.length],x=tx*T+16,y=ty*T+16;
 foes.push({boss:'w_'+k,mundo:k,masm:1,evento:1,n:d.n,c:d.aura,x,y,hx:x,hy:y,r:54,s:58,hp:d.hp,max:d.hp,d:d.d,nv:d.nv,xp:d.nv*260,g:d.nv*150,cd:2,dead:0,flash:0,st:'idle',i:0,t:0,fase:1,exposto:0});
 toast('⚠ '+d.n+' despertou em '+REINOS[k]+'!');hist(d.n+' despertou');beep(70,1.4,'sawtooth',.13);setTimeout(()=>beep(55,1.4,'sawtooth',.13),500);shake=.8;return true}
function invocar(){if(!P.selos)return toast('Sem Selo de Invocação');if(vivoM())return toast('O chefe já está no mundo');if(!surgir())return toast('Não é possível invocar aqui');P.selos--;fecharMenu();save()}

/* ---------- comportamento ---------- */
const marca=(x,y,t,d,cor,r)=>perigos.push({x,y,t,max:t,d,cor,r:r||46});
function golpe(f){const d=MUNDIAIS[f.mundo],a=f.a,dp=dist(P.x,P.y,f.x,f.y),fase=f.fase;
 if(a==='esmagar'){if(dp<f.r+95)damage(f.d*1.4);fx.push({x:f.x,y:f.y,ring:f.r+95,t:.35,cor:d.aura});shake=.5;burst(f.x,f.y+30,'#cbb89a',30);f.exposto=3}
 if(a==='rochas'||a==='estacas'){const n=4+fase*3;for(let i=0;i<n;i++){const an=Math.random()*6.283,r=i?30+Math.random()*190:0;marca(P.x+Math.cos(an)*r,P.y+Math.sin(an)*r,1+i*.1,f.d*1.1,d.aura)}}
 if(a==='terremoto')for(let anel=1;anel<=3;anel++)for(let i=0;i<anel*6;i++){const an=i/(anel*6)*6.283+anel*.4;marca(f.x+Math.cos(an)*anel*80,f.y+Math.sin(an)*anel*80,.5+anel*.45,f.d,d.aura,34)}
 if(a==='rajada'){ring(f,10+fase*4,0);f.eco=.45}
 if(a==='espiral')for(let i=0;i<30;i++)orb(f,i*.42+f.i,f.d*.6,90+i*6);
 if(a==='nevasca'){nevasca=8;toast(f.mundo==='luna'?'A lua pesa sobre você':'Nevasca!')}
 if(a==='lava')for(let i=0;i<3+fase*2;i++){const an=Math.random()*6.283,r=i?60+Math.random()*150:0;pocas.push({x:P.x+Math.cos(an)*r,y:P.y+Math.sin(an)*r,t:11,atraso:1})}
 if(a==='invocar'&&foes.filter(e=>e.add&&!e.dead).length<5)for(const s of [-1,1]){const e=mk({deserto:'escorpiao',luna:'espirito'}[f.mundo]||'slime',f.x+s*80,f.y+30);e.add=1;e.hp=e.max=e.max*6;e.d*=2;if(!hit(e.x,e.y,8))foes.push(e)}
 if(a==='teleporte'){burst(f.x,f.y,d.aura,30);for(let i=0;i<20;i++){const an=Math.random()*6.283,x=P.x+Math.cos(an)*200,y=P.y+Math.sin(an)*200;if(!hit(x,y,13)){f.x=x;f.y=y;break}}burst(f.x,f.y,d.aura,30);ring(f,14,.2);f.exposto=2.5}
 if(a==='investida'){f.st='dash';f.t=.55;return}
 if(a==='mergulho'){f.st='fundo';f.t=2.2;return}
 f.st='chase';f.cd=fase===4?.6:fase===3?1:fase===2?1.4:1.8}
const iaS=bossAI;
bossAI=function(f,dt){if(!f.mundo)return iaS(f,dt);const d=MUNDIAIS[f.mundo],dp=dist(P.x,P.y,f.x,f.y)||1;
 if(dist(P.x,P.y,f.hx,f.hy)>15*T){f.st='idle';f.hp=Math.min(f.max,f.hp+f.max*dt*.1);f.x=f.hx;f.y=f.hy;f.fase=1;perigos=[];pocas=[];nevasca=0;return}
 if(f.st==='idle'){f.st='chase';f.cd=1.5;toast(d.dica)}
 const fase=f.hp>f.max*.66?1:f.hp>f.max*.33?2:f.hp>f.max*.12?3:4;if(fase>f.fase){f.fase=fase;f.i=0;shake=.8;ring(f,20,.1);toast(d.n+(fase===4?': FÚRIA!':': fase '+fase+' de 3'));beep(90,.8,'sawtooth',.12)}
 f.t-=dt;f.exposto-=dt;if(f.eco>0){f.eco-=dt;if(f.eco<=0&&f.fase>1)ring(f,14,.22)}
 if(f.st==='chase'){f.cd-=dt;const longe=f.mundo==='luna'?170:f.r+14;if(dp>longe)move(f,(P.x-f.x)/dp*f.s*(1+f.fase*.12)*dt,(P.y-f.y)/dp*f.s*(1+f.fase*.12)*dt,13);if(dp<f.r+12)damage(f.d*.6);
  if(f.cd<=0){const l=d.fases[Math.min(f.fase,3)-1];f.a=l[f.i++%l.length];f.st='wind';f.t=[1,.85,.7,.55][f.fase-1];f.vx=(P.x-f.x)/dp;f.vy=(P.y-f.y)/dp}}
 else if(f.st==='wind'){if(f.t<=0)golpe(f)}
 else if(f.st==='dash'){move(f,f.vx*390*dt,f.vy*390*dt,13);burst(f.x,f.y+30,'#cbb89a',2);if(dp<f.r+10)damage(f.d*1.2);if(f.t<=0){f.st='chase';f.cd=1.2}}
 else if(f.st==='fundo'){if(f.t>.6&&dp>8){move(f,(P.x-f.x)/dp*175*dt,(P.y-f.y)/dp*175*dt,13)}if(Math.random()<.5)burst(f.x,f.y,'#e8c87a',1);if(f.t<=0){f.st='chase';f.cd=1.6;f.exposto=2;shake=.6;burst(f.x,f.y,'#e8c87a',40);if(dist(P.x,P.y,f.x,f.y)<95)damage(f.d*1.5);fx.push({x:f.x,y:f.y,ring:95,t:.35,cor:d.aura})}}};
const spdM=RPG.spd;RPG.spd=()=>spdM()*(nevasca>0?.68:1);
const danoM=damage;damage=function(d){const antes=P.hp;if(tem('fenix')&&P.tempo>=P.fenixT){const real=Math.max(3,d-bonus('def')-CLASSES[P.cls].def)*[.7,1,1.4][P.opt.dif];if(real>=P.hp&&hero.inv<=0&&!paused){P.fenixT=P.tempo+600;P.hp=maxHp()*.5;hero.inv=2;toast('A fênix salvou você!');return}}
 danoM(d);if(tem('espinhos')&&P.hp<antes){const f=foes.find(f=>!f.dead&&dist(P.x,P.y,f.x,f.y)<f.r+60);if(f)hurt(f,(antes-P.hp)*.6)}
 if(P.modoDeus)P.hp=maxHp()};

/* ---------- ferimentos, contadores e prêmios ---------- */
const ferirS=hurt;
hurt=function(f,dmg){const vivo=!f.dead;if(!vivo)return ferirS(f,dmg);
 if(f.mundo){if(f.st==='fundo')return;if(f.mundo==='campos'&&!(f.exposto>0))dmg*=.4}
 ferirS(f,dmg);if(tem('vampiro'))P.hp=Math.min(maxHp(),P.hp+Math.min(dmg,maxHp())*.03);if(tem('gelo')&&!f.boss&&!f.lento){f.lento=1;f.s*=.6}
 if(!f.dead)return;
 marcar('mortes');if(f.boss){marcar('chefes');if(f.masm&&!f.mundo){marcar('andares');marcar('elites')}if(!f.mundo)for(const k in GUILDAS)if(nivelG(k))xpGuilda(k,15)}else if(f.elite){marcar('elites');if(Math.random()<.35)ganharFrag()}
 if(f.mundo){const k=f.mundo,d=MUNDIAIS[k],e=estadoM(k),primeira=!e.n;e.n++;e.onde++;e.quando=P.tempo+ESPERA;shots=[];perigos=[];pocas=[];nevasca=0;shake=.9;marcar('mundiais');
  if(primeira)unico(...d.premio);else dar(novoItem(4,f.nv));dar(novoItem(3,f.nv));P.mats[k]=(P.mats[k]||0)+3;P.moedasG+=150;P.pots+=5;P.mpots+=3;
  for(const g in GUILDAS)if(nivelG(g))xpGuilda(g,120);P.rep[k]=(P.rep[k]||0)+100;histG('Derrotou '+d.n);
  dialog('Chefe mundial derrotado',d.n+' caiu!\n\n'+(primeira?'Item único: '+d.premio[0]:'Um item lendário')+'\n3 × '+d.mat+' (para o ferreiro)\n150 moedas de guilda, experiência para suas guildas e fama em '+REINOS[k]+'.\nEle só volta depois de cerca de 30 minutos de jogo, ou com um Selo de Invocação.',[]);save()}};

/* forja com materiais de chefe */
const FORJA={campos:['Martelo de Guerra Ancestral (fúria)','arma','furia'],neve:['Manto do Inverno (congela)','armadura','gelo'],deserto:['Anel da Serpente (vampiro)','anel','vampiro'],brasa:['Armadura do Titã (espinhos)','armadura','espinhos'],luna:['Arma Lunar (vampira)','arma','vampiro']};
const lojaM=shopOpts;shopOpts=function(n){const o=lojaM(n);if(n.role==='forja'){const k=P.mapa,d=MUNDIAIS[k],[nome]=FORJA[k];if((P.mats[k]||0)>=1)o.push(['Forjar '+nome+' · '+P.mats[k]+'/6 '+d.mat,()=>{if(P.mats[k]<6)return toast('Faltam materiais: derrote o chefe de novo');P.mats[k]-=6;unico(...FORJA[k]);talk(n)}])}return o};

/* ---------- atualização ---------- */
function tickMundial(dt){P.tempo+=dt;nevasca-=dt;
 for(const p of perigos){p.t-=dt;if(p.t<=0){fx.push({x:p.x,y:p.y,ring:p.r+6,t:.3,cor:p.cor});burst(p.x,p.y,p.cor,10);shake=Math.max(shake,.2);if(dist(P.x,P.y,p.x,p.y)<p.r)damage(p.d)}}perigos=perigos.filter(p=>p.t>0);
 for(const p of pocas){p.atraso-=dt;p.t-=dt;if(p.atraso<=0&&dist(P.x,P.y+8,p.x,p.y)<34){const f=vivoM();damage(f?f.d*.5:30)}}pocas=pocas.filter(p=>p.t>0);
 if(masm){perigos=[];pocas=[];return}const e=estadoM(P.mapa),d=MUNDIAIS[P.mapa];if(P.tempo>=e.quando&&P.lv>=d.nv-6&&!vivoM())surgir()}
let prazoT=0;
const atualizarS=update;
update=function(dt){if(paused)return;golpeT-=dt;const antes=items.filter(i=>!i.open),peixes=P.pescados,ru=ruinas(),wps=Object.keys(P.wp).length,san=temS('reliq');
 atualizarS(dt);
 for(const i of antes){if(dist(P.x,P.y,i.x,i.y)>40)continue;if(i.type==='bau'){if(i.open)marcar('baus')}else if(!items.includes(i))marcar(i.type==='estrela'||i.type==='tesouro'?'baus':'coleta')}
 for(let i=peixes;i<P.pescados;i++)marcar('peixes');for(let i=ru;i<ruinas();i++){marcar('segredos');marcar('explorar')}for(let i=wps;i<Object.keys(P.wp).length;i++)marcar('explorar');
 if((prazoT-=dt)<=0){prazoT=2;for(const k in GUILDAS)if(nivelG(k))for(const t of ['diaria','semanal','especial'])missao(k,t)}
 if(!masm){tickSegredos();tickEspeciais(dt);
  /* o santuário desperta o chefe mundial na primeira vez */
  if(!san&&temS('reliq')){const e=estadoM(P.mapa);e.quando=Math.min(e.quando,P.tempo+20);toast('Algo enorme sentiu a relíquia...')}}
 else if(masm.exp&&masm.andar>25){P.expedicao=semana();P.moedasG+=200;dar(novoItem(4));gain(2000,2000);for(const k in GUILDAS)if(nivelG(k))xpGuilda(k,150);histG('Expedição da guilda concluída');sair(true);dialog('Expedição concluída','Prêmio: item lendário, 200 moedas de guilda, ouro, XP e experiência para as guildas.',[])}
 tickMundial(dt)};
const irS=irAndar;irAndar=function(a){if(masm&&a===masm.andar+1&&masm.andar%10!==0)marcar('andares');perigos=[];pocas=[];nevasca=0;irS(a)};
const dotsS=dots;
dots=function(cx,s,ox,oy){dotsS(cx,s,ox,oy);const f=vivoM(),d=(x,y,col,r)=>{cx.fillStyle=col;cx.beginPath();cx.arc(x*s-ox,y*s-oy,r,0,6.283);cx.fill()};
 if(f){d(f.hx/T,f.hy/T,'#fff',s*3);d(f.hx/T,f.hy/T,'#c040ff',s*2.2)}
 if(nivelG('olho')>=3){SEG.ocultos.forEach(([x,y],i)=>{if(!temS('o'+i))d(x,y,'#40ffe0',s)});SEG.cofres.forEach((r,i)=>{if(!temS('f'+i))d(r.px,r.py,'#40ffe0',s)})}
 if(temMapa()&&!temS('x')&&SEG.xis){const [x,y]=SEG.xis;cx.strokeStyle='#ff2020';cx.lineWidth=s;cx.beginPath();for(const [a,b] of [[1,1],[1,-1]]){cx.moveTo(x*s-ox-a*s*3,y*s-oy-b*s*3);cx.lineTo(x*s-ox+a*s*3,y*s-oy+b*s*3)}cx.stroke()}};

/* ---------- desenho ---------- */
const propS=prop;
prop=function(p){const {x,y}=p;
 if(p.type==='oculto'){if(temS('o'+p.i)){R(x-11,y-4,22,12,'#5a3a1c');R(x-11,y-13,22,6,'#7a4a24');return}const d=dist(P.x,P.y,x,y);if(d<150){const a=Math.max(0,1-d/150);for(let i=0;i<4;i++){const t=(time*.8+i*.25)%1;c.globalAlpha=a*(1-t);O(x+Math.sin(i*2.3+time)*13,y+6-t*24,2.2,'#fff6b0')}c.globalAlpha=1;if(d<55){R(x-11,y-6,22,14,'#7a4a24');R(x-11,y-10,22,6,'#9a6232');R(x-11,y-2,22,3,'#e3b84b')}}return}
 if(p.type==='runa'){const on=temS('r'+p.i);E(x,y+12,14,5,'#0000004a');Pg([[x-10,y+12],[x-8,y-18],[x,y-27],[x+8,y-18],[x+10,y+12]],'#4a4658');c.strokeStyle=on?'#7dffb0':'#8a84a0';c.lineWidth=2;c.beginPath();c.moveTo(x,y-18);c.lineTo(x-5,y-6);c.lineTo(x+5,y-2);c.lineTo(x,y+7);c.stroke();if(on)O(x,y-6,15+Math.sin(time*3)*2,'#7dffb033');return}
 if(p.type==='xis'){if(temS('x')){E(x,y,14,8,'#2a1a10');return}if(!temMapa())return;c.strokeStyle='#d8302a';c.lineWidth=6;c.beginPath();c.moveTo(x-12,y-9);c.lineTo(x+12,y+9);c.moveTo(x+12,y-9);c.lineTo(x-12,y+9);c.stroke();return}
 if(p.type==='fenda'){R(x-16,y-28,32,44,'#6d665e');R(x-16,y-28,32,6,'#8d857a');c.strokeStyle='#1c1612';c.lineWidth=2;c.beginPath();c.moveTo(x-2,y-28);c.lineTo(x+4,y-14);c.lineTo(x-5,y-2);c.lineTo(x+2,y+15);if(p.golpes<3){c.moveTo(x+4,y-14);c.lineTo(x+14,y-6)}if(p.golpes<2){c.moveTo(x-5,y-2);c.lineTo(x-15,y+5)}c.stroke();return}
 if(p.type==='porta'){R(x-48,y-30,96,46,'#1b1722');for(let i=-44;i<48;i+=12){R(x+i,y-30,5,46,'#6a5a8a');R(x+i,y-30,1.5,46,'#a89ac8')}R(x-48,y-6,96,5,'#e3b84b');const n=SEG.runas.filter((_,i)=>temS('r'+i)).length;for(let i=0;i<3;i++)O(x-18+i*18,y-40,5,i<n?'#7dffb0':'#2a2438');return}
 if(p.type==='cofre'||p.type==='arcaz'){const a=temS(p.type==='cofre'?'c'+p.i:p.id);E(x,y+11,22,7,'#0000004a');R(x-18,y-6,36,20,'#7a4a24');R(x-18,a?y-24:y-15,36,a?8:11,'#9a6232');R(x-18,y,36,4,'#e3b84b');R(x-3,y-4,6,9,p.trava&&!temS('alav')?'#c8453d':'#ffe27a');if(a)R(x-15,y-9,30,5,'#1c1008');else O(x,y-4,24+Math.sin(time*3)*3,'#ffd23f1c');return}
 if(p.type==='relicario'){const a=temS('reliq');E(x,y+14,24,8,'#0000004a');R(x-18,y,36,14,'#8d857a');R(x-12,y-6,24,7,'#a8a498');if(!a){const h=Math.sin(time*2)*4;O(x,y-24+h,20,'#c89aff33');Pg([[x,y-40+h],[x+10,y-24+h],[x,y-10+h],[x-10,y-24+h]],'#c89aff')}return}
 if(p.type==='cachoeira'){R(x-20,y-76,40,20,'#6d665e');R(x-16,y-60,32,76,'#3f8ab8cc');for(let i=0;i<9;i++){const t=(time*.9+i*.13)%1;R(x-13+(i*7)%27,y-60+t*68,3,10,'#dff6ffcc')}E(x,y+16,26,8,'#bfeaff66');return}
 if(p.type==='vau'){R(x,y,T+1,T+1,'#2f6f9f');const w=Math.sin(time*1.6+y);R(x+6+w*4,y+9,13,2,'#ffffff55');E(x+16,y+20,6,3,'rgba(190,200,190,'+(.3+.2*Math.sin(time*3+y*.1))+')');return}
 if(p.type==='alavanca'){const on=temS('alav')||sequencia.includes(p.i);E(x,y+6,12,5,'#0000004a');R(x-9,y,18,7,'#6d665e');c.strokeStyle='#8a5a30';c.lineWidth=4;c.beginPath();c.moveTo(x,y+2);c.lineTo(x+(on?10:-10),y-16);c.stroke();O(x+(on?10:-10),y-17,4,on?'#7dffb0':'#c8453d');return}
 if(p.type==='estatua'){const a=temS('est');E(x,y+14,24,8,'#0000004a');R(x-16,y,32,14,'#7d766e');R(x-9,y-36,18,38,'#a8a296');O(x,y-44,9,'#b8b2a6');Pg([[x-10,y-50],[x-4,y-58],[x,y-52],[x+4,y-58],[x+10,y-50]],'#b8b2a6');R(x-16,y-32,7,20,'#918a80');R(x+9,y-46,5,34,'#918a80');const luz=!a&&noite();O(x-3,y-45,1.8,luz?'#8ff6ff':'#4a453e');O(x+3,y-45,1.8,luz?'#8ff6ff':'#4a453e');if(luz)O(x,y-30,28+Math.sin(time*2)*3,'#8ff6ff22');return}
 propS(p)};
const criaturaS=creature;
creature=function(f){if(!f.mundo)return criaturaS(f);const k=f.mundo,d=MUNDIAIS[k],{x,y}=f,w=f.flash>0,b=Math.sin(time*3)*4,K=(col)=>w?'#fff':col,s=P.x<x?-1:1;
 E(x,y+46,f.st==='fundo'?44:76,f.st==='fundo'?14:24,'#0007');
 if(f.st==='fundo'){for(let i=0;i<10;i++){const a=time*4+i*.63;E(x+Math.cos(a)*34,y+20+Math.sin(a)*14,9,6,'#c19a58')}return}
 for(let i=0;i<3;i++)E(x,y+40,86-i*20+Math.sin(time*2+i)*4,28-i*6,d.aura+'18');
 if(k==='campos'){const p=K('#7a7466'),m=K('#5c8a46');R(x-44,y+14,28,36,p);R(x+16,y+14,28,36,p);Pg([[x-52,y-44],[x-18,y-66],[x+26,y-64],[x+54,y-38],[x+38,y+20],[x-38,y+20]],p);for(const q of [-1,1]){R(x+q*66-16,y-40+b*q,32,30,p);R(x+q*70-18,y-8+b*q,36,46,K('#8d877a'))}R(x-18,y-86,36,28,K('#8d877a'));R(x-12,y-76,8,6,'#ffb327');R(x+4,y-76,8,6,'#ffb327');E(x-28,y-56,22,9,m);E(x+32,y-50,16,7,m);const ex=f.exposto>0;O(x,y-20,ex?18+b/2:9,ex?'#ffdf4a':'#7a4a20');if(ex)O(x,y-20,30,'#ffdf4a44')}
 else if(k==='neve'){const p=K('#dbeaf5'),a=K('#9fc4dc');E(x,y-6,54,48,p);for(const q of [-1,1]){E(x+q*58,y+2+b*q,18,38,a);for(const i of [-8,0,8])Pg([[x+q*58+i-3,y+36+b*q],[x+q*58+i,y+50+b*q],[x+q*58+i+3,y+36+b*q]],'#e8f8ff');R(x+q*24-13,y+32,26,18,a);Pg([[x+q*14,y-62],[x+q*46,y-98],[x+q*34,y-52]],K('#8a7a66'))}for(let i=-3;i<4;i++)Pg([[x+i*13-7,y-44],[x+i*13,y-72-(i&1)*10],[x+i*13+7,y-44]],'#bfeaff');E(x,y-40,30,24,a);R(x-18,y-48,10,7,'#123a6a');R(x+8,y-48,10,7,'#123a6a');E(x,y-24,22,13,'#10243a');for(let i=-16;i<20;i+=8)Pg([[x+i-3,y-34],[x+i,y-22],[x+i+3,y-34]],'#fff')}
 else if(k==='deserto'){const p=K('#c4922f'),v=K('#e8c87a');for(let i=8;i>0;i--){const ox=Math.sin(time*2.5+i*.7)*22;E(x-s*i*7+ox,y+34-i*1.5,30-i*1.8,19-i,p);E(x-s*i*7+ox,y+40-i*1.5,18-i,7-i*.5,v)}for(let i=0;i<6;i++){const ox=Math.sin(time*2+i*.5)*(6-i);E(x+ox+s*i*4,y+20-i*16,26-i,17,p);E(x+ox+s*i*4+s*9,y+22-i*16,11,11,v)}const hx=x+s*28+Math.sin(time*2+2.5),hy=y-78;for(const q of [-1,1])Pg([[hx-s*6,hy+q*4],[hx-s*34,hy+q*34],[hx+s*2,hy+q*18]],K('#a8501f'));E(hx+s*6,hy,32,22,p);for(const q of [-1,1]){R(hx+s*14-4,hy+q*9-4,9,7,'#ff2a1a');Pg([[hx+s*30,hy+q*6],[hx+s*44,hy+q*14],[hx+s*34,hy+q*15]],'#fff4d0')}}
 else if(k==='brasa'){const p=K('#2e1c20'),l=Math.sin(time*5)>0?'#ff7a27':'#ffb02e';for(const q of [-1,1]){R(x+q*26-15,y+12,30,40,p);R(x+q*64-15,y-34+b*q,30,66,p);O(x+q*64,y+36+b*q,22,p);O(x+q*64,y+36+b*q,9,l)}Pg([[x-52,y-52],[x+52,y-52],[x+30,y+20],[x-30,y+20]],p);c.strokeStyle=l;c.lineWidth=5;c.beginPath();c.moveTo(x-30,y-44);c.lineTo(x-6,y-24);c.lineTo(x-14,y-4);c.lineTo(x+4,y+16);c.moveTo(x+34,y-40);c.lineTo(x+10,y-22);c.lineTo(x+18,y);c.stroke();O(x,y-22,14+b/2,l);O(x,y-22,6,'#ffe27a');E(x,y-68,24,22,p);R(x-14,y-74,10,7,'#ffe000');R(x+4,y-74,10,7,'#ffe000');for(const q of [-1,1])Pg([[x+q*12,y-84],[x+q*40,y-106],[x+q*24,y-68]],'#5a3a30');for(let i=0;i<9;i++){const t=(time+i*.11)%1;O(x-40+i*10,y-60-t*50,4*(1-t)+1,l)}}
 else{const p=K('#3a2f7a'),h=b*2;for(let i=0;i<3;i++){c.strokeStyle=d.aura+'88';c.lineWidth=3;c.beginPath();c.ellipse(x,y-30+h,74-i*12,22+i*6,time*(.6+i*.3)+i,0,6.283);c.stroke()}Pg([[x,y-96+h],[x+40,y-40+h],[x+22,y+30+h],[x,y+14+h],[x-22,y+30+h],[x-40,y-40+h]],p);O(x,y-50+h,26,K('#e8e0ff'));O(x+10,y-56+h,22,p);O(x-8,y-48+h,5,'#1a0f40');for(const q of [-1,1])for(let i=0;i<3;i++){const a=time*1.5+i*2.1;O(x+q*(62+Math.cos(a)*8),y-40+i*22+Math.sin(a)*8+h,7-i,'#f0e8ff')}}
 label('★ '+d.n+' · fase '+f.fase+'/3 ★',x,y-118,d.aura,13)};
const desenharS=draw;
draw=function(){desenharS();if(!perigos.length&&!pocas.length&&nevasca<=0)return;const sw=vw/Z,sh=vh/Z,cx=Math.max(0,Math.min(W*T-sw,P.x-sw/2)),cy=Math.max(0,Math.min(H*T-sh,P.y-sh/2));c=g;g.save();g.setTransform(ratio*Z,0,0,ratio*Z,-cx*ratio*Z,-cy*ratio*Z);
 for(const p of pocas){if(p.atraso>0){O(p.x,p.y,34,'#ff6a1f40')}else{E(p.x,p.y,34,24,'#e2461acc');E(p.x+Math.sin(time*2+p.x)*8,p.y,16,11,'#ffb52ecc')}}
 for(const p of perigos){const q=1-p.t/p.max;O(p.x,p.y,p.r,'#ff30303a');g.strokeStyle=p.cor;g.lineWidth=2;g.beginPath();g.arc(p.x,p.y,p.r*q,0,6.283);g.stroke();if(q>.6){const h=(1-q)*600;O(p.x+h*.3,p.y-h,10,p.cor)}}g.restore();
 if(nevasca>0){g.fillStyle=P.mapa==='luna'?'#3a1a7a44':'#dff0ff30';g.fillRect(0,0,vw,vh);for(let i=0;i<120;i++)O((i*97+time*420)%vw,(i*61+time*180)%vh,1.6,'#ffffffbb')}};

/* ---------- diário, bestiário e conquistas ---------- */
const misS=PAGINAS.mis;
PAGINAS.mis=c=>{const k=P.mapa,d=MUNDIAIS[k],e=estadoM(k),falta=Math.max(0,e.quando-P.tempo);
 c.append(el('h2','Chefe mundial de '+REINOS[k]),el('p',d.h),linha(d.n,(vivoM()?'Está no mundo agora (ponto roxo no mapa)':P.lv<d.nv-6?'Desperta a partir do nível '+(d.nv-6):'Desperta em cerca de '+Math.ceil(falta/60)+' min de jogo')+' · recomendado nível '+d.nv+' · derrotado '+e.n+'×'),
  linha('Selos de Invocação: '+P.selos,'Fragmentos: '+P.frag+'/3 (elites deixam cair)',bt('Invocar aqui',invocar,!P.selos||!!vivoM())));
 const q=(n,f)=>Array.from({length:n},(_,i)=>i).filter(f).length,um=(id,txt)=>temS(id)?txt:'ainda não encontrado';
 c.append(el('h2','Descobertas de '+REINOS[k]),el('p','Observe o cenário: brilhos no chão, rochas rachadas, água, estátuas. Há um eremita escondido que conta histórias.'),
  linha('Baús secretos',q(5,i=>temS('o'+i))+' de '+SEG.ocultos.length+(temMapa()?temS('x')?' · tesouro enterrado achado':' · mapa completo: procure o X':' · 3 completam um mapa rasgado')),
  linha('Passagens ocultas',q(2,i=>temS('f'+i))+' de '+SEG.cofres.length),linha('Santuário','Runas: '+q(3,i=>temS('r'+i))+' de 3'+(temS('reliq')?' · relíquia recolhida':'')),
  linha('Relíquia antiga',um('est',RELIQ_N[k])+' · total '+reliquiasTotal()+' de 5'),linha('Outros lugares',['cach','ilha','mec'].filter(temS).length+' de 3 encontrados'));
 misS(c)};
const bestS=PAGINAS.best;
PAGINAS.best=c=>{bestS(c);c.append(el('h2','Chefes mundiais'));for(const k in MUNDIAIS){const d=MUNDIAIS[k],n=P.mb[k]?.n||0,viu=n||P.log.some(l=>l.includes(d.n));
 c.append(linha(viu?d.n:'???',viu?d.h+' '+d.dica+(n?' · Vitórias: '+n+' · Fraco: '+d.fraco[0]+' · Resiste: '+d.fraco[1]:''):'Ainda não visto em '+REINOS[k]))}};
for(const k in MUNDIAIS){const d=MUNDIAIS[k];CONQ.push(['m_'+k,d.titulo,'Derrote '+d.n,()=>P.mb[k]?.n>0,1000,d.titulo])}
CONQ.push(['santuario','Guardião das runas','Recolha a relíquia de um santuário',()=>P.reliquias>0,600,'Guardião das runas'],
 ['civil','Herdeiro dos antigos','Junte as cinco relíquias antigas',()=>reliquiasTotal()===5,3000,'Herdeiro'],
 ['guilda','Lenda da guilda','Chegue ao nível 10 em uma guilda',()=>maiorG()===10,2000,'Lenda'],
 ['fundador','Fundador','Funde sua própria guilda',()=>!!P.minhaG,200,'Fundador']);

const prepararS=preparar;
preparar=function(){const d={guildas:{},contratos:{},prazos:{},cont:{},segr:{},dicas:{},mb:{},mats:{},capas:{},histG:[],tempo:0,reliquias:0,moedasG:0,sede:0,selos:0,frag:0,fenixT:0,minhaG:null,expedicao:'',lamina:0,inicioG:Date.now(),modoDeus:0,codigos:{}};for(const k in d)if(P[k]===undefined)P[k]=d[k];prepararS()};
preparar();
