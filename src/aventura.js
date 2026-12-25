/* ===== Aventura: guildas, segredos escondidos, chefes mundiais e tela de abertura ===== */

const marcar=k=>{P.cont[k]=(P.cont[k]||0)+1};

/* ---------- guildas: organizações do mundo (o jogo é offline, os membros são do próprio jogo) ---------- */
const GUILDAS={
 lamina:{n:'Ordem da Lâmina',s:'⚔',cor:'#c8453d',d:'Guerreiros que limpam os reinos de criaturas.',bonus:l=>'+'+l*2+'% de dano',
  tarefas:[['mortes','Derrote criaturas',20],['elites','Cace criaturas raras (elites e campeões)',2],['chefes','Derrote chefes',1]],especial:['mundiais','Derrube um chefe mundial',1]},
 olho:{n:'Círculo do Olho',s:'👁',cor:'#8a6fe0',d:'Exploradores. No nível 3, marcam segredos no mapa.',bonus:l=>'+'+l*6+' de mana',
  tarefas:[['segredos','Descubra segredos',2],['andares','Desça andares de masmorra',5],['explorar','Explore ruínas e pedras de viagem',1]],especial:['reliquias','Encontre uma relíquia antiga (estátua ou santuário)',1]},
 balanca:{n:'Companhia da Balança',s:'⚖',cor:'#d9a62a',d:'Mercadores, coletores e pescadores.',bonus:l=>'+'+l*3+'% de ouro ganho',
  tarefas:[['coleta','Colete materiais',6],['peixes','Pesque',3],['baus','Abra baús e tesouros',3]],especial:['ouro','Junte ouro em aventuras',5000]},
 propria:{n:'Sua guilda',s:'👑',cor:'#5aa8ff',d:'',bonus:l=>'+'+l+'% de experiência',
  tarefas:[['mortes','Derrote criaturas',25],['andares','Desça andares de masmorra',5],['baus','Abra baús e tesouros',3]],especial:['mundiais','Derrube dois chefes mundiais',2]}};
const SIMBOLOS=['👑','🐉','🌙','🦅','🔥','❄','🐺','🌿'];
const DEGRAUS=[0,100,250,450,700,1000,1400,1900,2500,3200];
const PATENTES=['Aprendiz','Iniciado','Membro','Veterano','Guardião','Capitão','Comandante','Mestre','Grão-mestre','Lenda'];
const nivelG=k=>P.guildas[k]===undefined?0:DEGRAUS.filter(d=>P.guildas[k]>=d).length;
const maiorG=()=>Math.max(0,...Object.keys(GUILDAS).map(nivelG));
const infoG=k=>k==='propria'&&P.minhaG?{...GUILDAS.propria,...P.minhaG}:GUILDAS[k];
const hoje=()=>new Date().toISOString().slice(0,10),semana=()=>'S'+Math.floor((Date.now()/864e5+3)/7);
const cont=c=>P.cont[c]||0;
const qtdContrato=(k,i)=>{const [c,,q]=GUILDAS[k].tarefas[i];return c==='chefes'?q+Math.floor(nivelG(k)/5):Math.round(q*(1+(nivelG(k)-1)*.15))};
const contrato=k=>P.contratos[k];
function aceitar(k,i){P.contratos[k]={i,base:cont(GUILDAS[k].tarefas[i][0]),q:qtdContrato(k,i)};toast('Contrato aceito');save()}
const feito=k=>{const a=contrato(k);return a?Math.min(a.q,cont(GUILDAS[k].tarefas[a.i][0])-a.base):0};
/* missões com prazo: diária, semanal e a especial (uma só) */
function missao(k,tipo){const g=GUILDAS[k],chave=tipo==='diaria'?hoje():tipo==='semanal'?semana():'unica',id=k+':'+tipo;let m=P.prazos[id];
 if(!m||m.chave!==chave){const n=[...chave+k].reduce((a,c)=>a+c.charCodeAt(0),0)%3,[c,nome,q]=tipo==='especial'?g.especial:g.tarefas[n],mult=tipo==='semanal'?5:tipo==='diaria'?1:1;
  m=P.prazos[id]={chave,c,nome,q:c==='chefes'&&tipo==='semanal'?3:q*mult,base:cont(c),pago:0}}
 return m}
const andamento=m=>Math.max(0,Math.min(m.q,cont(m.c)-m.base));
const PREMIO={contrato:n=>[60+n*10,20],diaria:n=>[90+n*10,35],semanal:n=>[300+n*30,150],especial:()=>[500,300]};
function xpGuilda(k,rep){const antes=nivelG(k);P.guildas[k]+=rep;const n=nivelG(k),g=infoG(k);
 if(n>antes){histG(g.n+': '+PATENTES[n-1]+' (nível '+n+')');toast(g.n+' subiu para o nível '+n);if([3,5,7].includes(n))dar(novoItem(3));if(n===10){dar(novoItem(4));P.gold+=3000}}}
function histG(t){P.histG.unshift(new Date().toLocaleDateString('pt-BR')+' · '+t);P.histG.length=Math.min(P.histG.length,30);hist(t)}
function premiar(k,tipo){const n=nivelG(k),[rep,moedas]=PREMIO[tipo](n),mult=tipo==='semanal'?5:tipo==='especial'?8:1;P.moedasG+=moedas;gain(100*n*mult,80*n*mult);xpGuilda(k,rep);if(tipo!=='contrato')histG('Missão '+(tipo==='diaria'?'diária':tipo==='semanal'?'semanal':'especial')+' concluída na '+infoG(k).n);if(tipo==='especial')dar(novoItem(4));save()}
function entregar(k){const a=contrato(k);if(!a||feito(k)<a.q)return;delete P.contratos[k];P.pots++;premiar(k,'contrato')}

const forcaSemGuilda=RPG.forca;RPG.forca=function(){return forcaSemGuilda.call(RPG)*(1+nivelG('lamina')*.02)*(tem('furia')&&P.hp<maxHp()*.4?1.2:1)};
const mpSemGuilda=RPG.mp;RPG.mp=()=>mpSemGuilda()+nivelG('olho')*6;
const hpSemReliquia=RPG.hp;RPG.hp=()=>hpSemReliquia()+(P.reliquias||0)*30;
const tem=ef=>Object.values(P.eq||{}).some(i=>i&&i.ef===ef);
const ganhar=gain;gain=function(xp,gold){const g=Math.round(gold*(1+nivelG('balanca')*.03)*(tem('fortuna')?1.25:1));if(g>0)P.cont.ouro=cont('ouro')+g;ganhar(Math.round(xp*(1+nivelG('propria')*.01+P.sede*.05)),g)};
/* item único: não é vendido nem se perde com a mochila cheia */
function unico(nome,slot,ef){const item={slot,r:4,arma:slot==='arma'?CLASSES[P.cls].armas[0]:null,il:P.lv+4,n:nome,ef};P.inv.push(item);toast('Item único: '+nome);histG0(nome)}
const histG0=n=>hist('Obteve o item único '+n);

/* loja e sede */
const CAPAS=[['Capa dourada','#d9a62a'],['Capa de neve','#e8f4ff'],['Capa do eclipse','#24123f']];
const comprar=(custo,fn,nome)=>{if(P.moedasG<custo)return toast('Faltam moedas de guilda');P.moedasG-=custo;fn();toast(nome);save();abrirMenu()};
const OFERTAS=[[1,'Fragmentos de selo (3 viram um Selo de Invocação)',30,()=>ganharFrag()],[1,'5 minérios raros',40,()=>P.minerio+=5],[3,'Selo de Invocação de chefe mundial',140,()=>P.selos++],
 [4,'Couraça da Guilda (devolve dano)',260,()=>unico('Couraça da Guilda (espinhos)','armadura','espinhos')],[6,'Sinete da Guilda (+25% ouro)',320,()=>unico('Sinete da Guilda (fortuna)','anel','fortuna')]];

/* quadro de classificação: rivais controlados pelo jogo, que também crescem */
const RIVAIS=[['Punho de Ferro',900,120],['Corvos de Geada',500,90],['Filhos da Areia',260,60],['Lanterneiros',80,30]];
function ranking(){const s=Math.max(0,Math.floor((Date.now()-P.inicioG)/6048e5));return[...RIVAIS.map(([n,b,c])=>[n,b+c*s,0]),...Object.keys(GUILDAS).filter(nivelG).map(k=>[infoG(k).s+' '+infoG(k).n,P.guildas[k],1])].sort((a,b)=>b[1]-a[1])}

let noSalao=false;
ABAS.guil='Guildas';
function fundar(){noSalao=true;const c=$('tela').querySelector('section');c.textContent='';c.append(el('h2','Fundar sua guilda'));
 const nome=el('input');nome.maxLength=20;nome.placeholder='Nome da guilda';const desc=el('input');desc.maxLength=60;desc.placeholder='Descrição';let s=SIMBOLOS[0];const simb=el('div',undefined,'cores');
 for(const x of SIMBOLOS){const b=bt(x,()=>{s=x;simb.querySelectorAll('button').forEach(o=>o.className='');b.className='on'});b.style.width='40px';b.style.height='34px';simb.append(b)}
 c.append(nome,el('p',''),desc,simb,bt('Fundar · 500 ouro',()=>{if(!nome.value.trim())return toast('Dê um nome à guilda');if(P.gold<500)return toast('Faltam 500 de ouro');P.gold-=500;P.minhaG={n:nome.value.trim(),s,d:desc.value.trim()};P.guildas.propria=0;histG('Fundou a guilda '+P.minhaG.n);save();abrirMenu()}))}
PAGINAS.guil=c=>{c.append(el('h2','Guildas'),el('p',(noSalao?'Salão das Guildas. ':'Para entrar, pegar contratos, comprar ou receber, fale com o Escrivão no Salão das Guildas de uma capital. ')+'Moedas de guilda: '+P.moedasG+' · Sede nível '+P.sede+'/3'));
 for(const k in GUILDAS){const g=infoG(k),n=nivelG(k),t=el('h3',g.s+' '+g.n);t.style.color=g.cor;c.append(t);if(g.d)c.append(el('p',g.d));
  if(!n){c.append(linha(k==='propria'?'Crie sua própria organização':'Você não é membro','Bônus por nível: '+g.bonus(1),...(noSalao?[bt(k==='propria'?'Fundar':'Entrar',()=>{if(k==='propria')return fundar();P.guildas[k]=0;histG('Entrou na '+g.n);save();abrirMenu()})]:[])));continue}
  c.append(linha(PATENTES[n-1]+' · nível '+n+' de 10',(n<10?'Experiência '+P.guildas[k]+' de '+DEGRAUS[n]:'Experiência '+P.guildas[k])+' · bônus: '+g.bonus(n)));
  const a=contrato(k);
  if(a)c.append(linha('Contrato: '+g.tarefas[a.i][1],feito(k)+' de '+a.q,...(noSalao?[bt('Entregar',()=>{entregar(k);abrirMenu()},feito(k)<a.q),bt('Desistir',()=>{delete P.contratos[k];save();abrirMenu()})]:[])));
  else g.tarefas.forEach(([,nome],i)=>c.append(linha('Contrato: '+nome,'Meta: '+qtdContrato(k,i),...(noSalao?[bt('Aceitar',()=>{aceitar(k,i);abrirMenu()})]:[]))));
  for(const [tipo,rot] of [['diaria','Diária'],['semanal','Semanal'],['especial','Especial']]){const m=missao(k,tipo),v=andamento(m),[rep,moedas]=PREMIO[tipo](n);
   c.append(linha(rot+': '+m.nome,m.pago?'Concluída':v+' de '+m.q+' · '+moedas+' moedas e '+rep+' de experiência',...(noSalao&&!m.pago?[bt('Receber',()=>{m.pago=1;premiar(k,tipo);abrirMenu()},v<m.q)]:[])))}}
 if(noSalao){c.append(el('h2','Loja da guilda'));for(const [min,nome,custo,fn] of OFERTAS)c.append(linha(nome,custo+' moedas'+(maiorG()<min?' · exige nível '+min:''),bt('Comprar',()=>comprar(custo,fn,'Comprado'),maiorG()<min||P.moedasG<custo)));
  CAPAS.forEach(([nome,cor],i)=>c.append(linha(nome,'Aparência · '+(P.capas[i]?'sua':'80 moedas · exige nível 2'),bt(P.capas[i]?'Vestir':'Comprar',()=>{if(P.capas[i]){P.look.capa=cor;save();return toast('Capa vestida')}comprar(80,()=>{P.capas[i]=1;P.look.capa=cor},'Capa nova')},!P.capas[i]&&(maiorG()<2||P.moedasG<80)))));
  if(P.sede<3){const custo=[150,350,700][P.sede],min=[2,4,6][P.sede];c.append(linha('Melhorar a sede','+5% de experiência · '+custo+' moedas · exige nível '+min,bt('Melhorar',()=>comprar(custo,()=>{P.sede++;histG('Sede melhorada para o nível '+P.sede)},'Sede melhorada'),maiorG()<min||P.moedasG<custo)))}
  const ja=P.expedicao===semana();c.append(linha('Expedição da guilda','Semanal · exige nível 5 · andar 25 de uma masmorra, prêmio grande ao descer a escada',bt(ja?'Feita':'Partir',expedicao,ja||maiorG()<5)))}
 c.append(el('h2','Classificação'));ranking().forEach(([n,v,sua],i)=>{const l=linha((i+1)+'º '+n,v+' de experiência'+(sua?' · sua':''));if(sua)l.querySelector('b').style.color='var(--gold)';c.append(l)});
 c.append(el('h3','Histórico'),el('p',P.histG.join('\n')||'Nada ainda.'))};
function expedicao(){noSalao=false;fecharMenu();entrar(Math.random()*2|0,25);masm.exp=1;toast('Expedição da guilda: chegue à escada')}
const fecharSemGuilda=fecharMenu;fecharMenu=function(){noSalao=false;fecharSemGuilda()};
function salao(){noSalao=true;abrirMenu('guil')}
const falarG=talk;talk=function(n){if(n.role==='guilda')return salao();falarG(n)};
const chatG=chat;chat=function(n){if(n.role==='guilda')return salao();chatG(n)};
const povoarG=povoar;
povoar=function(k){povoarG(k);building(160,107,7,4,k,'Guildas');const n=npc('guilda','Escrivão das Guildas',163.5,112.3,'#3a4a7a','guilda');n.x0=n.x;n.y0=n.y;NPCS.push(n);
 for(let i=0;i<=P.sede;i++)for(const x of [159.4-i*.9,167.6+i*.9])props.push({type:'banner',x:x*T,y:111.2*T,by:111.2*T+10,style:k})};

/* ---------- segredos escondidos ---------- */
let SEG={cofres:[],ocultos:[],runas:[],xis:null,santuario:null},MUNDIAL_PONTOS=[];
const chaveS=id=>mapaPronto+':'+id,temS=id=>!!P.segr[chaveS(id)];
function achar(id,txt){P.segr[chaveS(id)]=1;marcar('segredos');hist(txt);toast(txt);beep(740,.5,'sine',.09);setTimeout(()=>beep(990,.6,'sine',.08),150);save()}
const pintarMini=(x,y)=>{mg.fillStyle=MC[map[y][x]]||GROUND[region(x,y)];mg.fillRect(x*2,y*2,2,2)};
const por=(x,y,t)=>{map[y][x]=t;pintarMini(x,y)};

function alcance(){const seen=new Uint8Array(W*H),st=[[150,116]];while(st.length){const [x,y]=st.pop(),n=x+y*W;if(x<1||x>=W-1||y<1||y>=219||seen[n]||!free(x,y))continue;seen[n]=1;st.push([x+1,y],[x-1,y],[x,y+1],[x,y-1])}return seen}

function montarSegredos(k){let s=4243+ORDEM.indexOf(k)*7001;const rd=(a,b)=>(s=(s*16807)%2147483647,a+s%(b-a+1));
 const m=MAPAS[k],usados=[[150,115,30],...Object.values(m.chefes).map(([x,y])=>[x,y,14]),...m.vilas.map(([,x,y])=>[x,y,16]),...m.cavas.map(c=>[c[1],c[2],8]),...m.ruinas.map(([x,y])=>[x,y,9]),...Object.values(m.saidas).map(l=>[...PONTOS[l],18])];
 /* acha um retângulo livre de estradas, povoados e outros pontos */
 const sitio=(w,h,alc)=>{for(let t=0;t<6000;t++){const x=rd(8,W-9-w),y=rd(8,208-h),cx=x+w/2,cy=y+h/2,r=Math.max(w,h)/2;
   if(usados.some(([a,b,d])=>dist(cx,cy,a,b)<d+r))continue;if(k==='campos'&&y<52&&x+w>96&&x<204)continue;
   let ok=true;for(let j=y-2;ok&&j<y+h+2;j++)for(let i=x-2;i<x+w+2;i++){const t2=map[j][i];if(t2===1||t2===11||t2===3||t2===13){ok=false;break}}
   if(ok&&alc&&!alc[(cx|0)+(cy|0)*W])ok=false;
   if(ok){usados.push([cx,cy,r+4]);return{x,y,w,h}}}return null};
 const limpa=(x0,y0,w,h)=>{for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)por(x,y,0)};
 /* sala fechada com uma entrada escondida no lado de baixo */
 const sala=(r,parede)=>{limpa(r.x-1,r.y-1,r.w+2,r.h+2);for(let i=0;i<r.w;i++){por(r.x+i,r.y,parede);por(r.x+i,r.y+r.h-1,parede)}for(let j=0;j<r.h;j++){por(r.x,r.y+j,parede);por(r.x+r.w-1,r.y+j,parede)}
   r.px=r.x+(r.w>>1);r.py=r.y+r.h-1;limpa(r.px-2,r.py+1,5,3)};
 SEG={cofres:[],ocultos:[],runas:[],xis:null,santuario:null};MUNDIAL_PONTOS=[];
 const san=sitio(13,11);if(san){sala(san,8);for(let i=-1;i<=1;i++)por(san.px+i,san.py,8);SEG.santuario=san}
 for(let i=0;i<2;i++){const r=sitio(8,7);if(r){sala(r,4);SEG.cofres.push(r)}}
 /* mundiais: três clareiras possíveis */
 for(let i=0;i<3;i++){const r=sitio(15,15);if(r){for(let j=0;j<15;j++)for(let q=0;q<15;q++)if(dist(q,j,7,7)<7.6)por(r.x+q,r.y+j,0);MUNDIAL_PONTOS.push([r.x+7,r.y+7])}}
 /* caverna atrás da cachoeira: a entrada fica coberta pela água */
 const cach=sitio(9,8);if(cach){sala(cach,4);por(cach.px,cach.py,0);SEG.cach=cach;props.push({type:'cachoeira',x:cach.px*T+16,y:cach.py*T+16,by:cach.py*T+34},{type:'arcaz',id:'cach',x:(cach.x+4)*T+16,y:(cach.y+2)*T+16,by:(cach.y+2)*T+16})}
 /* ilha cercada de água, com um vau quase invisível */
 const ilha=sitio(13,13);if(ilha){const cx=ilha.x+6,cy=ilha.y+6;limpa(ilha.x-1,ilha.y-1,15,15);for(let y=ilha.y;y<ilha.y+13;y++)for(let x=ilha.x;x<ilha.x+13;x++){const d=dist(x,y,cx,cy);if(d>3.4&&d<6.4)por(x,y,3)}
  for(let y=cy+3;y<=cy+7;y++){por(cx,y,0);props.push({type:'vau',x:cx*T,y:y*T,by:0})}SEG.ilha={cx,cy};props.push({type:'arcaz',id:'ilha',x:cx*T+16,y:cy*T+16,by:cy*T+16})}
 /* baú com mecanismo: três alavancas, na ordem que o eremita conhece */
 const mec=sitio(11,6);if(mec){limpa(mec.x,mec.y,11,6);SEG.ordem=[[0,2,1],[1,0,2],[2,1,0],[1,2,0],[2,0,1]][ORDEM.indexOf(k)];SEG.mec=mec;
  for(let i=0;i<3;i++)props.push({type:'alavanca',i,x:(mec.x+2+i*3)*T+16,y:(mec.y+4)*T,by:(mec.y+4)*T});props.push({type:'arcaz',id:'mec',trava:1,x:(mec.x+5)*T+16,y:(mec.y+1)*T+16,by:(mec.y+1)*T+16})}
 const alc=alcance(),ponto=()=>{const r=sitio(3,3,alc);if(!r)return null;limpa(r.x,r.y,3,3);return[r.x+1,r.y+1]};
 for(let i=0;i<5;i++){const p=ponto();if(p)SEG.ocultos.push(p)}
 for(let i=0;i<3;i++){const p=ponto();if(p)SEG.runas.push(p)}
 SEG.xis=ponto();
 SEG.estatua=ponto();SEG.eremita=ponto();
 if(SEG.estatua){const [x,y]=SEG.estatua;props.push({type:'estatua',x:x*T+16,y:y*T+10,by:y*T+10})}
 if(SEG.eremita){const [x,y]=SEG.eremita,n=npc('eremita','Eremita '+['Osric','Hulda','Nasir','Cael','Ithil'][ORDEM.indexOf(k)],x+.5,y+.5,'#6a5a3a','eremita');n.x0=n.x;n.y0=n.y;NPCS.push(n)}
 const em=(x,y,extra,type,by)=>{const px=x*T+16,py=y*T+16;props.push({type,x:px,y:py,by:by===undefined?py:by,...extra})};
 SEG.ocultos.forEach(([x,y],i)=>em(x,y,{i},'oculto'));SEG.runas.forEach(([x,y],i)=>em(x,y,{i},'runa'));
 if(SEG.xis)em(...SEG.xis,{},'xis',0);
 SEG.cofres.forEach((r,i)=>{if(temS('f'+i))por(r.px,r.py,0);else props.push({type:'fenda',i,x:r.px*T+16,y:r.py*T+16,by:r.py*T+33,golpes:3});em(r.x+(r.w>>1),r.y+2,{i},'cofre')});
 if(san){if(SEG.runas.every((_,i)=>temS('r'+i)))abrirSantuario();else props.push({type:'porta',x:san.px*T+16,y:san.py*T+16,by:san.py*T+33});em(san.px,san.y+3,{},'relicario')}}
function abrirSantuario(){const r=SEG.santuario;if(!r)return;for(let i=-1;i<=1;i++)por(r.px+i,r.py,11);const k=props.findIndex(p=>p.type==='porta');if(k>=0)props.splice(k,1)}

const carregarS=carregar;carregar=function(k){carregarS(k);montarSegredos(k)};
const dentro=(o,r)=>r&&o.x>r.x*T&&o.x<(r.x+r.w)*T&&o.y>r.y*T&&o.y<(r.y+r.h)*T;
const popularS=populate;
populate=function(){perigos=[];popularS();const salas=[SEG.santuario,...SEG.cofres];foes=foes.filter(f=>f.boss||!salas.some(r=>dentro(f,r)));
 const r=SEG.santuario,k=P.mapa,nv=NIVEIS[k][Object.keys(NIVEIS[k])[0]]+6;
 if(r&&!temS('reliq')){const tipo=MAPAS[k].cavas[0][3][0],x=r.px*T+16,y=(r.y+6)*T,f=mk(tipo,x,y),q=1+nv*.09;
  Object.assign(f,{nv,elite:'Guardião do santuário',guardiao:1,evento:1,r:26,d:Math.round(f.d*(1+nv*.05)),xp:f.xp*14,g:f.g*12});f.hp=f.max=Math.round(f.max*q*10);foes.push(f)}};

/* rocha rachada: três golpes abrem a passagem */
function golpearFenda(){const p=props.find(p=>p.type==='fenda'&&dist(P.x,P.y,p.x,p.y)<64);if(!p)return;p.golpes--;shake=.15;burst(p.x,p.y,'#a89c8c',14);beep(90,.15,'square',.08);
 if(p.golpes<=0){props.splice(props.indexOf(p),1);if(p.masm){por(p.tx,p.ty,0);marcar('segredos');hist('Achou uma sala secreta na masmorra');toast('Sala secreta!');beep(740,.5,'sine',.09)}else{const r=SEG.cofres[p.i];por(r.px,r.py,0);achar('f'+p.i,'Passagem oculta aberta!')}}}
let golpeT=0;
const atacarS=attack;attack=function(){if(!paused&&golpeT<=0){golpeT=ARMAS[P.weapon].cd+.1;golpearFenda()}atacarS()};

/* relíquias das civilizações antigas: uma por reino, na estátua */
const RELIQ_N={campos:'Selo do Primeiro Rei',neve:'Lágrima de Geada',deserto:'Escaravelho de Sahir',brasa:'Brasa Eterna',luna:'Fragmento da Lua'};
const reliquiasTotal=()=>ORDEM.filter(k=>P.segr[k+':est']).length;
const noite=()=>{const t=(clock%DAY)/DAY;return t>.6&&t<.93};
function eremita(n){const k=mapaPronto,dica=['Dizem que a estátua antiga só desperta quando o sol se cala.','O baú das três alavancas abre nesta ordem: '+SEG.ordem.map(i=>['esquerda','meio','direita'][i]).join(', ')+'.','Ouça a água. Nem toda cachoeira tem rocha atrás.','Há uma ilha que se alcança a pé, para quem olha o brilho das pedras na água.'];
 const i=P.dicas[k]||0;P.dicas[k]=(i+1)%4;const ops=[['Outra história',()=>eremita(n)]];
 if(reliquiasTotal()===5&&!P.lamina){if(k==='luna')ops.unshift(['Entregar as cinco relíquias',()=>{P.lamina=1;unico('Lâmina do Eclipse (vampira)','arma','vampiro');histG('Reuniu as cinco relíquias e forjou a Lâmina do Eclipse');dialog(n.n,'As cinco civilizações falam por essa lâmina. Ela bebe a vida de quem fere.',[])}])}
 dialog(n.n,dica[i]+'\n\nRelíquias antigas: '+reliquiasTotal()+' de 5'+(reliquiasTotal()===5&&!P.lamina?k==='luna'?'. Você as trouxe!':'. Leve-as ao eremita de Lunaris.':'.'),ops)}
const falarE=talk;talk=function(n){if(n.role==='eremita')return eremita(n);falarE(n)};
const chatE=chat;chat=function(n){if(n.role==='eremita')return eremita(n);chatE(n)};

/* prêmios dos baús especiais */
const ARCAZ={cach:()=>{unico('Elmo das Águas (fênix)','elmo','fenix');gain(200,400)},ilha:()=>{unico('Amuleto do Náufrago (fúria)','amuleto','furia');gain(200,700)},mec:()=>{unico('Couraça do Artífice (espinhos)','armadura','espinhos');P.minerio+=6;gain(200,500)}};
let sequencia=[],alavancaT=0;
function tickEspeciais(dt){alavancaT-=dt;const perto=(p,d)=>dist(P.x,P.y,p.x,p.y)<d;
 for(const p of props){
  if(p.type==='arcaz'&&!temS(p.id)&&perto(p,30)){if(p.trava&&!temS('alav')){if(!p.avisou){p.avisou=1;toast('Trancado. As alavancas controlam o fecho')}continue}achar(p.id,p.id==='cach'?'Gruta atrás da cachoeira!':p.id==='ilha'?'Tesouro da ilha escondida!':'O mecanismo cedeu!');ARCAZ[p.id]();marcar('baus')}
  if(p.type==='alavanca'&&!temS('alav')){if(!perto(p,22)){p.dentro=0;continue}if(p.dentro||alavancaT>0)continue;p.dentro=1;alavancaT=.4;beep(300+p.i*120,.15,'square',.07);
   if(SEG.ordem[sequencia.length]===p.i){sequencia.push(p.i);if(sequencia.length===3){P.segr[chaveS('alav')]=1;sequencia=[];toast('Algo destravou')}else toast('Clique '+sequencia.length+'/3')}else{sequencia=[];toast('Ordem errada: as alavancas voltaram')}}
  if(p.type==='estatua'&&!temS('est')&&perto(p,34)){if(noite()){achar('est','Relíquia antiga: '+RELIQ_N[mapaPronto]);marcar('reliquias');gain(400,300);dar(novoItem(3));P.selos++;toast('A estátua entregou um Selo de Invocação')}else if(!p.avisou){p.avisou=1;dialog('Estátua antiga','Uma inscrição gasta: "Volte quando o sol se calar."',[])}}}}
function tickSegredos(){if(masm)return;const perto=(x,y,d)=>dist(P.x,P.y,x,y)<d;
 for(const p of props){
  if(p.type==='oculto'&&!temS('o'+p.i)&&perto(p.x,p.y,24)){const n=SEG.ocultos.filter((_,i)=>temS('o'+i)).length;achar('o'+p.i,n<3?'Baú secreto: pedaço de mapa do tesouro '+(n+1)+'/3':'Baú secreto encontrado!');gain(80,120);P.minerio+=2;dar(novoItem(2));marcar('baus')}
  if(p.type==='runa'&&!temS('r'+p.i)&&perto(p.x,p.y,30)){const n=SEG.runas.filter((_,i)=>temS('r'+i)).length+1;achar('r'+p.i,'Runa antiga desperta '+n+'/'+SEG.runas.length);if(n===SEG.runas.length){abrirSantuario();toast('O santuário oculto se abriu');hist('Abriu o santuário oculto de '+REINOS[mapaPronto])}}
  if(p.type==='xis'&&temMapa()&&!temS('x')&&perto(p.x,p.y,24)){achar('x','Tesouro enterrado desenterrado!');gain(300,900);dar(novoItem(3));dar(novoItem(3));P.pots+=3;marcar('baus')}
  if(p.type==='cofre'&&!temS('c'+p.i)&&perto(p.x,p.y,28)){achar('c'+p.i,'Câmara secreta saqueada!');gain(200,450);dar(novoItem(3));P.minerio+=4;P.mpots+=2;marcar('baus')}
  if(p.type==='relicario'&&!temS('reliq')&&perto(p.x,p.y,30)){if(foes.some(f=>f.guardiao&&!f.dead)){if(!p.avisou){p.avisou=1;toast('O guardião protege a relíquia')}continue}
   achar('reliq','Relíquia do santuário: +30 de vida máxima');marcar('reliquias');P.selos++;P.reliquias=(P.reliquias||0)+1;dar(novoItem(4));gain(500,500);P.hp=maxHp();marcar('baus')}}}
const temMapa=()=>[0,1,2,3,4].filter(i=>temS('o'+i)).length>=3;

