/* ===== Mundo vivo: classes extras, combate, elementos, bestiário, conquistas, reputação,
   montaria, companheiros, pesca, culinária, rotinas, salvamento e controle externo ===== */

/* ---------- classes extras ---------- */
CLASSES.invocador={n:'Invocador',d:'Comanda espíritos que lutam ao seu lado.',cor:'#2f8f9a',hp:.9,mp:1.55,dmg:.9,def:0,spd:1,armas:['cajado'],
 s:[S('Chamar espíritos','summon',1,20,9,'#7fe8ff','Invoca espíritos aliados'),S('Pulso astral','cone',2,14,5,'#b0f4ff','Onda frontal que empurra'),S('Círculo de almas','area',2.3,28,11,'#7fd8ff','Explosão espiritual ao redor')],
 p:['Vínculo','Comunhão','Véu astral'],esp:[['Conjurador','summon',2],['Vidente','mp',.35]]};
CLASSES.cacador={n:'Caçador',d:'Armadilhas, arco ou lança e instinto de rastreio.',cor:'#7a5a2a',hp:1,mp:1,dmg:1,def:1,spd:1.08,armas:['arco','lanca'],crit:.07,
 s:[S('Armadilha farpada','trap',2.8,10,5,'#d0a050','Explode quando um inimigo pisa'),S('Salva de dardos','proj',1.1,14,6,'#e0c890','Dispara 7 dardos'),S('Instinto de caça','buff',1.6,18,18,'#ffa030','+60% de dano por 8 s')],
 p:['Rastreio','Resistência','Couraça'],esp:[['Mestre das feras','dmg',.18],['Batedor','spd',.14]]};

/* ---------- elementos ---------- */
const ELEM_HAB={mago:['fogo','gelo','arcano'],paladino:[null,'sagrado','sagrado'],necromante:['sombra','sombra','veneno'],invocador:['arcano','arcano','arcano']};
const FRAQ={slime:['fogo','veneno'],lobo:['fogo',null],alfa:['fogo','gelo'],gelo:['fogo','gelo'],aranha:['fogo','veneno'],morcego:['sagrado','sombra'],esqueleto:['sagrado','sombra'],salamandra:['gelo','fogo'],diabrete:['gelo','fogo'],escorpiao:['gelo','veneno'],bandido:[null,null],cogumelo:['fogo','veneno'],espirito:['sombra','arcano'],
 golem:['arcano','veneno'],yeti:['fogo','gelo'],bruxa:['sagrado','veneno'],dragao:['gelo','fogo'],cervo:['sombra','arcano'],rei:['sagrado','sombra']};
let elem=null;
const usarBase=usar;
usar=function(i){const n=shots.length,e=(ELEM_HAB[P.cls]||[])[i]||null;elem=e;usarBase(i);for(const s of shots.slice(n))s.el=e;elem=null};

/* ---------- bestiário ---------- */
const BESTA={slime:'Gelatina faminta que nasce da terra úmida.',lobo:'Caça em alcateia pelas florestas.',alfa:'Lobo de pelagem branca, mais resistente que os do sul.',gelo:'Cristal vivo que dispara estilhaços.',aranha:'Tece teias nas árvores velhas.',morcego:'Rápido e frágil.',esqueleto:'Soldado morto que ainda obedece ao antigo rei.',salamandra:'Lagarto que dorme na lava.',diabrete:'Cospe brasas de longe.',escorpiao:'Carapaça dura e ferrão pesado.',bandido:'Arqueiro que vive de saquear caravanas.',cogumelo:'Fungo que anda no bosque lunar.',espirito:'Luz perdida de um antigo viajante.'};
const nomeMonstro=k=>(BOSS[k]||KIND[k]).n;

/* ---------- reputação e economia regional ---------- */
const REINOS={campos:'Alvora',neve:'Geada',deserto:'Sahir',brasa:'Brasa',luna:'Lunaris'};
const DE_REINO={campos:'campos',floresta:'campos',pantano:'campos',montanha:'campos',castelo:'campos',caverna:'campos',neve:'neve',deserto:'deserto',brasa:'brasa',luna:'luna'};
const MERCADO={campos:1,neve:1.12,deserto:1.22,brasa:.9,luna:1.08};
const NIVEL_REP=[['Desconhecido',0,0],['Conhecido',40,.05],['Respeitado',150,.1],['Herói',400,.2]];
const reinoDe=(x,y)=>DE_REINO[region(x/T|0,y/T|0)];
const nivelRep=k=>[...NIVEL_REP].reverse().find(n=>(P.rep[k]||0)>=n[1]);
const precoLocal=(n,v)=>{const k=reinoDe(n.x,n.y);return Math.max(1,Math.round(v*MERCADO[k]*(1-nivelRep(k)[2])))};
const payBase=pay;
pay=function(n,cost,fn,msg,min){payBase(n,precoLocal(n,cost),fn,msg,min)};
const chatBase=chat;
chat=function(n){chatBase(n);const k=reinoDe(n.x,n.y),r=nivelRep(k)[0],p=$('dlg').querySelector('p');
 const fala={Desconhecido:'"Um rosto novo. Sobre o que quer conversar?"',Conhecido:'"Ouvi falar de você. Pode perguntar."',Respeitado:'"É uma honra. O que deseja saber?"',Herói:'"'+P.nome+'! Nossa casa é sua."'}[r];
 p.textContent=fala+(P.morga==='destruida'&&k==='luna'?'\nDizem que você não teve piedade da bruxa...':'')+(P.morga==='poupada'&&k==='campos'?'\nPoupar Morga ainda divide opiniões por aqui.':'')+'\nSua fama em '+REINOS[k]+': '+r};

/* ---------- montaria e companheiros ---------- */
NPCS.push(npc('tina','Cavalariça Tina',141,119.5,'#8a6a3a','estabulo'));
const BICHOS={lobo:['Lobo companheiro',450,'Ataca inimigos próximos'],coruja:['Coruja curandeira',600,'Recupera sua vida aos poucos']};
let montado=false,pet={x:0,y:0,cd:0};
function montar(){if(!P.cavalo)return toast('Compre um cavalo com a Tina, em Alvora');if(naCava!==null)return toast('O cavalo não entra em cavernas');montado=!montado;beep(montado?300:200,.2,'triangle',.06)}

/* ---------- combate: bloqueio, combos e dificuldade ---------- */
let bloq=false,combo=0,comboT=0,mult=1;
const forcaBase=RPG.forca;RPG.forca=function(){return forcaBase.call(RPG)*mult*(P.comida>0?1.2:1)};
const spdBase=RPG.spd;RPG.spd=()=>spdBase()*(bloq?.4:1)*(montado?1.65:1);
const ataqueRpg=attack;
attack=function(){if(paused||bloq)return;if(hero.atk>0||hero.roll>0)return;montado=false;
 const n=comboT>0?combo+1:1;mult=n===3?1.7:n===2?1.2:1;const antes=shots.length;elem=P.encanto;ataqueRpg();for(const s of shots.slice(antes))s.el=P.encanto;elem=null;mult=1;
 if(hero.atk>0){combo=n%3;comboT=ARMAS[P.weapon].cd+.45;if(n===3){fx.push({x:P.x,y:P.y-26,txt:'COMBO!',t:.7,c:'#ffb02e'});fx.push({x:P.x,y:P.y,ring:60,t:.25,cor:'#ffd27a'});shake=.15}}};
const danoRpg=damage;
damage=function(d){if(hero.inv>0||paused)return;d*=[.7,1,1.4][P.opt.dif];montado=false;
 if(bloq){d*=.25;P.mp=Math.max(0,P.mp-4);beep(500,.06,'square',.05);burst(P.x,P.y,'#cfe0ff',8)}danoRpg(d)};

const ferirRpg=hurt;
hurt=function(f,dmg){const vivo=!f.dead,k=f.boss||f.k,[fraco,resiste]=FRAQ[k]||[];let m=1;
 if(elem&&elem===fraco){m=1.5;fx.push({x:f.x,y:f.y-f.r-24,txt:'Fraqueza!',t:.6,c:'#7dff8a'})}else if(elem&&elem===resiste){m=.5;fx.push({x:f.x,y:f.y-f.r-24,txt:'Resiste',t:.6,c:'#aaaaaa'})}
 ferirRpg(f,dmg*m);
 if(vivo&&f.dead){P.best[k]=(P.best[k]||0)+1;const r=reinoDe(f.x,f.y);P.rep[r]=(P.rep[r]||0)+(f.boss?40:f.elite?10:1)}};

/* ---------- conquistas e títulos ---------- */
const nBest=()=>Object.values(P.best).reduce((a,b)=>a+b,0);
const CONQ=[
 ['primeiro','Primeiro sangue','Derrote 1 criatura',()=>nBest()>=1,20,'Novato'],
 ['cem','Veterano','Derrote 100 criaturas',()=>nBest()>=100,150,'Veterano'],
 ['mil','Flagelo dos monstros','Derrote 1000 criaturas',()=>nBest()>=1000,1000,'Flagelo'],
 ['chefe','Caça-gigantes','Derrote um chefe',()=>MINIS.some(b=>P.f[b]),200,'Caça-gigantes'],
 ['reliquias','Portador das relíquias','Reúna todas as relíquias',()=>aberto(),600,'Portador'],
 ['rei','Fim do eclipse','Derrote o Rei Sombrio',()=>!!P.f.rei,1500,'Libertador'],
 ['cavas','Espeleólogo','Visite as 5 cavernas',()=>CAVAS.every((c,i)=>P.achados['c'+i]),300,'Espeleólogo'],
 ['ruinas','Arqueólogo','Encontre as 5 ruínas secretas',()=>SEGREDOS.every((s,i)=>P.achados['s'+i]),500,'Arqueólogo'],
 ['viajante','Viajante dos reinos','Ative as 5 pedras de viagem',()=>VILAS.every((v,i)=>P.wp[i]),300,'Andarilho'],
 ['pescador','Pescador paciente','Pesque 20 peixes',()=>P.pescados>=20,150,'Pescador'],
 ['cavaleiro','Sela própria','Compre um cavalo',()=>P.cavalo,50,'Cavaleiro errante'],
 ['heroi','Herói de um reino','Seja Herói em um reino',()=>Object.keys(REINOS).some(k=>nivelRep(k)[0]==='Herói'),500,'Herói'],
 ['lenda','Arma de lenda','Equipe um item lendário',()=>Object.values(P.eq).some(i=>i&&i.r===4),200,'Lendário'],
 ['nivel','Experiente','Chegue ao nível 20',()=>P.lv>=20,500,'Mestre']];
let conqT=0;
function conquistas(dt){if((conqT-=dt)>0)return;conqT=1.5;for(const [id,n,,ok,ouro] of CONQ)if(!P.conq[id]&&ok()){P.conq[id]=1;P.gold+=ouro;toast('Conquista: '+n+' (+'+ouro+' ouro)');hist('Conquista: '+n);beep(820,.5,'triangle',.08);save()}}

/* ---------- pesca e culinária ---------- */
const temAgua=()=>{const x=P.x/T|0,y=P.y/T|0;return[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>map[y+b]&&map[y+b][x+a]===3)};
let pesca=null;
function pescar(){if(pesca){if(pesca.t<=0&&pesca.t>-1.1){const raro=Math.random()<.08;P.peixe+=raro?3:1;P.pescados+=1;toast(raro?'Peixe dourado! +3 peixes':'Pegou um peixe!');beep(880,.2,'triangle',.08)}else toast('Puxou cedo demais');pesca=null;save();return}
 pesca={t:2+Math.random()*3,x:P.x,y:P.y};toast('Linha na água... espere o "!"')}
const conversarBase=conversar;
conversar=function(){if(paused)return;if(pesca||(!near()&&temAgua()))return pescar();conversarBase()};
const RECEITAS=[['Peixe assado','2 peixes: recupera toda a vida',0,{peixe:2},()=>{P.hp=maxHp()}],
 ['Ensopado do caçador','1 peixe + 2 ervas: +20% de dano por 2 min',1,{peixe:1,erva:2},()=>{P.comida=120}],
 ['Chá lunar','3 ervas: recupera toda a mana',2,{erva:3},()=>{P.mp=maxMp()}],
 ['Banquete real','4 peixes + 4 ervas: vida, mana e +20% de dano por 5 min',4,{peixe:4,erva:4},()=>{P.hp=maxHp();P.mp=maxMp();P.comida=300}]];
const ruinas=()=>SEGREDOS.filter((s,i)=>P.achados['s'+i]).length;

/* ---------- lojas novas: estábulo e encantamentos ---------- */
const lojaRpg=shopOpts;
shopOpts=function(n){const o=lojaRpg(n);
 if(n.role==='estabulo'){if(!P.cavalo)o.push(['Cavalo · 500',()=>pay(n,500,()=>P.cavalo=1,'Cavalo comprado: use o botão Montar')]);
  for(const k in BICHOS){const [nome,v]=BICHOS[k];if(!P.pets[k])o.push([nome+' · '+v,()=>pay(n,v,()=>{P.pets[k]=1;P.pet=k},nome+' agora segue você')])}}
 if(n.role==='forja')for(const [e,l] of [['fogo','Encantar: fogo'],['gelo','Encantar: gelo'],['sagrado','Encantar: sagrado']])if(P.encanto!==e)o.push([l+' · 250 + 2 minério',()=>pay(n,250,()=>P.encanto=e,'Arma encantada com '+e,2)]);
 return o.map(([l,fn])=>[l.replace(/· (\d+)/,(t,v)=>l.startsWith('Vender')||l.includes('+')&&l.startsWith('Vender')?t:'· '+precoLocal(n,+v)),fn])};

/* ---------- rotinas dos moradores ---------- */
for(const n of NPCS){n.x0=n.x;n.y0=n.y}
function rotinas(dt){const t=(clock%DAY)/DAY,noite=t>.62&&t<.92;
 for(const n of NPCS){if(n.role||dist(P.x,P.y,n.x,n.y)>700)continue;let tx=n.x0,ty=n.y0;
  if(n.id==='nara'){tx+=Math.sin(clock*.25)*90}else if(n.id==='bia'){if(noite){tx-=60;ty+=80}else{tx+=Math.cos(clock*.6)*55;ty+=Math.sin(clock*.9)*30}}
  else if(noite&&(n.id==='rui'||n.id.startsWith('bardo'))){ty+=60}
  const d=dist(n.x,n.y,tx,ty);if(d>2&&dist(P.x,P.y,n.x,n.y)>55){const v=Math.min(d,40*dt);n.x+=(tx-n.x)/d*v;n.y+=(ty-n.y)/d*v}}}

/* ---------- controle externo (gamepad) ---------- */
let antes=[];
function controle(){const p=navigator.getGamepads&&[...navigator.getGamepads()].find(Boolean);if(!p)return;const [x,y]=p.axes;
 if(Math.hypot(x,y)>.25)joy={id:'gp',x:-99,y:-99,dx:x,dy:y};else if(joy&&joy.id==='gp')joy=null;
 const acoes={0:()=>attack(),1:roll,2:()=>usar(0),3:()=>usar(1),5:()=>usar(2),4:null,7:()=>conversar(),8:montar,9:()=>abrirMenu()};
 p.buttons.forEach((b,i)=>{if(i===4){if(b.pressed!==antes[4])bloq=b.pressed}else if(b.pressed&&!antes[i]&&acoes[i])acoes[i]();antes[i]=b.pressed})}

/* ---------- atualização ---------- */
const atualizarRpg=update;
update=function(dt){controle();if(paused)return;atualizarRpg(dt);comboT-=dt;if(P.comida>0)P.comida-=dt;
 if(bloq&&P.mp<=0)bloq=false;if(naCava!==null)montado=false;
 conquistas(dt);rotinas(dt);
 if(pesca){const antesT=pesca.t;pesca.t-=dt;if(antesT>0&&pesca.t<=0){toast('! Puxe agora');beep(700,.3,'square',.08)}if(dist(P.x,P.y,pesca.x,pesca.y)>20||pesca.t<-1.1){if(pesca.t<-1.1)toast('O peixe escapou');pesca=null}}
 if(P.pet){pet.cd-=dt;let alvo,bd=170;if(P.pet==='lobo')for(const f of foes){if(f.dead)continue;const d=dist(P.x,P.y,f.x,f.y);if(d<bd){bd=d;alvo=f}}
  const tx=alvo?alvo.x:P.x-face[0]*34,ty=alvo?alvo.y:P.y-face[1]*34-(P.pet==='coruja'?22:0),d=dist(pet.x,pet.y,tx,ty);
  if(d>500){pet.x=P.x;pet.y=P.y}else if(d>(alvo?alvo.r+6:4)){const v=Math.min(d,(alvo?170:200)*dt);pet.x+=(tx-pet.x)/d*v;pet.y+=(ty-pet.y)/d*v}else if(alvo&&pet.cd<=0){pet.cd=1;hurt(alvo,RPG.dmg(.4))}
  if(P.pet==='coruja')P.hp=Math.min(maxHp(),P.hp+maxHp()*.004*dt)}
 for(const f of foes){if(!f.boss||f.dead)continue;if(!f.fase3&&f.hp<f.max*.25){f.fase3=1;f.sBase=f.s;f.s*=1.2;ring(f,18,.1);shake=.5;toast(f.n+' entra em fúria!')}else if(f.fase3&&f.hp>f.max*.6){f.fase3=0;f.s=f.sBase}}};

/* ---------- desenho ---------- */
const heroiBase=pintarHeroi;
pintarHeroi=function(cx,x,y){const ant=c;c=cx;const noJogo=cx===g;
 if(noJogo&&montado){const s=face[0]<0?-1:1,b=hero.moving?Math.sin(time*14)*4:0;E(x,y+16,22,6,'#0006');for(const [i,q] of [[-14,1],[-6,-1],[7,1],[14,-1]])R(x+i-2,y+4,5,13+b*q/2,'#4a2c16');E(x,y+2,20,10,'#7a4a26');Pg([[x+s*12,y-2],[x+s*24,y-18],[x+s*32,y-14],[x+s*22,y+4]],'#7a4a26');Pg([[x+s*24,y-18],[x+s*38,y-10],[x+s*30,y-7]],'#8a5830');Pg([[x+s*12,y-4],[x+s*24,y-20],[x+s*18,y-2]],'#2a160a');Pg([[x-s*18,y],[x-s*30,y+10+b],[x-s*19,y+6]],'#2a160a');R(x-8,y-7,16,6,'#8c2430');heroiBase(cx,x,y-13)}
 else heroiBase(cx,x,y);
 if(noJogo){if(bloq){c.strokeStyle='#cfe0ff';c.lineWidth=5;const a=Math.atan2(face[1],face[0]);c.beginPath();c.arc(x,y-3,21,a-1,a+1);c.stroke()}if(P.titulo)label(P.titulo,x,y-(montado?48:34),'#ffd97a',9)}c=ant};
const desenharRpg=draw;
draw=function(){desenharRpg();const sw=vw/Z,sh=vh/Z,cx=Math.max(0,Math.min(W*T-sw,P.x-sw/2)),cy=Math.max(0,Math.min(H*T-sh,P.y-sh/2));c=g;g.save();g.setTransform(ratio*Z,0,0,ratio*Z,-cx*ratio*Z,-cy*ratio*Z);
 if(P.pet){const {x,y}=pet,s=P.x<x?-1:1,b=Math.sin(time*9)*2;if(P.pet==='lobo'){E(x,y+9,12,4,'#0005');for(const i of [-8,-3,3,8])R(x+i-1,y+2,3,7+(i>0?b:-b)/2,'#5a5e6a');E(x,y,11,6,'#777c8a');O(x+s*11,y-5,6,'#777c8a');Pg([[x+s*8,y-9],[x+s*9,y-15],[x+s*13,y-10]],'#777c8a');R(x+s*12,y-7,2,2,'#ffe27a');Pg([[x-s*9,y-2],[x-s*19,y-8+b],[x-s*9,y+2]],'#777c8a')}
  else{O(x,y-6,14,'#ffe9a022');E(x,y-6,6,8,'#c9a77a');for(const q of [-1,1])Pg([[x+q*4,y-8],[x+q*16,y-12+b*3],[x+q*6,y-2]],'#a8845a');O(x-3,y-9,2.5,'#fff');O(x+3,y-9,2.5,'#fff');R(x-3,y-9,1.5,1.5,'#000');R(x+2,y-9,1.5,1.5,'#000')}}
 if(pesca){const x=P.x+face[0]*38,y=P.y+face[1]*38;c.strokeStyle='#eee';c.lineWidth=1;c.beginPath();c.moveTo(P.x,P.y-10);c.quadraticCurveTo((P.x+x)/2,P.y-34,x,y+Math.sin(time*4)*2);c.stroke();O(x,y+Math.sin(time*4)*2,4,'#d8403a');if(pesca.t<=0)label('!',x,y-12,'#ffd23f',26)}
 g.restore()};

/* ---------- telas novas ---------- */
ABAS.best='Bestiário';ABAS.conq='Conquistas';
PAGINAS.best=c=>{c.append(el('h2','Bestiário'),el('p','A fraqueza de cada criatura é revelada após 5 vitórias (chefes: 1).'));
 for(const k of [...Object.keys(KIND),...Object.keys(BOSS)]){const n=P.best[k]||0,boss=!!BOSS[k],[fraco,resiste]=FRAQ[k]||[],sabe=n>=(boss?1:5);
  c.append(linha(n?nomeMonstro(k):'???',n?(boss?'Chefe. ':BESTA[k]+' ')+'Derrotados: '+n+(sabe?' · Fraco: '+(fraco||'nada')+' · Resiste: '+(resiste||'nada'):''):'Ainda não enfrentado'))}};
PAGINAS.conq=c=>{const feitas=CONQ.filter(q=>P.conq[q[0]]).length;c.append(el('h2','Conquistas '+feitas+'/'+CONQ.length),el('p','Título em uso: '+(P.titulo||'nenhum')));
 for(const [id,n,d,,ouro,t] of CONQ)c.append(linha(n,d+' · '+ouro+' ouro · título "'+t+'"',...(P.conq[id]?[bt(P.titulo===t?'Em uso':'Usar título',()=>{P.titulo=P.titulo===t?'':t;abrirMenu()})]:[])));
 c.append(el('h2','Reputação'));for(const k in REINOS){const [n,,desc]=nivelRep(k);c.append(linha(REINOS[k]+': '+n,(P.rep[k]||0)+' pontos · desconto '+Math.round(desc*100)+'% · preços da região '+Math.round(MERCADO[k]*100)+'%'))}};
const heroiPag=PAGINAS.heroi;
PAGINAS.heroi=c=>{heroiPag(c);c.append(el('h3','Montaria e companheiro'));c.append(linha(P.cavalo?'Cavalo':'Sem cavalo',P.cavalo?'Use o botão Montar no topo da tela':'Compre com a Tina, em Alvora'));
 for(const k in BICHOS)if(P.pets[k])c.append(linha(BICHOS[k][0],BICHOS[k][2],bt(P.pet===k?'Dispensar':'Chamar',()=>{P.pet=P.pet===k?null:k;abrirMenu()})));
 c.append(el('p','Arma encantada: '+(P.encanto||'não')))};
const invPag=PAGINAS.inv;
PAGINAS.inv=c=>{invPag(c);c.append(el('h2','Cozinha'),el('p','Peixes '+P.peixe+' · Ervas '+P.erva+'. Pesque chegando à beira da água e tocando em Pescar. Ruínas secretas ensinam receitas ('+ruinas()+'/5).'));
 for(const [n,d,req,custo,fn] of RECEITAS){if(ruinas()<req){c.append(linha('Receita desconhecida','Descubra '+req+' ruína(s)'));continue}
  c.append(linha(n,d,bt('Cozinhar',()=>{for(const k in custo)P[k]-=custo[k];fn();toast(n+' pronto');abrirMenu()},Object.entries(custo).some(([k,v])=>P[k]<v))))}};
const optPag=PAGINAS.opt;
PAGINAS.opt=c=>{optPag(c);const nomes=['Fácil','Normal','Difícil'];c.append(linha('Dificuldade','Muda o dano que você recebe',bt(nomes[P.opt.dif],()=>{P.opt.dif=(P.opt.dif+1)%3;abrirMenu()})));
 c.append(el('h3','Salvamento'),el('p','O jogo salva sozinho. Aqui você guarda um ponto para voltar depois.'));
 c.append(linha('Salvar agora','Guarda uma cópia manual',bt('Salvar',()=>{save();try{localStorage.setItem(SAVE+'-manual',JSON.stringify(P));toast('Jogo salvo')}catch(e){toast('Não foi possível salvar')}})));
 let tem=false;try{tem=!!localStorage.getItem(SAVE+'-manual')}catch(e){}
 c.append(linha('Carregar cópia','Volta ao último salvamento manual',bt('Carregar',()=>{try{P=JSON.parse(localStorage.getItem(SAVE+'-manual'))}catch(e){return}naCava=null;montado=false;pesca=null;populate();save();fecharMenu();toast('Jogo carregado')},!tem)));
 c.append(el('p','Controle externo: analógico anda, A ataca, B rola, X/Y/RB habilidades, LB bloqueia, RT conversa, Select monta, Start abre o menu.'))};

/* ---------- botões ---------- */
$('blq').addEventListener('pointerdown',e=>{e.preventDefault();if(!paused){bloq=true;montado=false;e.target.setPointerCapture(e.pointerId)}});
for(const ev of ['pointerup','pointercancel','lostpointercapture'])$('blq').addEventListener(ev,()=>bloq=false);
$('mont').onclick=()=>{if(!paused)montar()};
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(paused)return;if(k==='o')bloq=true;if(k==='r')montar()});
addEventListener('keyup',e=>{if(e.key.toLowerCase()==='o')bloq=false});
const hudRpg=hud;
hud=function(dt){hudRpg(dt);$('mont').hidden=!P.cavalo;$('mont').textContent=montado?'Descer':'Montar';
 const t=pesca?'Puxar':!near()&&temAgua()?'Pescar':'Conversar';if($('talk').textContent!==t)$('talk').textContent=t;$('talk').classList.toggle('on',!!near()||!!pesca||temAgua())};

/* ---------- dados novos no save ---------- */
const prepararBase=preparar;
preparar=function(){const d={best:{},conq:{},titulo:'',rep:{},cavalo:0,pets:{},pet:null,peixe:0,pescados:0,comida:0,encanto:null};for(const k in d)if(P[k]===undefined)P[k]=d[k];if(P.opt&&P.opt.dif===undefined)P.opt.dif=1;prepararBase();if(P.opt.dif===undefined)P.opt.dif=1;montado=false;pesca=null};
preparar();
