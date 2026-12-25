/* ===== Masmorras: 10 masmorras de 100 andares, um chefe a cada 10, salas secretas e armadilhas =====
   Só o andar atual existe na memória, na faixa subterrânea do mapa (linhas 220 a 259). */

const ANDARES=100;
let masm=null,pertoCova=false,escadaT=0;
const chaveM=i=>P.mapa+i;
const forcaM=i=>1+ORDEM.indexOf(P.mapa)*.35+i*.15;
const ROMANOS=['I','II','III','IV','V','VI','VII','VIII','IX','X'];
const CHEFES_M=['lobo','bruxa','golem','yeti','escorpiao','dragao','cervo'];

/* a força dos monstros acompanha a do jogador: sempre o dobro */
const vidaAlvo=()=>maxHp()*2,golpeAlvo=()=>Math.min(RPG.dmg(ARMAS[P.weapon].m)*2,maxHp()*.35);

function chefeDoAndar(i,andar){const t=andar/10,tpl=t===10?'rei':CHEFES_M[(ORDEM.indexOf(P.mapa)*2+i+t-1)%CHEFES_M.length],b=BOSS[tpl],fm=forcaM(i);
 const at=[...b.at];if(t>=4)at.push('volley');if(t>=7)at.push('summon','dash');
 return{...b,at,boss:tpl,masm:1,evento:1,t10:t,n:(t===10?'Senhor do Abismo':b.n.split(',')[0])+' '+ROMANOS[t-1],elite:'Chefe do andar '+andar,
  hp:Math.round(vidaAlvo()*(3+t)*(t===10?2:1)),d:Math.round(Math.min(golpeAlvo()*1.15,maxHp()*(.3+.02*t))),s:Math.round(b.s*(1+t*.03)),xp:Math.round(300*t*fm),g:Math.round(160*t*fm),r:b.r+Math.min(8,t)}}

/* gera o andar: salas em duas fileiras, em zigue-zague, com salas secretas atrás de paredes rachadas */
function gerarAndar(i,andar){const chefe=andar%10===0;let s=(ORDEM.indexOf(P.mapa)*7919+i*613+andar*131+17)%2147483647;
 const rd=(a,b)=>(s=(s*16807)%2147483647,a+s%(b-a+1));
 for(let y=220;y<H;y++)map[y].fill(8);
 const cava=(x0,y0,w,h)=>{for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)if(y>222&&y<258&&x>0&&x<W-1)map[y][x]=0};
 const C=chefe?4:rd(6,8),secretas=[1+rd(0,C-3)];if(!chefe){let o=1+rd(0,C-3);if(o===secretas[0])o=secretas[0]===1?C-2:secretas[0]-1;secretas.push(o)}
 const salas=[],ocultas=[],fendas=[];let fila=rd(0,1);
 const sala=(c,r)=>{const w=rd(10,14),h=rd(9,12),x=8+c*20+rd(0,3),y=r?255-h:224+rd(0,1);cava(x,y,w,h);return{x,y,w,h,cx:x+(w>>1),cy:y+(h>>1),r}};
 const liga=(a,b)=>{cava(Math.min(a.cx,b.cx)-1,a.cy-1,Math.abs(b.cx-a.cx)+3,3);cava(b.cx-1,Math.min(a.cy,b.cy)-1,3,Math.abs(b.cy-a.cy)+3)};
 let ant=null;const nova=sl=>{if(ant)liga(ant,sl);salas.push(sl);ant=sl};
 for(let c=0;c<C;c++){const a=sala(c,fila);nova(a);
  if(secretas.includes(c)){const h=rd(7,9),w=rd(8,11),r=1-fila,x=a.cx-(w>>1),y=r?256-h:224;cava(x,y,w,h);ocultas.push({x,y,w,h,cx:a.cx,cy:y+(h>>1)});
   const de=r?a.y+a.h:y+h,ate=r?y:a.y;for(let k=de;k<ate;k++)map[k][a.cx]=0;const fy=(de+ate)>>1;map[fy][a.cx]=4;fendas.push([a.cx,fy])}
  else{fila=1-fila;const b=sala(c,fila);nova(b)}}
 if(chefe){const x=8+C*20+2,y=228;cava(x,y,24,22);nova({x,y,w:24,h:22,cx:x+12,cy:y+11,r:0})}
 for(const sl of salas)for(const [a,b] of [[sl.x,sl.y],[sl.x+sl.w-1,sl.y]])if(rd(0,2)===0)map[b][a]=15;
 return{salas,ocultas,fendas,rd,chefe}}

function limparAndar(){foes=foes.filter(f=>!f.masm&&f.y<220*T);items=items.filter(o=>o.y<220*T);
 for(let k=props.length-1;k>=0;k--)if(props[k].masm)props.splice(k,1);shots=[];armadilhas=[];fx=[];parts=[]}

function irAndar(andar){limparAndar();masm.andar=andar;const {i}=masm,{salas,ocultas,fendas,rd,chefe}=gerarAndar(i,andar),fm=forcaM(i),[,,,tipos,base]=CAVAS[i],nv=base+andar-1;
 const ini=salas[0],fim=salas[salas.length-1],pos=sl=>[(sl.x+rd(1,sl.w-2))*T+16,(sl.y+rd(1,sl.h-2))*T+16];
 const por=(type,x,y,extra)=>props.push({type,x,y,by:y,masm:1,...extra});
 por('saida',(ini.x+2)*T,ini.cy*T);por('escada',(fim.x+fim.w-3)*T,fim.cy*T);
 for(const sl of [...salas,...ocultas]){por('torch',(sl.x+1)*T+16,sl.y*T+40);por('torch',(sl.x+sl.w-2)*T+16,sl.y*T+40)}
 for(const [x,y] of fendas)por('fenda',x*T+16,y*T+16,{tx:x,ty:y,golpes:3,by:y*T+33});
 /* armadilhas: espinhos, jatos de fogo e lançadores de dardos */
 const meio=salas.slice(1,chefe?-1:undefined);
 for(let k=0;k<Math.min(44,14+(andar/3|0));k++){const sl=meio[k%meio.length],[x,y]=pos(sl);por(k%3===2?'jato':'espinho',x,y,{fase:rd(0,29)/10,by:y-20})}
 for(let k=0;k<Math.min(8,3+(andar/12|0));k++){const sl=meio[(k*3+1)%meio.length];por('dardo',sl.x*T+10,(sl.y+rd(2,sl.h-3))*T+16,{fase:rd(0,20)/10})}
 const qtd=chefe?10:Math.min(34,salas.length*2+(andar/6|0));
 for(let k=0;k<qtd;k++){const sl=salas[1+k%(salas.length-(chefe?2:1))],f=mk(tipos[k%2],...pos(sl));
  Object.assign(f,{masm:1,evento:1,escalado:1,nv,d:Math.round(golpeAlvo()),xp:Math.round(f.xp*(2+andar*.1)*fm),g:Math.round(f.g*(1.5+andar*.06)*fm)});f.hp=f.max=Math.round(vidaAlvo());
  if(!chefe&&k<1+andar/20){f.elite='Elite';f.hp=f.max=f.max*2;f.r+=4;f.xp*=3;f.g*=3}foes.push(f)}
 if(chefe){const d=chefeDoAndar(i,andar),x=fim.cx*T+16,y=fim.cy*T+16;foes.push({...d,x,y,hx:x,hy:y,max:d.hp,cd:1.5,dead:0,flash:0,st:'idle',i:0,t:0,nv:nv+3})}
 const tesouro=salas[1+rd(0,salas.length-2)],[tx,ty]=pos(tesouro);items.push({x:tx,y:ty,type:'estrela',id:'m'});
 for(const sl of ocultas)for(const d of [-2,0,2])items.push({x:(sl.cx+d)*T+16,y:sl.cy*T+16,type:'estrela',id:'ms'});
 P.x=(ini.x+4)*T;P.y=ini.cy*T+16;pet.x=P.x;pet.y=P.y;for(const a of aliados){a.x=P.x;a.y=P.y}escadaT=1;
 for(let y=220;y<H;y++)for(let x=0;x<W;x++){mg.fillStyle=MC[map[y][x]]||GROUND.caverna;mg.fillRect(x*2,y*2,2,2)}
 area=NOMES.caverna;toast(CAVAS[i][0]+' · andar '+andar+(chefe?' · CHEFE':''))}

function entrar(i,andar){const [nome]=CAVAS[i];masm={i,andar,mapa:P.mapa};P.masmI=i;naCava=i;montado=false;
 if(!P.achados['c'+chaveM(i)]){P.achados['c'+chaveM(i)]=1;hist('Descobriu '+nome)}irAndar(andar)}
function sair(paraEntrada){if(!masm)return;const [,ex,ey]=CAVAS[masm.i];masm=null;naCava=null;limparAndar();
 if(paraEntrada){P.x=ex*T+16;P.y=(ey+2)*T;pet.x=P.x;pet.y=P.y;pertoCova=true}save()}

/* escolha do andar na boca da masmorra */
function abrirMasmorra(i){const k=chaveM(i),liberado=P.abismo[k]||1,ops=[['Andar 1',()=>entrar(i,1)]];
 const pontos=[];for(let a=11;a<=Math.min(91,liberado);a+=10)pontos.push(a);
 for(const a of pontos)ops.push(['Andar '+a,()=>entrar(i,a)]);
 dialog(CAVAS[i][0],'100 andares. Um chefe a cada 10, cada um mais forte.\nMaior andar liberado: '+Math.min(ANDARES,liberado)+'. Vencer um chefe libera um novo ponto de partida.\nNível recomendado no andar 1: '+CAVAS[i][4]+'.',ops)}

portais=function(){
 if(!masm){const p=props.find(p=>p.type==='cova'&&dist(P.x,P.y,p.x,p.y+8)<34);if(!p){pertoCova=false}else if(!pertoCova){pertoCova=true;abrirMasmorra(p.i)}
  SEGREDOS.forEach(([x,y],n)=>{const id='s'+P.mapa+n;if(!P.achados[id]&&dist(P.x,P.y,x*T+16,y*T)<80){P.achados[id]=1;toast('Ruína secreta descoberta!');hist('Descobriu uma ruína secreta');gain(150,100);dar(novoItem(3));save()}})}};

const atualizarAndar=update;
update=function(dt){atualizarAndar(dt);if(!masm||paused)return;
 if(P.y<220*T||P.mapa!==masm.mapa){sair(false);return} /* morreu ou viajou */
 escadaT-=dt;
 for(const f of foes)if(f.add&&!f.escalado){Object.assign(f,{escalado:1,masm:1,evento:1,d:Math.round(golpeAlvo())});f.hp=f.max=Math.round(vidaAlvo())}
 for(const p of props){if(!p.masm)continue;
  if(p.type==='espinho'&&(clock+p.fase)%3<1.1&&dist(P.x,P.y+8,p.x,p.y)<18)damage(maxHp()*.1+P.ar*4);
  if(p.type==='jato'&&(clock+p.fase)%3.4<1&&dist(P.x,P.y+8,p.x,p.y)<28)damage(maxHp()*.13+P.ar*4);
  if(p.type==='dardo'){const antes=(clock-dt+p.fase)%2.4,agora=(clock+p.fase)%2.4;if(agora<antes&&dist(P.x,P.y,p.x,p.y)<420)shots.push({x:p.x+14,y:p.y,vx:230,vy:0,d:maxHp()*.09+P.ar*4,t:2,arrow:1})}
  if(escadaT>0)continue;
  if(p.type==='saida'&&dist(P.x,P.y,p.x,p.y)<26){sair(true);return}
  if(p.type==='escada'&&dist(P.x,P.y,p.x,p.y)<28){escadaT=1.5;
   if(foes.some(f=>f.masm&&f.boss&&!f.dead))toast('A escada está selada: derrote o chefe');
   else if(masm.andar<ANDARES){irAndar(masm.andar+1);save()}
   else dialog('Fundo do abismo','Você venceu os 100 andares de '+CAVAS[masm.i][0]+'!',[['Voltar à superfície',()=>sair(true)]]);return}}};

/* recompensa e ponto de controle dos chefes */
const ferirAndar=hurt;
hurt=function(f,dmg){const vivo=!f.dead;ferirAndar(f,dmg);if(!vivo||!f.dead||!f.masm||!f.boss||!masm)return;
 const k=chaveM(masm.i),a=masm.andar;shots=[];shake=.6;P.abismo[k]=Math.max(P.abismo[k]||1,a+1);dar(novoItem(f.t10>=7?4:3,f.nv));P.pots+=2;P.mpots+=1;
 hist('Andar '+a+' de '+CAVAS[masm.i][0]+' vencido');toast('Chefe derrotado! A escada se abriu');
 if(a===ANDARES){P.abismos++;dar(novoItem(4,f.nv));dar(novoItem(4,f.nv));P.gold+=5000}save()};

/* desenho da escada e dos espinhos */
const propAndar=prop;
prop=function(p){const {x,y}=p;
 if(p.type==='escada'){const fechada=foes.some(f=>f.masm&&f.boss&&!f.dead);E(x,y,26,15,'#0007');for(let k=0;k<4;k++)R(x-18+k*3,y-9+k*5,36-k*6,4,fechada?'#5a4a4a':'#b0a490');if(fechada){for(let k=-15;k<=15;k+=10)R(x+k,y-14,3,28,'#c8453d')}label(fechada?'Selada':'Descer',x,y-18,fechada?'#ff8a80':'#ffe9a0',12);return}
 if(p.type==='espinho'){const alto=(clock+p.fase)%3<1.1,perto=(clock+p.fase)%3>2.5;R(x-13,y-9,26,18,perto?'#5a2a2a':'#2a2426');for(const i of [-8,0,8])for(const j of [-3,6])if(alto)Pg([[x+i-3,y+j],[x+i,y+j-13],[x+i+3,y+j]],'#d8dce4');else O(x+i,y+j,1.8,'#777');return}
 if(p.type==='jato'){const t=(clock+p.fase)%3.4,on=t<1;E(x,y+4,17,10,'#1a1012');E(x,y+4,11,6,on?'#ff7a27':t>2.7?'#8a2a14':'#3a2420');if(on)for(let k=0;k<5;k++){const h=(time*3+k/5)%1;O(x+Math.sin(k*2+time*9)*8,y-h*34,9*(1-h)+2,h<.4?'#ffd23fcc':'#ff5a1faa')}return}
 if(p.type==='dardo'){R(x-8,y-9,16,18,'#3a3440');O(x+6,y,4,'#0b0809');R(x-8,y-9,16,4,'#6a6277');return}
 propAndar(p)};
const hudAndar=hud;
hud=function(dt){hudAndar(dt);if(masm){const t='Andar '+masm.andar+'/100 · '+CAVAS[masm.i][0];if($('quest').textContent!==t)$('quest').textContent=t}};

CONQ.push(['abismo','Senhor do abismo','Vença os 100 andares de uma masmorra',()=>P.abismos>0,5000,'Senhor do Abismo']);
const misAndar=PAGINAS.mis;
PAGINAS.mis=c=>{misAndar(c);c.append(el('h3','Masmorras de '+REINOS[P.mapa]));CAVAS.forEach(([nome],i)=>{const m=P.abismo[chaveM(i)]||1;c.append(linha(nome,'Andar liberado: '+Math.min(ANDARES,m)+' de 100 · chefes vencidos: '+Math.min(10,Math.floor((m-1)/10))+' de 10'))})};

/* save: quem fecha o jogo dentro de um andar volta para a boca da masmorra */
const prepararAndar=preparar;
preparar=function(){prepararAndar();if(P.abismo===undefined)P.abismo={};if(P.abismos===undefined)P.abismos=0};
const popularAndar=populate;
populate=function(){masm=null;pertoCova=true;for(let k=props.length-1;k>=0;k--)if(props[k].masm)props.splice(k,1);popularAndar();
 if(P.y>=220*T){const i=P.masmI||0,[,ex,ey]=CAVAS[i];P.x=ex*T+16;P.y=(ey+2)*T;naCava=null}};
preparar();
