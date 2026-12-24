/* ===== Sistemas de RPG: classes, habilidades, inventário, menus, missões, cavernas e eventos ===== */

/* ---------- classes ---------- */
/* habilidade: [nome, tipo, força, mana, recarga, cor, descrição] */
const S=(n,t,p,m,cd,c,d)=>({n,t,p,m,cd,c,d});
const CLASSES={
 guerreiro:{n:'Guerreiro',d:'Corpo a corpo com espada e escudo.',cor:'#b5433a',hp:1.15,mp:.8,dmg:1.05,def:2,spd:1,armas:['espada','machado','lanca'],
  s:[S('Golpe giratório','area',1.6,10,4,'#ffd27a','Atinge todos ao redor'),S('Investida','dash',2,14,6,'#ff9a5a','Avança ferindo quem estiver no caminho'),S('Grito de guerra','buff',1.5,18,16,'#ff5a3c','+50% de dano por 8 s')],
  p:['Pele dura','Braço forte','Fôlego'],esp:[['Mestre de armas','dmg',.2],['Muralha','def',6]]},
 cavaleiro:{n:'Cavaleiro',d:'Defesa alta e proteção.',cor:'#8f9aa8',hp:1.3,mp:.9,dmg:.95,def:5,spd:.93,armas:['espada','lanca'],
  s:[S('Escudo sagrado','shield',.7,14,12,'#bfe0ff','Reduz 70% do dano por 6 s'),S('Impacto do escudo','cone',1.8,10,5,'#cfd8e8','Golpe frontal que empurra'),S('Estandarte','heal',.35,22,18,'#ffe9a0','Recupera 35% da vida')],
  p:['Armadura pesada','Vigor','Vigília'],esp:[['Guardião','hp',.25],['Lanceiro real','dmg',.18]]},
 assassino:{n:'Assassino',d:'Velocidade, mobilidade e golpes críticos.',cor:'#4b3f5e',hp:.85,mp:1,dmg:1.05,def:0,spd:1.16,armas:['adagas','espada'],crit:.15,
  s:[S('Passo sombrio','dash',2.4,12,4,'#a070ff','Atravessa inimigos cortando'),S('Leque de lâminas','proj',.9,14,6,'#d0d0ff','Lança 7 facas'),S('Instinto letal','buff',1.8,20,18,'#ff3c7a','+80% de dano por 8 s')],
  p:['Precisão','Reflexos','Veneno'],esp:[['Sombra','spd',.12],['Carrasco','crit',.18]]},
 mago:{n:'Mago',d:'Magia elemental à distância.',cor:'#3f5fbf',hp:.8,mp:1.6,dmg:1,def:0,spd:1,armas:['cajado'],magic:1,
  s:[S('Bola de fogo','proj1',2.4,12,1.5,'#ff7a27','Projétil que atravessa'),S('Nova de gelo','area',1.8,20,7,'#8fe4ff','Fere e congela ao redor'),S('Tempestade arcana','rain',2.6,35,14,'#c89aff','Raios sobre vários inimigos')],
  p:['Sabedoria','Foco arcano','Barreira'],esp:[['Piromante','dmg',.22],['Arcanista','mp',.4]]},
 arqueiro:{n:'Arqueiro',d:'Precisão, armadilhas e longo alcance.',cor:'#4d7a38',hp:.9,mp:1,dmg:1,def:0,spd:1.08,armas:['arco'],crit:.08,
  s:[S('Flechas múltiplas','proj',1,10,3,'#d8c08a','Dispara 7 flechas'),S('Armadilha','trap',3,12,6,'#c8a060','Explode quando um inimigo pisa'),S('Chuva de flechas','rain',2.2,26,12,'#ffe9a0','Acerta vários inimigos')],
  p:['Olho de águia','Pés leves','Couro reforçado'],esp:[['Atirador','crit',.15],['Patrulheiro','spd',.12]]},
 paladino:{n:'Paladino',d:'Combate e poderes sagrados.',cor:'#d9b34a',hp:1.15,mp:1.15,dmg:1,def:3,spd:.97,armas:['espada','machado'],
  s:[S('Luz curativa','heal',.4,18,9,'#fff0a0','Recupera 40% da vida'),S('Consagração','area',1.9,18,7,'#ffd23f','Luz que queima ao redor'),S('Juízo','rain',2.8,30,14,'#fff6c8','Colunas de luz')],
  p:['Fé','Devoção','Bênção'],esp:[['Templário','dmg',.18],['Santo','hp',.2]]},
 necromante:{n:'Necromante',d:'Magia sombria e invocações.',cor:'#3d6b52',hp:.9,mp:1.5,dmg:.95,def:0,spd:1,armas:['cajado'],magic:1,
  s:[S('Erguer mortos','summon',1,22,10,'#8dff9a','Invoca esqueletos aliados'),S('Dreno de vida','drain',1.6,16,6,'#9a3cff','Fere e cura você'),S('Praga','area',2.2,26,10,'#7acc3a','Nuvem mortal ao redor')],
  p:['Pacto sombrio','Legião','Essência'],esp:[['Lich','mp',.35],['Senhor dos ossos','summon',2]]},
 berserker:{n:'Berserker',d:'Força bruta e impacto.',cor:'#8a2a20',hp:1.2,mp:.7,dmg:1.2,def:0,spd:1.03,armas:['machado','espada'],
  s:[S('Esmagar','area',2.2,12,6,'#ff6a3c','Terremoto ao redor'),S('Salto brutal','dash',2.6,14,7,'#ffb050','Salta sobre os inimigos'),S('Fúria','buff',2,20,20,'#ff2010','Dobra o dano por 8 s')],
  p:['Sede de sangue','Músculos','Teimosia'],esp:[['Destruidor','dmg',.25],['Imortal','hp',.3]]}};
/* efeito de cada passiva, por posição: +dano, +vida, +defesa (por nível) */
const PASS=[['dmg',.05,'+5% de dano'],['hp',.06,'+6% de vida'],['def',2,'+2 de defesa']];
const ATR={for:['Força','+3% de dano de arma'],vig:['Vigor','+12 de vida'],agi:['Agilidade','+1% rapidez e crítico'],int:['Intelecto','+4% de habilidade, +5 mana']};

ARMAS.arco={n:'Arco',m:.95,cd:.42,reach:260,arc:0,ranged:'flecha'};
ARMAS.cajado={n:'Cajado',m:.9,cd:.45,reach:240,arc:0,ranged:'orbe'};

/* ---------- itens ---------- */
const RAR=[['Comum','#d8d2c0',1],['Incomum','#6fd46a',1.5],['Raro','#5aa8ff',2.2],['Épico','#c070ff',3.2],['Lendário','#ffa62b',4.8]];
const SLOTS={arma:['Arma','dmg',.05],armadura:['Armadura','def',2],elmo:['Elmo','hp',14],anel:['Anel','crit',.015],amuleto:['Amuleto','mp',10]};
const ARMA_NOME={espada:'Espada',machado:'Machado',lanca:'Lança',adagas:'Adagas',arco:'Arco',cajado:'Cajado'};
const SUFIXO=[['de ferro','do andarilho','de bronze'],['do lobo','da patrulha','de aço'],['de Geada','de Sahir','das runas'],['de Brasa','lunar','do dragão'],['do Eclipse','do Primeiro Rei','das Cinzas']];
function novoItem(min,lvl){let r=min||0;while(r<4&&Math.random()<.22)r++;
 const slot=Object.keys(SLOTS)[Math.random()*5|0],arma=slot==='arma'?CLASSES[P.cls].armas[0]:null,q=SUFIXO[r][Math.random()*3|0];
 return{slot,r,arma,il:lvl||P.lv,n:(arma?ARMA_NOME[arma]:SLOTS[slot][0])+' '+q}}
const valorItem=i=>{const [,k,v]=SLOTS[i.slot];const x=v*RAR[i.r][2]*(1+i.il*.06);return k==='dmg'||k==='crit'?x:Math.round(x)};
const textoItem=i=>{const k=SLOTS[i.slot][1],v=valorItem(i);return{dmg:'+'+Math.round(v*100)+'% dano',def:'+'+v+' defesa',hp:'+'+v+' vida',crit:'+'+Math.round(v*100)+'% crítico',mp:'+'+v+' mana'}[k]};
const preco=i=>Math.round(12*RAR[i.r][2]*RAR[i.r][2]*(1+i.il*.1));
function dar(item){if(P.inv.length>=40){P.gold+=preco(item);toast('Mochila cheia: item vendido');return}P.inv.push(item);toast(RAR[item.r][0]+': '+item.n);if(item.r>=3)hist('Encontrou '+item.n+' ('+RAR[item.r][0]+')')}

/* ---------- atributos derivados ---------- */
function bonus(k){let v=0;for(const s in P.eq){const i=P.eq[s];if(i&&SLOTS[s][1]===k&&(!i.arma||CLASSES[P.cls].armas.includes(i.arma)))v+=valorItem(i)}
 PASS.forEach(([pk,pv],n)=>{if(pk===k)v+=pv*(P.pas[n]||0)});
 if(P.esp!==null){const e=CLASSES[P.cls].esp[P.esp];if(e[1]===k)v+=e[2]}
 return v}
const RPG={
 hp:()=>Math.round((100+(P.lv-1)*18+P.atr.vig*12+(P.acc.amuleto?50:0))*CLASSES[P.cls].hp*(1+(P.pas[1]||0)*.06+(P.esp!==null&&CLASSES[P.cls].esp[P.esp][1]==='hp'?CLASSES[P.cls].esp[P.esp][2]:0))+flat('elmo')),
 mp:()=>Math.round((50+(P.lv-1)*6+P.atr.int*5+(P.acc.anel?30:0))*CLASSES[P.cls].mp*(1+(P.esp!==null&&CLASSES[P.cls].esp[P.esp][1]==='mp'?CLASSES[P.cls].esp[P.esp][2]:0))+flat('amuleto')),
 forca:()=>CLASSES[P.cls].dmg*(1+bonus('dmg')+(P.morga==='destruida'?.05:0))*(buff.dmg>0?buff.mult:1),
 dmg(m){return(14+P.sw*7+P.lv*2)*m*this.forca()*(1+P.atr.for*.03)},
 hab(p){return(18+P.lv*4+P.sw*3)*p*this.forca()*(1+P.atr.int*.04)},
 def:()=>CLASSES[P.cls].def+P.ar*4+bonus('def'),
 crit:()=>(CLASSES[P.cls].crit||.03)+P.atr.agi*.01+bonus('crit'),
 spd:()=>CLASSES[P.cls].spd*(1+P.atr.agi*.01+(P.esp!==null&&CLASSES[P.cls].esp[P.esp][1]==='spd'?CLASSES[P.cls].esp[P.esp][2]:0))*(P.acc.botas?1.18:1)};
const flat=s=>P.eq[s]?valorItem(P.eq[s]):0;
const pontosAtr=()=>(P.lv-1)*3-Object.values(P.atr).reduce((a,b)=>a+b,0);
const pontosHab=()=>P.lv-1-P.hab.reduce((a,b)=>a+Math.max(0,b-1),0)-P.pas.reduce((a,b)=>a+b,0);
const liberada=i=>P.lv>=[1,3,6][i];

function preparar(){const d={cls:'guerreiro',criado:0,nome:'Viajante',look:{pele:'#e8b88f',cabelo:'#4a2f1b',capa:'#8c2430'},atr:{for:0,vig:0,agi:0,int:0},hab:[1,1,1],pas:[0,0,0],esp:null,inv:[],eq:{},log:[],dia:null,morga:null,golem:null,fim:null,achados:{},opt:{qual:1,musica:1,botao:1}};
 for(const k in d)if(P[k]===undefined)P[k]=d[k];
 const c=CLASSES[P.cls];if(!c.armas.includes(P.weapon)){P.weapon=c.armas[0]}P.own[P.weapon]=1;aplicarOpcoes()}
function hist(t){P.log.unshift(new Date().toLocaleDateString('pt-BR')+' · '+t);P.log.length=Math.min(P.log.length,40)}
function aplicarOpcoes(){$('pad').style.transform='scale('+[.85,1,1.18][P.opt.botao]+')'}

/* ---------- combate das classes ---------- */
const buff={dmg:0,mult:1,esc:0,red:0},cds=[0,0,0];let aliados=[],armadilhas=[];
const vivos=r=>foes.filter(f=>!f.dead&&dist(P.x,P.y,f.x,f.y)<r+f.r).sort((a,b)=>dist(P.x,P.y,a.x,a.y)-dist(P.x,P.y,b.x,b.y));
function acerta(f,d){const crit=Math.random()<RPG.crit();hurt(f,d*(crit?1.8:1));if(crit)fx.push({x:f.x,y:f.y-f.r-14,txt:'CRÍTICO',t:.7,c:'#ffd23f'})}
const atacarBase=attack;
attack=function(){if(paused)return;const a=ARMAS[P.weapon];if(!a.ranged)return atacarBase();
 if(hero.atk>0||hero.roll>0)return;const t=nearest(a.reach);if(t)aim(t);hero.atk=hero.dur=a.cd;beep(a.ranged==='flecha'?300:600,.1,'triangle',.04);
 shots.push({x:P.x,y:P.y-6,vx:face[0]*380,vy:face[1]*380,mine:1,d:RPG.dmg(a.m),t:.75,arrow:a.ranged==='flecha',basico:1})};
function usar(i){if(paused)return;const c=CLASSES[P.cls],s=c.s[i];
 if(!liberada(i))return toast(s.n+' libera no nível '+[1,3,6][i]);if(cds[i]>0)return;if(P.mp<s.m)return toast('Sem mana');
 const nivel=1+(P.hab[i]-1)*.25,D=RPG.hab(s.p)*nivel,t=nearest(300);
 if((s.t==='rain'||s.t==='drain')&&!t)return toast('Nenhum inimigo por perto');
 P.mp-=s.m;cds[i]=s.cd;beep(380+i*140,.25,'sawtooth',.05);if(t)aim(t);
 fx.push({x:P.x,y:P.y,txt:s.n,t:.8,c:s.c});
 if(s.t==='area'){fx.push({x:P.x,y:P.y,ring:120,t:.35,cor:s.c});burst(P.x,P.y,s.c,40);shake=.25;for(const f of vivos(115)){acerta(f,D);if(!f.boss){f.cd=1.8}}}
 if(s.t==='cone')for(const f of vivos(100)){const dx=f.x-P.x,dy=f.y-P.y,d=Math.hypot(dx,dy)||1;if((dx*face[0]+dy*face[1])/d>.35){acerta(f,D);if(!f.boss){move(f,dx/d*40,dy/d*40,f.r);f.cd=1.5}burst(f.x,f.y,s.c,10)}}
 if(s.t==='dash'){const feitos=new Set();for(let k=0;k<9;k++){move(P,face[0]*17,face[1]*17,9);burst(P.x,P.y,s.c,4);for(const f of vivos(34))if(!feitos.has(f)){feitos.add(f);acerta(f,D)}}hero.inv=.6}
 if(s.t==='proj'){const a=Math.atan2(face[1],face[0]);for(let k=-3;k<=3;k++)shots.push({x:P.x,y:P.y-6,vx:Math.cos(a+k*.16)*360,vy:Math.sin(a+k*.16)*360,mine:1,d:D,t:.8,arrow:1})}
 if(s.t==='proj1')shots.push({x:P.x,y:P.y-6,vx:face[0]*330,vy:face[1]*330,mine:1,d:D,t:1.2,pierce:1,grande:1});
 if(s.t==='rain')for(const f of vivos(300).slice(0,8)){fx.push({x:f.x,y:f.y,raio:1,t:.45,cor:s.c});burst(f.x,f.y,s.c,16);acerta(f,D)}
 if(s.t==='drain'){for(const f of vivos(220).slice(0,3)){fx.push({x:f.x,y:f.y,elo:1,t:.4,cor:s.c});acerta(f,D);P.hp=Math.min(maxHp(),P.hp+D*.3)}}
 if(s.t==='heal'){const v=maxHp()*s.p*nivel;P.hp=Math.min(maxHp(),P.hp+v);burst(P.x,P.y,s.c,30);fx.push({x:P.x,y:P.y-20,txt:'+'+Math.round(v),t:.8,c:'#8dff7a'})}
 if(s.t==='shield'){buff.esc=6;buff.red=Math.min(.85,s.p*(1+(P.hab[i]-1)*.08))}
 if(s.t==='buff'){buff.dmg=8;buff.mult=1+(s.p-1)*nivel;burst(P.x,P.y,s.c,35)}
 if(s.t==='trap')armadilhas.push({x:P.x,y:P.y,d:D,t:20,c:s.c});
 if(s.t==='summon'){const extra=P.esp!==null&&c.esp[P.esp][1]==='summon'?2:0,max=1+P.hab[i]+extra;aliados=[];for(let k=0;k<max;k++)aliados.push({x:P.x+Math.cos(k*2)*30,y:P.y+Math.sin(k*2)*30,t:25,cd:0,d:D*.45});burst(P.x,P.y,s.c,30)}}
const danoBase=damage;
damage=function(d){if(hero.inv>0||paused)return;d=Math.max(3,d-bonus('def')-CLASSES[P.cls].def);if(buff.esc>0)d*=1-buff.red;danoBase(d)};

function tickCombate(dt){buff.dmg-=dt;buff.esc-=dt;for(let i=0;i<3;i++)cds[i]=Math.max(0,cds[i]-dt);
 for(const a of aliados){a.t-=dt;a.cd-=dt;let alvo,bd=230;for(const f of foes){if(f.dead)continue;const d=dist(a.x,a.y,f.x,f.y);if(d<bd){bd=d;alvo=f}}
  const go=alvo||P,d=dist(a.x,a.y,go.x,go.y)||1;if(d>(alvo?alvo.r+8:40)){a.x+=(go.x-a.x)/d*130*dt;a.y+=(go.y-a.y)/d*130*dt}else if(alvo&&a.cd<=0){a.cd=.8;hurt(alvo,a.d)}
  if(d>500){a.x=P.x;a.y=P.y}}
 aliados=aliados.filter(a=>a.t>0);
 for(const m of armadilhas){m.t-=dt;if(foes.some(f=>!f.dead&&dist(m.x,m.y,f.x,f.y)<f.r+14)){m.t=0;fx.push({x:m.x,y:m.y,ring:90,t:.35,cor:m.c});burst(m.x,m.y,'#ff9a3c',30);for(const f of foes)if(!f.dead&&dist(m.x,m.y,f.x,f.y)<90+f.r)acerta(f,m.d)}}
 armadilhas=armadilhas.filter(m=>m.t>0)}

/* ---------- cavernas (mapa subterrâneo) e segredos ---------- */
const CAVAS=[['Catacumbas de Alvora',168,104,'campos'],['Gruta de Cristal',68,54,'neve'],['Tumba de Sahir',232,156,'deserto'],['Minas Ardentes',232,54,'brasa'],['Caverna Lunar',68,156,'luna']];
const sala=(x0,y0,w,h)=>{for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)map[y][x]=0};
CAVAS.forEach(([nome,ex,ey],i)=>{const x=6+i*58;
 sala(x,246,14,11);sala(x+5,236,4,10);sala(x+12,249,14,4);sala(x+26,240,16,17);sala(x+32,230,4,10);sala(x+22,222,26,9);
 for(const [a,b] of [[x+29,243],[x+38,252],[x+26,224],[x+43,227]])map[b][a]=15;
 for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(map[ey+dy][ex+dx]!==1)map[ey+dy][ex+dx]=0;
 props.push({type:'cova',x:ex*T+16,y:ey*T+10,by:ey*T+4,i},{type:'saida',x:(x+3)*T,y:253*T,by:253*T,i});
 for(const [a,b] of [[x+2,247],[x+11,247],[x+28,241],[x+40,241],[x+24,224],[x+45,224]])props.push({type:'torch',x:a*T+16,y:b*T+16,by:b*T+22})});
const SEGREDOS=[[12,100],[96,208],[288,104],[204,208],[140,58]];
for(const [x,y] of SEGREDOS){for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++)if(map[y+dy]&&map[y+dy][x+dx]!==1)map[y+dy][x+dx]=Math.abs(dx)===3&&dy<2?4:0;props.push({type:'ruina',x:x*T+16,y:(y-2)*T,by:(y-2)*T+8})}
for(let y=0;y<H;y++)for(let x=0;x<W;x++){mg.fillStyle=MC[map[y][x]]||GROUND[region(x,y)];mg.fillRect(x*2,y*2,2,2)}

let naCava=null,portalCd=0;
function portais(dt){portalCd-=dt;if(portalCd>0)return;
 for(const p of props){if(p.type==='cova'&&dist(P.x,P.y,p.x,p.y+8)<30){const x=6+p.i*58;naCava=p.i;P.x=(x+7)*T;P.y=253*T;portalCd=1.5;aliados=[];toast(CAVAS[p.i][0]);if(!P.achados['c'+p.i]){P.achados['c'+p.i]=1;hist('Descobriu '+CAVAS[p.i][0]);gain(80,30)}return}
  if(p.type==='saida'&&dist(P.x,P.y,p.x,p.y)<28){const [,ex,ey]=CAVAS[p.i];naCava=null;P.x=ex*T+16;P.y=(ey+2)*T;portalCd=1.5;aliados=[];return}}
 SEGREDOS.forEach(([x,y],i)=>{if(!P.achados['s'+i]&&dist(P.x,P.y,x*T+16,y*T)<80){P.achados['s'+i]=1;toast('Ruína secreta descoberta!');hist('Descobriu uma ruína secreta');gain(150,100);dar(novoItem(3));save()}})}

/* ---------- monstros com nível, saques e eventos ---------- */
const NIVEL={campos:1,floresta:3,pantano:5,montanha:7,neve:9,deserto:11,brasa:13,luna:15,castelo:18,caverna:12};
const popularBase=populate;
populate=function(){preparar();popularBase();aliados=[];armadilhas=[];
 for(const f of foes){f.nv=NIVEL[region(f.x/T|0,f.y/T|0)];if(!f.boss){const k=1+(f.nv-1)*.09;f.hp=f.max=Math.round(f.max*k);f.d=Math.round(f.d*(1+(f.nv-1)*.045));f.xp=Math.round(f.xp*k)}}
 CAVAS.forEach(([,,,reg],i)=>{const x=6+i*58,tipos={campos:['esqueleto','morcego'],neve:['gelo','alfa'],deserto:['escorpiao','esqueleto'],brasa:['diabrete','salamandra'],luna:['espirito','cogumelo']}[reg],nv=[4,10,12,14,16][i];
  for(let k=0;k<16;k++){const f=mk(tipos[k%2],(x+27+(k*5)%13)*T,(242+(k*3)%13)*T);f.nv=nv;f.hp=f.max=Math.round(f.max*(1+nv*.1));f.xp*=2;foes.push(f)}
  const g=mk(tipos[1],(x+35)*T,226*T);Object.assign(g,{nv:nv+3,elite:'Guardião: '+CAVAS[i][0],r:24,guardiao:i});g.hp=g.max=g.max*9;g.d=Math.round(g.d*1.4);g.xp*=12;g.g*=12;foes.push(g);
  if(!P.got['tesouro'+i])items.push({x:(x+35)*T,y:223*T,type:'tesouro',id:'tesouro'+i})})};
const ferirBase=hurt;
hurt=function(f,dmg){const vivo=!f.dead;ferirBase(f,dmg);if(!vivo||!f.dead)return;
 P.mortes=(P.mortes||0)+1;if(f.evento)f.gone=1;
 if(f.boss){dar(novoItem(f.boss==='rei'?4:3,f.nv));hist('Derrotou '+f.n);if(f.boss==='bruxa'||f.boss==='golem'||f.boss==='rei')pendente=f.boss}
 else if(f.elite){dar(novoItem(2,f.nv));hist('Venceu '+f.elite)}
 else if(Math.random()<.07)dar(novoItem(0,f.nv))};

/* escolhas que mudam a história */
let pendente=null;
const ESCOLHAS={
 bruxa:['Morga, caída, implora: "Poupe-me e ensino o segredo das águas."',['Poupar Morga',()=>{P.morga='poupada';P.mpots+=6;hist('Poupou a bruxa Morga');toast('Morga entrega 6 poções de mana')}],['Destruir o mal',()=>{P.morga='destruida';hist('Destruiu a bruxa Morga');toast('Sua lâmina ficou mais forte: +5% de dano')}]],
 golem:['No peito do Golem pulsa um coração de ouro.',['Devolver aos mineiros',()=>{P.golem='devolvido';hist('Devolveu o coração do Golem ao povo');gain(400,0)}],['Ficar com o ouro',()=>{P.golem='vendido';hist('Vendeu o coração do Golem');P.gold+=600;toast('+600 de ouro')}]],
 rei:['A coroa de cinzas está a seus pés. Ela sussurra o seu nome.',['Destruir a coroa',()=>{P.fim='livre';hist('Destruiu a coroa. Os reinos estão livres');fim()}],['Colocar a coroa',()=>{P.fim='rei';hist('Tomou a coroa de cinzas para si');fim()}]]};
function fim(){const t=P.fim==='livre'?'A coroa vira pó ao vento. '+(P.golem==='devolvido'?'Os mineiros erguem uma estátua sua. ':'O povo agradece, mas lembra do ouro que você levou. ')+(P.morga==='poupada'?'Morga cura as águas do pântano.':'O pântano segue silencioso.'):'O frio da coroa toma seu peito. Os cinco reinos se ajoelham diante do novo Rei Sombrio. '+(P.morga==='poupada'?'Apenas Morga ousa dizer que ainda há volta.':'Ninguém ousa contestar.');dialog(P.fim==='livre'?'Final: a aurora':'Final: o eclipse',t,[]);save()}
function perguntar(){const [t,...ops]=ESCOLHAS[pendente];pendente=null;dialog('Sua escolha',t,ops);$('dlg').querySelector('div').lastChild.remove()}

let eventoT=70;
function eventos(dt){if(naCava!==null||vilaEm(P.x/T|0,P.y/T|0)||(eventoT-=dt)>0)return;eventoT=60+Math.random()*60;
 const ponto=()=>{for(let k=0;k<30;k++){const a=Math.random()*6.28,x=P.x+Math.cos(a)*200,y=P.y+Math.sin(a)*200;if(!hit(x,y,14))return[x,y]}return null},reg=region(P.x/T|0,P.y/T|0),e=Math.random()*3|0;
 const tipo={campos:'slime',floresta:'lobo',pantano:'aranha',montanha:'bandido',neve:'alfa',deserto:'bandido',brasa:'diabrete',luna:'espirito',castelo:'esqueleto'}[reg];if(!tipo)return;
 if(e===0){toast('Emboscada!');for(let k=0;k<5;k++){const p=ponto();if(p){const f=mk(tipo,...p);Object.assign(f,{evento:1,nv:NIVEL[reg]});foes.push(f)}}}
 else if(e===1){const p=ponto();if(p){items.push({x:p[0],y:p[1],type:'estrela',id:'ev'+Date.now()});toast('Uma estrela caiu perto de você')}}
 else{const p=ponto();if(p){const f=mk(tipo,...p);Object.assign(f,{evento:1,nv:NIVEL[reg]+4,elite:'Campeão errante',r:20});f.hp=f.max=f.max*6;f.xp*=8;f.g*=8;foes.push(f);toast('Um campeão errante apareceu')}}}
function saques(){items=items.filter(i=>{if((i.type!=='tesouro'&&i.type!=='estrela')||dist(P.x,P.y,i.x,i.y)>26)return true;
 if(i.type==='tesouro'){P.got[i.id]=1;P.gold+=300;dar(novoItem(3,14));hist('Abriu um tesouro antigo')}else{dar(novoItem(2));P.gold+=60}burst(i.x,i.y,'#ffe27a',30);beep(990,.3,'triangle',.08);save();return false})}

/* ---------- missões diárias ---------- */
function diarias(){const hoje=new Date().toISOString().slice(0,10);if(P.dia&&P.dia.data===hoje)return P.dia;
 let n=[...hoje].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7);const pick=a=>a[(n=(n*48271)%2147483647)%a.length];
 const alvo=pick(['slime','lobo','aranha','morcego','esqueleto']),b={k:P.k[alvo]||0,m:P.mortes||0,ch:Object.keys(P.got).filter(i=>i.startsWith('bau')).length};
 P.dia={data:hoje,base:b,alvo,feito:[0,0,0]};return P.dia}
function metas(){const d=diarias(),ach=Object.keys(P.got).filter(i=>i.startsWith('bau')).length;
 return[['Caça do dia: 8 × '+KIND[d.alvo].n,(P.k[d.alvo]||0)-d.base.k,8,120,90],['Exploração: abra 2 baús novos',ach-d.base.ch,2,150,120],['Desafio: derrote 40 inimigos',(P.mortes||0)-d.base.m,40,400,300]]}

/* ---------- interface ---------- */
let aba='heroi';
const el=(tag,txt,cls)=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;if(cls)e.className=cls;return e};
const bt=(t,fn,off)=>{const b=el('button',t);b.onclick=fn;b.disabled=!!off;return b};
const ABAS={heroi:'Herói',hab:'Habilidades',inv:'Mochila',mis:'Missões',mapa:'Mapa',opt:'Opções'};
function abrirMenu(a){if(a)aba=a;paused=true;joy=null;for(const k in keys)keys[k]=0;$('pad').hidden=true;const m=$('tela');m.hidden=false;m.textContent='';
 const barra=el('nav');for(const k in ABAS)barra.append(bt(ABAS[k],()=>abrirMenu(k)));barra.querySelectorAll('button')[Object.keys(ABAS).indexOf(aba)].className='on';
 barra.append(bt('✕',fecharMenu));const corpo=el('section');m.append(barra,corpo);PAGINAS[aba](corpo)}
function fecharMenu(){$('tela').hidden=true;$('pad').hidden=false;paused=false;save()}
const linha=(txt,sub,...bots)=>{const l=el('div',undefined,'linha'),t=el('span');t.append(el('b',txt),el('small',sub));l.append(t,...bots);return l};
const PAGINAS={
 heroi(c){const cl=CLASSES[P.cls],esp=P.esp!==null?cl.esp[P.esp][0]:'';c.append(el('h2',P.nome+' · '+(esp||cl.n)+' · nível '+P.lv),el('p','Vida '+maxHp()+' · Mana '+maxMp()+' · Dano '+Math.round(RPG.dmg(ARMAS[P.weapon].m))+' · Defesa '+Math.round(RPG.def())+' · Crítico '+Math.round(RPG.crit()*100)+'% · Ouro '+P.gold));
  c.append(el('p','Pontos de atributo: '+pontosAtr()));for(const k in ATR)c.append(linha(ATR[k][0]+' '+P.atr[k],ATR[k][1],bt('+',()=>{P.atr[k]++;abrirMenu()},pontosAtr()<1)));
  if(P.esp===null){c.append(el('h3','Evolução (nível 10)'));cl.esp.forEach((e,i)=>c.append(linha(e[0],{dmg:'mais dano',def:'mais defesa',hp:'mais vida',spd:'mais rapidez',crit:'mais crítico',mp:'mais mana',summon:'mais invocações'}[e[1]],bt('Escolher',()=>{P.esp=i;hist('Tornou-se '+e[0]);abrirMenu()},P.lv<10))))}},
 hab(c){const cl=CLASSES[P.cls];c.append(el('h2','Árvore de '+cl.n),el('p','Pontos de habilidade: '+pontosHab()+' (um por nível)'));
  c.append(el('h3','Ativas'));cl.s.forEach((s,i)=>c.append(linha(s.n+' · '+(liberada(i)?'nível '+P.hab[i]+'/5':'libera no '+[1,3,6][i]),s.d+' · '+s.m+' mana · '+s.cd+' s',bt('Evoluir',()=>{P.hab[i]++;abrirMenu()},!liberada(i)||P.hab[i]>=5||pontosHab()<1))));
  c.append(el('h3','Passivas'));cl.p.forEach((n,i)=>c.append(linha(n+' · '+P.pas[i]+'/5',PASS[i][2]+' por nível'+(i&&P.pas[0]<i?' · exige '+cl.p[0]+' '+i:''),bt('Evoluir',()=>{P.pas[i]++;abrirMenu()},P.pas[i]>=5||pontosHab()<1||(i&&P.pas[0]<i)))))},
 inv(c){c.append(el('h2','Equipado'));for(const s in SLOTS){const i=P.eq[s],l=linha(i?i.n:SLOTS[s][0]+': nada equipado',i?RAR[i.r][0]+' · '+textoItem(i):'—',...(i?[bt('Tirar',()=>{P.inv.push(i);delete P.eq[s];abrirMenu()})]:[]));if(i)l.querySelector('b').style.color=RAR[i.r][1];c.append(l)}
  c.append(el('h2','Mochila '+P.inv.length+'/40'),el('p','Vida '+P.pots+' · Mana '+P.mpots+' · Ervas '+P.erva+' · Minério '+P.minerio));
  c.append(linha('Criação','3 minérios + 80 ouro: equipamento raro',bt('Forjar',()=>{P.minerio-=3;P.gold-=80;dar(novoItem(2));abrirMenu()},P.minerio<3||P.gold<80)),linha('Alquimia','3 ervas: 2 poções de vida',bt('Preparar',()=>{P.erva-=3;P.pots+=2;abrirMenu()},P.erva<3)));
  P.inv.map((i,n)=>[i,n]).sort((a,b)=>b[0].r-a[0].r).forEach(([i,n])=>{const pode=!i.arma||CLASSES[P.cls].armas.includes(i.arma),l=linha(i.n,RAR[i.r][0]+' · '+textoItem(i)+(pode?'':' · outra classe'),
   bt('Equipar',()=>{P.inv.splice(n,1);if(P.eq[i.slot])P.inv.push(P.eq[i.slot]);P.eq[i.slot]=i;if(i.arma){P.weapon=i.arma;P.own[i.arma]=1}P.hp=Math.min(P.hp,maxHp());abrirMenu()},!pode),bt('Vender '+preco(i),()=>{P.inv.splice(n,1);P.gold+=preco(i);abrirMenu()}));l.querySelector('b').style.color=RAR[i.r][1];c.append(l)})},
 mis(c){c.append(el('h2','História'),el('p',P.fim?'Concluída':!P.q.main?'Fale com o Ancião Bertran em Alvora':'Reúna as relíquias: '+relics()+'/'+MINIS.length+', depois vá ao castelo'));
  c.append(el('h3','Secundárias'));let tem=0;for(const id in Q){const st=P.q[id]||0;if(!st)continue;tem=1;const [a,b]=Q[id].prog();c.append(linha(Q[id].t,st===2?'Concluída':Math.min(a,b)+' de '+b))}if(!tem)c.append(el('p','Procure moradores marcados com !'));
  c.append(el('h3','Diárias e desafios'));metas().forEach(([t,v,max,xp,ouro],i)=>{const d=P.dia;c.append(linha(t,(d.feito[i]?'Recebida':Math.max(0,Math.min(v,max))+' de '+max)+' · '+xp+' XP, '+ouro+' ouro',bt('Receber',()=>{d.feito[i]=1;gain(xp,ouro);if(i===2)dar(novoItem(3));abrirMenu()},d.feito[i]||v<max)))});
  c.append(el('h3','Histórico de aventuras'));c.append(el('p',P.log.join('\n')||'Sua jornada está começando.'))},
 mapa(c){c.append(el('p','Amarelo: você · Vermelho: chefes · Branco: cidades. A faixa de baixo são as cavernas.'));const [m,x]=mkc(W*2,H*2);x.drawImage(mapa,0,0);dots(x,2,0,0);x.font='bold 13px sans-serif';x.textAlign='center';x.fillStyle='#fff';x.strokeStyle='#000';x.lineWidth=3;
  for(const v of VILAS){const n=v.n.split(',')[0];x.strokeText(n,v.x*2,v.y*2-8);x.fillText(n,v.x*2,v.y*2-8)}m.className='mapa';c.append(m);
  VILAS.forEach((v,i)=>{if(P.wp[i])c.append(bt('Viajar: '+v.n,()=>{naCava=null;P.x=(v.x+2)*T;P.y=(v.y-2)*T;shots=[];aliados=[];for(const f of foes)if(f.boss){f.st='idle';f.hp=f.max;f.x=f.hx;f.y=f.hy}fecharMenu();toast(v.n)}))});
  c.append(el('p','Ative a pedra azul de cada capital para viajar.'))},
 opt(c){const op=(t,sub,vals,at,set)=>c.append(linha(t,sub,bt(vals[at],()=>{set((at+1)%vals.length);aplicarOpcoes();abrirMenu()})));
  op('Efeitos sonoros','Golpes e avisos',['Desligados','Ligados'],P.som,v=>P.som=v);op('Música','Tema de cada reino',['Desligada','Ligada'],P.opt.musica,v=>P.opt.musica=v);
  op('Gráficos','Baixo desliga neblina e vegetação para ganhar desempenho',['Baixo','Alto'],P.opt.qual,v=>P.opt.qual=v);op('Tamanho dos botões','Controles de toque',['Pequeno','Médio','Grande'],P.opt.botao,v=>P.opt.botao=v);
  c.append(el('p','Teclado: WASD, J atacar, K rolar, L/U/I habilidades, E conversar, M menu.'))}};
worldMap=()=>abrirMenu('mapa');journal=()=>abrirMenu('mis');

/* criação de personagem */
const CORES={pele:['#f3d0b0','#e8b88f','#c68a62','#8d5a3b','#5c3a28'],cabelo:['#1c1512','#4a2f1b','#a8632a','#e2c06a','#d8d8e0','#8c2d24'],capa:['#8c2430','#27457a','#2f6b3f','#5b2f7a','#1f1f28','#b8862a']};
function criar(){paused=true;$('pad').hidden=true;const m=$('tela');m.hidden=false;m.textContent='';const c=el('section');m.append(c);
 c.append(el('h2','Crie seu herói'));const nome=el('input');nome.value=P.nome;nome.maxLength=16;nome.setAttribute('aria-label','Nome do personagem');nome.onchange=()=>P.nome=nome.value.trim()||'Viajante';
 const [pv,px]=mkc(120,130),grade=el('div',undefined,'classes'),info=el('p');
 const desenha=()=>{const ant=g;c_=px;px.setTransform(3,0,0,3,0,0);px.clearRect(0,0,40,44);const s=ctxAtual;ctxAtual=px;pintarHeroi(px,20,28);ctxAtual=s;info.textContent=CLASSES[P.cls].d+' Habilidades: '+CLASSES[P.cls].s.map(s=>s.n).join(', ')+'.'};
 for(const k in CLASSES){const b=bt(CLASSES[k].n,()=>{P.cls=k;P.hab=[1,1,1];P.pas=[0,0,0];P.esp=null;grade.querySelectorAll('button').forEach(x=>x.className='');b.className='on';desenha()});if(k===P.cls)b.className='on';grade.append(b)}
 const cores=el('div',undefined,'cores');for(const k in CORES){const l=el('div');l.append(el('small',{pele:'Pele',cabelo:'Cabelo',capa:'Capa'}[k]));for(const cor of CORES[k]){const b=bt('',()=>{P.look[k]=cor;desenha()});b.style.background=cor;b.setAttribute('aria-label',k+' '+cor);l.append(b)}cores.append(l)}
 const topo=el('div',undefined,'criar'),lado=el('div');lado.append(nome,cores);topo.append(pv,lado);
 c.append(topo,grade,info,bt('Começar a aventura',()=>{P.nome=nome.value.trim()||'Viajante';P.criado=1;const cl=CLASSES[P.cls];P.weapon=cl.armas[0];P.own[P.weapon]=1;P.hp=maxHp();P.mp=maxMp();hist(P.nome+', '+cl.n+', começou a jornada');fecharMenu();if(!P.q.main)dialog('Eclipse Realms','Um rei morto ameaça os cinco reinos.\n\nArraste o dedo para andar. Chegue perto de alguém e toque em Conversar. Comece pelo Ancião Bertran.',[])}));
 desenha()}
let c_,ctxAtual=null;
/* desenha o herói no canvas pedido usando as mesmas formas do jogo */
function pintarHeroi(cx,x,y){const ant=c;c=cx;const cl=CLASSES[P.cls];
 person(x,y,cl.cor,hero.moving?hero.walk:0,{cape:P.look.capa,hair:P.look.cabelo,skin:P.look.pele,fx:face[0],fy:face[1],helm:P.cls==='cavaleiro'||P.cls==='paladino'});
 if(P.cls==='mago'||P.cls==='necromante')Pg([[x-10,y-18],[x+10,y-18],[x+2,y-36]],cl.cor);
 if(P.cls==='assassino'||P.cls==='arqueiro'){Pg([[x-9,y-13],[x,y-27],[x+9,y-13],[x+6,y-18],[x-6,y-18]],cl.cor)}
 if(P.cls==='berserker'){Pg([[x-8,y-18],[x-15,y-27],[x-5,y-22]],'#e8dcc0');Pg([[x+8,y-18],[x+15,y-27],[x+5,y-22]],'#e8dcc0')}
 if(P.cls==='cavaleiro'||P.cls==='guerreiro'||P.cls==='paladino'){E(x-13,y+1,6,8,'#6d7480');E(x-13,y+1,3,5,cl.cor)}
 c=ant}
const maoBase=hand;
hand=function(){const a=ARMAS[P.weapon];if(!a.ranged)return maoBase();const an=Math.atan2(face[1],face[0]);c.save();c.translate(P.x,P.y-1);c.rotate(an);
 if(a.ranged==='flecha'){c.strokeStyle='#8a5a30';c.lineWidth=3;c.beginPath();c.arc(6,0,14,-1.3,1.3);c.stroke();R(9,-13,1,26,'#eee')}else{R(2,8,30,3,'#6b4a2e');O(34,9,5,CLASSES[P.cls].s[0].c);O(34,9,9,CLASSES[P.cls].s[0].c+'44')}c.restore()};

/* desenho extra: aliados, armadilhas, entradas de caverna e efeitos */
const propBase=prop;
prop=function(p){const {x,y}=p;
 if(p.type==='cova'){E(x,y+4,38,12,'#0006');Pg([[x-40,y+6],[x-32,y-30],[x-10,y-46],[x+16,y-42],[x+36,y-22],[x+40,y+6]],'#5b534c');Pg([[x-32,y-30],[x-10,y-46],[x+16,y-42],[x-4,y-30]],'#7d746a');E(x,y-4,18,20,'#0b0809');label('Caverna',x,y-50,'#ffd9a0',12);return}
 if(p.type==='saida'){E(x,y,20,9,'#ffe9a033');E(x,y,12,5,'#fff2c0');label('Saída',x,y-14,'#ffe9a0',12);return}
 if(p.type==='ruina'){for(const [i,h] of [[-52,38],[-22,54],[24,30],[52,46]]){E(x+i+3,y+6,10,4,'#0005');R(x+i-6,y-h,12,h+6,'#8d8a80');R(x+i-9,y-h-5,18,7,'#a8a498');R(x+i-6,y-h,4,h+6,'#ffffff22')}return}
 propBase(p)};
const criaturaBase=creature;
creature=function(f){if(f.elite){c.strokeStyle='#ffd23f';c.lineWidth=2;c.beginPath();c.ellipse(f.x,f.y+f.r*.8,f.r*1.4,f.r*.5,0,0,6.283);c.stroke()}
 criaturaBase(f);if(!f.boss&&dist(P.x,P.y,f.x,f.y)<190)label((f.elite?f.elite+' · ':'')+'Nv '+f.nv,f.x,f.y-f.r-18,f.nv>P.lv+3?'#ff6b60':f.elite?'#ffd23f':'#e8e0c8',f.elite?12:9)};
function desenharExtras(){const sw=vw/Z,sh=vh/Z,cx=Math.max(0,Math.min(W*T-sw,P.x-sw/2)),cy=Math.max(0,Math.min(H*T-sh,P.y-sh/2));c=g;g.save();g.setTransform(ratio*Z,0,0,ratio*Z,-cx*ratio*Z,-cy*ratio*Z);
 for(const m of armadilhas){O(m.x,m.y+8,9,'#5a4a30');for(let i=0;i<6;i++)O(m.x+Math.cos(i)*8,m.y+8+Math.sin(i)*5,2,'#ddd')}
 for(const a of aliados){E(a.x,a.y+10,9,3,'#0006');O(a.x,a.y,14,'#8dff9a33');R(a.x-4,a.y-4,8,13,'#c8e8c8');O(a.x,a.y-9,7,'#e0f8e0');R(a.x-4,a.y-11,3,3,'#1c6b30');R(a.x+2,a.y-11,3,3,'#1c6b30')}
 if(buff.esc>0){O(P.x,P.y-4,24,'#9fd0ff33');g.strokeStyle='#cfe8ff';g.lineWidth=2;g.beginPath();g.arc(P.x,P.y-4,24,0,6.283);g.stroke()}
 if(buff.dmg>0)O(P.x,P.y+6,18+Math.sin(time*9)*3,'#ff502033');
 for(const e of fx){if(e.raio){g.strokeStyle=e.cor;g.lineWidth=5*e.t*2;g.beginPath();g.moveTo(e.x+8,e.y-190);g.lineTo(e.x-10,e.y-120);g.lineTo(e.x+9,e.y-70);g.lineTo(e.x,e.y);g.stroke();O(e.x,e.y,20,e.cor+'66')}
  if(e.elo){g.strokeStyle=e.cor;g.lineWidth=3;g.beginPath();g.moveTo(P.x,P.y-6);g.quadraticCurveTo((P.x+e.x)/2,(P.y+e.y)/2-40,e.x,e.y);g.stroke()}}
 g.restore()}

const desenharBase=draw;
draw=function(){desenharBase();desenharExtras()};
const atualizarBase=update;
update=function(dt){if(paused)return;atualizarBase(dt);tickCombate(dt);portais(dt);eventos(dt);saques();if(pendente&&!paused)perguntar()};
const hudBase=hud;
hud=function(dt){hudBase(dt);const cl=CLASSES[P.cls];['mag','s2','s3'].forEach((id,i)=>{const b=$(id),s=cl.s[i],t=!liberada(i)?'Nv '+[1,3,6][i]:cds[i]>0?Math.ceil(cds[i])+' s':s.n;if(b.textContent!==t)b.textContent=t;b.style.opacity=!liberada(i)||cds[i]>0||P.mp<s.m?.45:.95;b.style.borderColor=s.c});
 $('bq').textContent=pontosHab()>0||pontosAtr()>0?'Menu ●':'Menu'};
const lojaBase=shopOpts;
shopOpts=function(n){const o=lojaBase(n);if(n.role==='loja')o.push(['Equipamento misterioso · 150',()=>pay(n,150,()=>dar(novoItem(1)),'Novo item na mochila')]);return o};
preparar();
