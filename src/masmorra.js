/* ===== Masmorras: 10 masmorras de 100 andares, um chefe a cada 10 =====
   Só o andar atual existe na memória, na faixa subterrânea do mapa (linhas 220 a 259). */

const ANDARES=100;
let masm=null,pertoCova=false,escadaT=0;
const chaveM=i=>P.mapa+i;
const forcaM=i=>1+ORDEM.indexOf(P.mapa)*.35+i*.15;
const ROMANOS=['I','II','III','IV','V','VI','VII','VIII','IX','X'];
const CHEFES_M=['lobo','bruxa','golem','yeti','escorpiao','dragao','cervo'];

function chefeDoAndar(i,andar){const t=andar/10,fm=forcaM(i),tpl=t===10?'rei':CHEFES_M[(ORDEM.indexOf(P.mapa)*2+i+t-1)%CHEFES_M.length],b=BOSS[tpl];
 const at=[...b.at];if(t>=4)at.push('volley');if(t>=7)at.push('summon','dash');
 return{...b,at,boss:tpl,masm:1,evento:1,t10:t,n:(t===10?'Senhor do Abismo':b.n.split(',')[0])+' '+ROMANOS[t-1],elite:'Chefe do andar '+andar,
  hp:Math.round((500*t+150*t*t)*fm),d:Math.round((16+9*t)*Math.sqrt(fm)),s:Math.round(b.s*(1+t*.03)),xp:Math.round(220*t*fm),g:Math.round(120*t*fm),r:b.r+Math.min(8,t)}}

/* gera o andar: salas em sequência ligadas por corredores, sempre alcançáveis */
function gerarAndar(i,andar){const chefe=andar%10===0;let s=(ORDEM.indexOf(P.mapa)*7919+i*613+andar*131+17)%2147483647;
 const rd=(a,b)=>(s=(s*16807)%2147483647,a+s%(b-a+1));
 for(let y=220;y<H;y++)map[y].fill(8);
 const cava=(x0,y0,w,h)=>{for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)if(y>222&&y<258)map[y][x]=0};
 const salas=[],n=chefe?3:rd(4,7);let x=14;
 for(let k=0;k<n;k++){const grande=chefe&&k===n-1,w=grande?22:rd(9,15),h=grande?20:rd(8,15),y=grande?232:rd(228,255-h);
  cava(x,y,w,h);salas.push({x,y,w,h,cx:x+(w>>1),cy:y+(h>>1)});x+=w+rd(4,8)}
 for(let k=1;k<salas.length;k++){const a=salas[k-1],b=salas[k],cotovelo=rd(0,1);
  const hz=y=>cava(Math.min(a.cx,b.cx)-1,y-1,Math.abs(b.cx-a.cx)+3,3),vt=cx=>cava(cx-1,Math.min(a.cy,b.cy)-1,3,Math.abs(b.cy-a.cy)+3);
  if(cotovelo){hz(a.cy);vt(b.cx)}else{vt(a.cx);hz(b.cy)}}
 for(const sl of salas)for(const [a,b] of [[sl.x,sl.y],[sl.x+sl.w-1,sl.y]])if(rd(0,2)===0)map[b][a]=15;
 return{salas,rd,chefe}}

function limparAndar(){foes=foes.filter(f=>!f.masm&&f.y<220*T);items=items.filter(o=>o.y<220*T);
 for(let k=props.length-1;k>=0;k--)if(props[k].masm)props.splice(k,1);shots=[];armadilhas=[];fx=[];parts=[]}

function irAndar(andar){limparAndar();masm.andar=andar;const {i}=masm,{salas,rd,chefe}=gerarAndar(i,andar),fm=forcaM(i),[,,,tipos,base]=CAVAS[i],nv=base+andar-1;
 const ini=salas[0],fim=salas[salas.length-1],pos=sl=>[(sl.x+rd(1,sl.w-2))*T+16,(sl.y+rd(1,sl.h-2))*T+16];
 const por=(type,x,y,extra)=>props.push({type,x,y,by:y,masm:1,...extra});
 por('saida',(ini.x+2)*T,ini.cy*T);por('escada',(fim.x+fim.w-3)*T,fim.cy*T);
 for(const sl of salas){por('torch',(sl.x+1)*T+16,sl.y*T+40);por('torch',(sl.x+sl.w-2)*T+16,sl.y*T+40)}
 /* armadilhas de espinhos, mais numerosas nos andares fundos */
 for(let k=0;k<Math.min(14,2+(andar/8|0));k++){const sl=salas[1+rd(0,salas.length-2)],[x,y]=pos(sl);por('espinho',x,y,{fase:rd(0,29)/10,by:y-20})}
 const qtd=chefe?6:10+Math.min(14,andar/5|0);
 for(let k=0;k<qtd;k++){const sl=salas[1+k%(salas.length-(chefe?2:1))],f=mk(tipos[k%2],...pos(sl));
  Object.assign(f,{masm:1,evento:1,nv,d:Math.round(f.d*(1+andar*.045)*Math.sqrt(fm)),xp:Math.round(f.xp*(1+andar*.08)*fm),g:Math.round(f.g*(1+andar*.06)*fm)});f.hp=f.max=Math.round(f.max*(1.2+andar*.14)*fm);
  if(!chefe&&k<andar/25){f.elite='Elite';f.hp=f.max=f.max*3;f.r+=4;f.xp*=3;f.g*=3}foes.push(f)}
 if(chefe){const d=chefeDoAndar(i,andar),x=fim.cx*T+16,y=fim.cy*T+16;foes.push({...d,x,y,hx:x,hy:y,max:d.hp,cd:1.5,dead:0,flash:0,st:'idle',i:0,t:0,nv:nv+3})}
 const tesouro=salas[1+rd(0,salas.length-2)],[tx,ty]=pos(tesouro);items.push({x:tx,y:ty,type:'estrela',id:'m'});
 P.x=(ini.x+4)*T;P.y=ini.cy*T+16;pet.x=P.x;pet.y=P.y;for(const a of aliados){a.x=P.x;a.y=P.y}escadaT=1;
 for(let y=220;y<H;y++)for(let x=0;x<W;x++){mg.fillStyle=MC[map[y][x]]||GROUND.caverna;mg.fillRect(x*2,y*2,2,2)}
 area=NOMES.caverna;toast(CAVAS[i][0]+' · andar '+andar+(chefe?' · CHEFE':''))}

function entrar(i,andar){const [nome]=CAVAS[i];masm={i,andar,mapa:P.mapa};naCava=i;montado=false;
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
 for(const p of props){if(!p.masm)continue;
  if(p.type==='espinho'&&(clock+p.fase)%3<1.1&&dist(P.x,P.y+8,p.x,p.y)<18)damage(14+masm.andar*1.2);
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
 if(P.y>=220*T){const i=Math.max(0,Math.min(1,Math.floor((P.x/T-6)/58))),[,ex,ey]=CAVAS[i];P.x=ex*T+16;P.y=(ey+2)*T;naCava=null}};
preparar();
