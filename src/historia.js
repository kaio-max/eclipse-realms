/* ===== Capitais muradas, bandidos e ruínas, as dez cartas, a missão divina e o Despertar ===== */

/* ---------- capitais: muralhas enormes e palácio no centro ---------- */
const CIDADE={x0:114,x1:186,y0:90,y1:140};
function cidade(k){const {x0,x1,y0,y1}=CIDADE,borda=(x,y)=>x<x0+2||x>x1-2||y<y0+2||y>y1-2,portao=(x,y)=>road(x,y)||(Math.abs(x-150)<=2&&(y<y0+2||y>y1-2))||(Math.abs(y-115)<=2&&(x<x0+2||x>x1-2));
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){if(!borda(x,y)){if(map[y][x]!==9&&map[y][x]!==1&&map[y][x]!==11)por(x,y,0);continue}
  if(portao(x,y)){por(x,y,11);continue}por(x,y,8);props.push({type:'muro',k,x:x*T,y:y*T,by:(y+1)*T})}
 for(const [x,y] of [[x0,y0],[x1-1,y0],[x0,y1-1],[x1-1,y1-1],[146,y0],[154,y0],[146,y1-1],[154,y1-1],[x0,111],[x0,119],[x1-1,111],[x1-1,119]])props.push({type:'torre',k,x:(x+1)*T,y:(y+2)*T,by:(y+2)*T+1});
 /* bairros */
 for(const y of [93,100,123,131])for(const x of [118,127,136,160,169,178]){if(x>=132&&x<=165&&y>=93&&y<131)continue;let ok=true;
  for(let j=y-1;j<y+5;j++)for(let i=x-1;i<x+6;i++)if(map[j][i]===9||map[j][i]===8||road(i,j))ok=false;
  if(ok){building(x,y,5,4,k,'Casa');for(let j=y;j<y+4;j++)for(let i=x;i<x+5;i++)pintarMini(i,j)}}}

/* ---------- acampamentos de bandidos e construções abandonadas ---------- */
let LOCAIS=[];
function locais(k){let s=911+ORDEM.indexOf(k)*5501;const rd=(a,b)=>(s=(s*16807)%2147483647,a+s%(b-a+1));LOCAIS=[];
 const alc=alcance(),fixos=[...props.filter(p=>p.type!=='muro').map(p=>[p.x/T,p.y/T,9]),...Object.values(ARENAS).map(([x,y])=>[x,y,14]),...MUNDIAL_PONTOS.map(([x,y])=>[x,y,12]),...Object.values(MAPAS[k].saidas).map(l=>[...PONTOS[l],16]),[150,115,50]];
 for(const tipo of ['bandidos','abandonado','bandidos','abandonado']){for(let t=0;t<8000;t++){const x=rd(10,278),y=rd(8,200);
   if(k==='campos'&&y<56&&x>90&&x<210)continue;if(!alc[(x+6)+(y+5)*W]||fixos.some(([a,b,d])=>dist(x+6,y+5,a,b)<d+6))continue;
   let ok=true;for(let j=y-1;ok&&j<y+12;j++)for(let i=x-1;i<x+14;i++){const v=map[j][i];if(v===1||v===11||v===9||v===3||v===13){ok=false;break}}if(!ok)continue;
   const l={tipo,x:x+6,y:y+5,i:LOCAIS.length};LOCAIS.push(l);fixos.push([l.x,l.y,18]);for(let j=y;j<y+11;j++)for(let i=x;i<x+13;i++)por(i,j,0);
   const poe=(t2,dx,dy,extra)=>props.push({type:t2,local:l.i,x:(l.x+dx)*T,y:(l.y+dy)*T,by:(l.y+dy)*T,...extra});
   if(tipo==='bandidos'){poe('fogueira',0,0);poe('tenda',-4,-3);poe('tenda',4,-3);poe('tenda',-4,3);poe('entulho',4,3,{id:k+l.i+'a'})}
   else{for(let i=-5;i<=5;i++)for(const dy of [-4,4])if(rd(0,3)&&Math.abs(i)>1)por(l.x+i,l.y+dy,8);for(let j=-3;j<=3;j++)for(const dx of [-5,5])if(rd(0,3)&&Math.abs(j)>1)por(l.x+dx,l.y+j,8);
    poe('entulho',-3,-2,{id:k+l.i+'a'});poe('entulho',3,-1,{id:k+l.i+'b'});poe('entulho',0,2,{id:k+l.i+'c'})}
   break}}}

/* ---------- as dez cartas ---------- */
const CARTAS=[
 ['Carta de um escriba','Antes do eclipse, o mundo já era dividido, mas tinha um dono.\n\nAlvora, a terra verde. Geada, a terra do inverno. Sahir, a terra da areia. Brasa, a terra do fogo. E Lunaris, a terra da lua.\n\nCinco reinos, cinco povos, cinco jeitos de viver. E por cima de todos eles, um rei só: Vaelor.\n\nVaelor não era um tirano. Estas folhas não falam dele com ódio no começo, falam com respeito. Ele era o rei que tinha juntado o que vivia separado. O povo confiava nele. Os cinco conselheiros, um de cada reino, sentavam ao lado dele.\n\nEle tinha uma rainha. E tinha uma filha.'],
 ['Bilhete de uma ama','A princesa Ilse.\n\nIlse nasceu na noite de um eclipse. Não um eclipse qualquer, o eclipse que todo mundo em Lunaris temia. Os velhos diziam que criança nascida naquela noite não pertence só a esse mundo. Pertence aos dois.\n\nVaelor não ligou. Para ele, Ilse era só a filha dele. E era a coisa que ele mais amava no mundo.'],
 ['Diário de um curandeiro','Ilse adoeceu ainda criança.\n\nNão foi uma doença comum. Chamamos de febre, mas nenhum curandeiro de Alvora conseguiu baixar ela. A menina queimava por dentro, falava dormindo, chamava por coisas que ninguém via.\n\nVaelor fez de tudo. Chamou curandeiro, chamou mago, chamou sacerdote. Nada.\n\nEntão ele chamou Mestre Anzo.'],
 ['Mapa anotado','Anzo era o único homem que entendia do outro lado. O único que sabia o que dorme atrás do eclipse. Vaelor pediu, implorou, ofereceu o reino inteiro.\n\nAnzo negou.\n\nNão por maldade. Anzo sabia o que acontece quando alguém volta. Ele sabia que o que volta não é a pessoa. E ele tentou avisar o rei.\n\nVaelor não aceitou o não.\n\nE Ilse morreu.'],
 ['Ordem real rasgada','Um rei que perde a filha e aceita, vira um rei triste. Vaelor não aceitou. Ele virou outra coisa.\n\nEm cada reino existia uma relíquia. Cinco no total, uma guardada em cada terra. Elas não eram tesouro, eram selo: coisa antiga, feita para manter o equilíbrio entre o mundo dos vivos e o que dorme do outro lado. Ninguém juntava as cinco. Era proibido.\n\nVaelor mandou buscar as cinco.'],
 ['Carta de um ferreiro','Ele levou todas para o ferreiro real e mandou fundir. Não numa espada. Não num escudo.\n\nNuma coroa.\n\nEu obedeci, porque ordem de rei não se discute. Mas escrevo aqui, escondido, o que aconteceu na forja: as cinco relíquias não derreteram como metal comum. Elas gritaram. E a coroa que saiu de lá não saiu dourada, nem brilhando de poder.\n\nSaiu fria e cinzenta. Como cinza de coisa morta.'],
 ['Relato de um soldado','Na noite em que a coroa ficou pronta, o céu fechou de novo: o segundo eclipse.\n\nVaelor subiu até a sala do trono, sozinho, e pôs a coroa na cabeça. O céu não voltou. A luz não retornou direito. E no castelo, os mortos se levantaram.\n\nGuardas mortos há anos. Servos enterrados no pátio. Reis antigos na cripta. Todos de pé, todos esperando ordem.\n\nVaelor procurou no meio deles. Chamou o nome dela. Gritou o nome dela.\n\nNenhum deles era a Ilse. Eram só ossos obedecendo.'],
 ['Carta da rainha','Meu marido começou a drenar a terra. A coroa pedia força, e ele tirava essa força do próprio reino. De cada terra, um pouco. Depois muito. Depois tudo que conseguia.\n\nE a terra respondeu do jeito que terra responde quando roubam dela: acordando o que estava dormindo.\n\nEm Alvora, o gigante de pedra acordou. Em Geada, o inverno ganhou fome. Em Sahir, a areia começou a engolir caravanas. Em Brasa, o fogo da terra subiu. E em Lunaris, a coisa que dorme atrás da lua ganhou um caminho para cá.\n\nEle não virou monstro porque quis poder. Ele virou monstro porque não aguentou o silêncio do quarto dela.'],
 ['Confissão de um conselheiro','Quem salvou o mundo de acabar naquela época não foi um herói. Fomos nós, os cinco conselheiros, um de cada reino.\n\nNão conseguimos matar Vaelor. Ninguém consegue, com a coroa na cabeça dele. Então fizemos a única coisa possível: tiramos a força dele.\n\nRoubamos as relíquias de volta, e cada um enterrou a relíquia do seu reino sob uma estátua, longe, escondida. Sem as cinco alimentando ele de fora, o Rei Sombrio não pode sair do castelo. Está preso lá até hoje, cercado pelos mortos que obedecem e que nunca são a Ilse.'],
 ['Última folha de Anzo','Não escrevo como matar o Rei Sombrio.\n\nEscrevo que ele ainda pode ser libertado. Vaelor ainda está lá dentro, embaixo da coroa. O rei que amava a filha ainda existe, preso no próprio luto, e é o luto que alimenta a coroa, não o contrário.\n\nQuem reunir esta história inteira vai entender o rei em vez de odiar ele. E só quem entende consegue fazer o ritual: acender os cinco altares, um em cada reino. Cada altar aceso devolve à terra o que foi drenado dela, e enfraquece a coroa.\n\nDepois dos cinco acesos, suba até o castelo. Não para matar. Para tirar a coroa da cabeça de um pai que nunca conseguiu enterrar a filha.']];
const CHANCE=.04;
/* pagina cartas longas: se não couber de uma vez, mostra "na folha de trás" com um botão Passar */
function paginar(t,n){const r=[];let s=t;while(s.length>n){let i=s.lastIndexOf('\n\n',n);if(i<30)i=s.lastIndexOf(' ',n);if(i<0)i=n;r.push(s.slice(0,i).trim());s=s.slice(i).trim()}r.push(s);return r}
function lerCarta(titulo,texto,extra){const pgs=paginar(texto,380);let i=0;
 const mostra=()=>{const ult=i===pgs.length-1,tit=titulo+(pgs.length>1?' · folha '+(i+1)+' de '+pgs.length+(i?' (verso)':''):'');
  dialog(tit,pgs[i]+(ult&&extra?extra:''),ult?[]:[['Passar »',()=>{i++;mostra()}]])};
 mostra()}
function acharCarta(){if(P.cartas>=10)return false;const n=P.cartas++,[t,txt]=CARTAS[n];beep(523,.6,'sine',.1);setTimeout(()=>beep(784,.8,'sine',.09),250);hist('Carta '+P.cartas+'/10: '+t);
 const extra=P.cartas===1?'\n\nMissão secreta iniciada: Ecos do Passado. Veja a aba Crônicas no menu.':P.cartas===10?'\n\nMissão divina liberada: O Caminho do Despertar. Altares surgiram nos cinco reinos.':'';
 save();lerCarta('Carta '+P.cartas+' de 10 · '+t,txt,extra);if(P.cartas===10)erguer();return true}
const tentarCarta=()=>Math.random()<CHANCE&&acharCarta();

/* ---------- missão divina: altares, provas e o mosteiro ---------- */
const PROVAS={campos:['Sinos de Alvora','sinos'],neve:['Pulso do Gelo','pulso'],deserto:['Memória das Areias','pares'],brasa:['Contagem na Lava','ordem'],luna:['Luzes da Lua','luzes']};
const nProvas=()=>ORDEM.filter(k=>P.provas[k]===2).length;
function erguer(){const k=mapaPronto;if(P.cartas<10)return;
 if(!props.some(p=>p.type==='altar')){const l=LOCAIS.find(l=>l.tipo==='abandonado')||LOCAIS[0];if(l)props.push({type:'altar',x:l.x*T+16,y:(l.y-2)*T,by:(l.y-2)*T})}
 if(k==='campos'&&nProvas()===5&&!NPCS.some(n=>n.id==='anzo')){const l=LOCAIS.filter(l=>l.tipo==='abandonado')[1]||LOCAIS[0];if(!l)return;const n=npc('anzo','Mestre Anzo',l.x+.5,l.y+.5,'#d8902a','monge');n.x0=n.x;n.y0=n.y;NPCS.push(n);props.push({type:'mosteiro',x:l.x*T+16,y:(l.y-1)*T,by:(l.y-1)*T})}}
function altar(){const k=mapaPronto,[nome]=PROVAS[k];if(P.provas[k]===2)return dialog('Altar aceso','Prova concluída. Altares acesos: '+nProvas()+' de 5.',[]);
 if(P.provas[k]===undefined){P.provas[k]=0;P.provaBase[k]=P.cont['band_'+k]||0;save()}
 const v=(P.cont['band_'+k]||0)-P.provaBase[k];
 if(v<8)return dialog('Altar de '+REINOS[k],'Primeiro, limpe os caminhos: derrote 8 bandidos dos acampamentos deste reino.\nDerrotados: '+v+' de 8.',[]);
 dialog('Altar de '+REINOS[k],'Os caminhos estão limpos. Agora vem a prova: '+nome+'.',[['Começar',()=>JOGOS[PROVAS[k][1]](()=>{P.provas[k]=2;gain(1500,1000);hist('Venceu a prova '+nome);save();
  dialog('Altar aceso',nProvas()===5?'Os cinco altares brilham. O mosteiro de Anzo se revelou em Alvora.':'Faltam '+(5-nProvas())+' altares, nos outros reinos.',[]);erguer()})]])}

/* ---------- minigames ---------- */
function mesa(titulo,texto){paused=true;joy=null;const d=$('dlg');d.hidden=false;$('pad').hidden=true;d.innerHTML='';const info=el('p',texto),area=el('div',undefined,'jogo');d.append(el('h2',titulo),info,area,bt('Desistir',close));return{info,area,vivo:()=>!d.hidden&&area.isConnected}}
const grade=(area,n)=>area.style.gridTemplateColumns='repeat('+n+',auto)';
const embaralhar=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const JOGOS={
 sinos(ganhou){const m=mesa('Sinos de Alvora','Ouça e repita a sequência. São 6 toques.'),cores=['#c8453d','#4d9a48','#3f6fbf','#d9a62a'];let seq=[],pos=0,mostrando=true;grade(m.area,4);
  const sinos=cores.map((cor,i)=>{const b=bt('🔔',()=>{if(mostrando)return;acender(i);if(seq[pos]!==i){m.info.textContent='Errou. Recomeçando…';seq=[];mostrando=true;return setTimeout(rodada,900)}if(++pos===seq.length){if(seq.length===6)return ganhou();mostrando=true;setTimeout(rodada,700)}});b.style.background=cor;b.style.opacity=.55;m.area.append(b);return b});
  const acender=i=>{sinos[i].style.opacity=1;beep(300+i*130,.3,'sine',.09);setTimeout(()=>sinos[i].style.opacity=.55,300)};
  function rodada(){if(!m.vivo())return;seq.push(Math.random()*4|0);pos=0;m.info.textContent='Ouça… ('+seq.length+' de 6)';seq.forEach((i,n)=>setTimeout(()=>{if(m.vivo())acender(i)},n*500+300));setTimeout(()=>{mostrando=false;if(m.vivo())m.info.textContent='Sua vez'},seq.length*500+300)}rodada()},
 pulso(ganhou){const m=mesa('Pulso do Gelo','Toque quando a marca estiver na faixa azul. 5 acertos seguidos.'),trilho=el('div',undefined,'trilho'),zona=el('b'),marca=el('i');zona.style.cssText='left:42%;width:16%;background:#3f86b5';marca.style.cssText='width:4px;background:#fff';trilho.append(zona,marca);m.area.style.display='block';let x=0,n=0,t0=performance.now();
  m.area.append(trilho,bt('Agora!',()=>{if(x>=40&&x<=60){n++;beep(600+n*80,.2,'sine',.09)}else{n=0;beep(120,.2,'square',.08)}m.info.textContent='Acertos seguidos: '+n+' de 5';if(n===5)ganhou()}));
  (function anda(t){if(!m.vivo())return;x=50+50*Math.sin((t-t0)/1000*(2.4+n*.5));marca.style.left=x+'%';requestAnimationFrame(anda)})(t0)},
 pares(ganhou){const m=mesa('Memória das Areias','Encontre os 6 pares.'),cartas=embaralhar([...'🐍🦂🏺👁☀🌙🐍🦂🏺👁☀🌙'.match(/./gu)]);grade(m.area,6);let aberta=null,feitos=0,trava=false;
  cartas.forEach(s=>{const b=bt('?',()=>{if(trava||b.textContent!=='?')return;b.textContent=s;if(!aberta){aberta=b;return}if(aberta.textContent===s){aberta=null;beep(700,.15,'sine',.08);if(++feitos===6)ganhou()}else{trava=true;const a=aberta;aberta=null;setTimeout(()=>{a.textContent=b.textContent='?';trava=false},700)}});m.area.append(b)})},
 ordem(ganhou){const m=mesa('Contagem na Lava','Toque do 1 ao 16, em ordem, em 25 segundos.');let prox=1,fim=0,rel=0;grade(m.area,4);
  const montar=()=>{m.area.textContent='';prox=1;fim=0;clearInterval(rel);for(const n of embaralhar(Array.from({length:16},(_,i)=>i+1)))m.area.append(bt(String(n),function(){}));
   for(const b of m.area.children)b.onclick=()=>{if(+b.textContent!==prox)return beep(120,.1,'square',.07);if(prox===1){fim=Date.now()+25000;rel=setInterval(()=>{if(!m.vivo())return clearInterval(rel);const r=Math.ceil((fim-Date.now())/1000);m.info.textContent='Tempo: '+r+' s';if(r<=0){clearInterval(rel);m.info.textContent='O tempo acabou. Tente de novo.';montar()}},250)}b.disabled=true;beep(300+prox*30,.1,'sine',.08);if(prox++===16){clearInterval(rel);ganhou()}}};montar()},
 luzes(ganhou){const m=mesa('Luzes da Lua','Acenda todas. Tocar numa luz troca ela e as vizinhas.'),luz=Array(9).fill(1);grade(m.area,3);const vira=i=>{for(let j=0;j<9;j++)if(Math.abs(i%3-j%3)+Math.abs((i/3|0)-(j/3|0))<=1)luz[j]^=1};
  embaralhar([0,1,2,3,4,5,6,7,8]).slice(0,4).forEach(vira);const bts=luz.map((_,i)=>{const b=bt('',()=>{vira(i);pinta();beep(400+i*40,.15,'sine',.08);if(luz.every(v=>v))ganhou()});m.area.append(b);return b}),pinta=()=>bts.forEach((b,i)=>{b.textContent=luz[i]?'🌕':'🌑'});pinta()}};

/* ---------- o Despertar ---------- */
const DESPERTAR={guerreiro:'Titã da Guerra',cavaleiro:'Bastião Divino',assassino:'Sombra Eterna',mago:'Arquimago',arqueiro:'Olho do Céu',paladino:'Avatar da Luz',necromante:'Senhor das Almas',berserker:'Fúria Primordial',invocador:'Rei dos Espíritos',cacador:'Caçada Celeste'};
let desp=0,despCd=0;
function despertar(){if(paused||!P.desperto||despCd>0)return;desp=15;despCd=90;P.hp=maxHp();P.mp=maxMp();shake=.7;toast('DESPERTAR: '+DESPERTAR[P.cls]);beep(220,1,'sawtooth',.1);setTimeout(()=>beep(440,1,'triangle',.1),200);
 fx.push({x:P.x,y:P.y,ring:200,t:.6,cor:'#fff2a0'});for(const f of vivos(200))acerta(f,RPG.hab(4))}
function monge(){if(P.desperto)return dialog('Mestre Anzo','"O que despertou não volta a dormir. Agora vá, e liberte o rei."',[]);
 dialog('Mestre Anzo','"Você juntou a história e acendeu os cinco altares. Muitos quiseram o poder. Poucos quiseram entender.\nSente-se. Respire."',[['Despertar',()=>{P.desperto=1;hist('Despertou: '+DESPERTAR[P.cls]);dar(novoItem(4));P.hp=maxHp();save();dialog('Habilidade desperta',DESPERTAR[P.cls]+'\n\nUse o botão Despertar: 15 segundos com +60% de dano e +25% de velocidade, vida e mana cheias e uma explosão ao redor. Recarrega em 90 segundos. Você também ganhou +100 de vida máxima e um item lendário.',[])}]])}
const forcaD=RPG.forca;RPG.forca=function(){return forcaD.call(RPG)*(desp>0?1.6:1)};
const spdD=RPG.spd;RPG.spd=()=>spdD()*(desp>0?1.25:1);
const hpD=RPG.hp;RPG.hp=()=>hpD()+(P.desperto?100:0);
$('desp').addEventListener('pointerdown',e=>{e.preventDefault();despertar()});
addEventListener('keydown',e=>{if(e.key.toLowerCase()==='f')despertar()});
const falarH=talk;talk=function(n){if(n.role==='monge')return monge();falarH(n)};
const chatH=chat;chat=function(n){if(n.role==='monge')return monge();chatH(n)};

/* ---------- ligação com o mundo ---------- */
const carregarH=carregar;carregar=function(k){carregarH(k);cidade(k);locais(k);erguer()};
const popularH=populate;
populate=function(){popularH();desp=0;despCd=0;const k=P.mapa,nv=NIVEIS[k][Object.keys(NIVEIS[k])[0]]+2,q=1+(nv-1)*.09;
 for(const l of LOCAIS){if(l.tipo!=='bandidos')continue;for(let i=0;i<6;i++){const an=i/6*6.283,f=mk('bandido',(l.x+Math.cos(an)*3)*T,(l.y+Math.sin(an)*2.5)*T);Object.assign(f,{nv,acamp:k,d:Math.round(f.d*(1+(nv-1)*.045)),xp:Math.round(f.xp*q)});f.hp=f.max=Math.round(f.max*q*(i?1:3));
   if(!i){f.elite='Líder dos bandidos';f.r+=4;f.xp*=3;f.g*=4}else if(i%2){f.ranged=0;f.s=80}foes.push(f)}}};
const ferirH=hurt;hurt=function(f,dmg){const vivo=!f.dead;ferirH(f,dmg);if(vivo&&f.dead&&f.acamp){P.cont['band_'+f.acamp]=(P.cont['band_'+f.acamp]||0)+1;if(paused||!tentarCarta())save()}};
const atualizarH=update;
update=function(dt){if(paused)return;desp-=dt;despCd-=dt;atualizarH(dt);if(paused||masm)return;const perto=(x,y,d)=>dist(P.x,P.y,x,y)<d;
 for(const l of LOCAIS){const id=mapaPronto+l.i;if(!P.vistos[id]&&perto(l.x*T,l.y*T,220)){P.vistos[id]=1;toast(l.tipo==='bandidos'?'Acampamento de bandidos!':'Uma construção abandonada…')}}
 for(const p of props){if(p.type==='entulho'){if(!perto(p.x,p.y,28)||(P.buscas[p.id]||0)>P.tempo)continue;P.buscas[p.id]=P.tempo+300;burst(p.x,p.y,'#c8b088',12);beep(200,.15,'square',.05);if(!tentarCarta()){const g=5+(Math.random()*20|0);P.gold+=g;toast('Você vasculhou e achou '+g+' de ouro');save()}return}
  if(p.type==='altar'){if(!perto(p.x,p.y+10,34)){p.dentro=0}else if(!p.dentro){p.dentro=1;altar();return}}}};
const hudH=hud;
hud=function(dt){hudH(dt);const b=$('desp');b.hidden=!P.desperto;if(P.desperto){const t=desp>0?'Ativo '+Math.ceil(desp):despCd>0?Math.ceil(despCd)+' s':'Despertar';if(b.textContent!==t)b.textContent=t;b.style.opacity=despCd>0&&desp<=0?.45:1}};
const dotsH=dots;dots=function(cx,s,ox,oy){dotsH(cx,s,ox,oy);for(const l of LOCAIS)if(P.vistos[mapaPronto+l.i]){cx.fillStyle=l.tipo==='bandidos'?'#ff9a20':'#b0a0ff';cx.fillRect(l.x*s-ox-s*2,l.y*s-oy-s*2,s*4,s*4)}};

/* ---------- desenho ---------- */
const PEDRA={campos:['#8d877c','#6d675e','#a8a296'],neve:['#a8bccd','#8098ac','#dce9f4'],deserto:['#c9a466','#a8864c','#e4c68a'],brasa:['#4a353a','#332428','#6a4a4e'],luna:['#6a66a0','#4c487c','#8a86c4']};
/* texturas reais (pixel art top-down enviadas pelo usuário) para muralhas e minério */
const MUROIMG={};
for(const k of ['campos','neve','deserto','brasa','luna'])MUROIMG[k]={horiz:new Image(),torre:new Image()};
MUROIMG.campos.horiz.src='@@MURO_CAMPOS_HORIZ@@';MUROIMG.campos.torre.src='@@MURO_CAMPOS_TORRE@@';
MUROIMG.neve.horiz.src='@@MURO_NEVE_HORIZ@@';MUROIMG.neve.torre.src='@@MURO_NEVE_TORRE@@';
MUROIMG.deserto.horiz.src='@@MURO_DESERTO_HORIZ@@';MUROIMG.deserto.torre.src='@@MURO_DESERTO_TORRE@@';
MUROIMG.brasa.horiz.src='@@MURO_BRASA_HORIZ@@';MUROIMG.brasa.torre.src='@@MURO_BRASA_TORRE@@';
MUROIMG.luna.horiz.src='@@MURO_LUNA_HORIZ@@';MUROIMG.luna.torre.src='@@MURO_LUNA_TORRE@@';
const MINERIO_IMG=new Image();MINERIO_IMG.src='@@MINERIO@@';
const TEXIMG={grama1:new Image(),grama2:new Image(),terra1:new Image(),pedra_tan:new Image(),pedra_cinza:new Image(),agua:new Image()};
TEXIMG.grama1.src='@@TX_GRAMA1@@';TEXIMG.grama2.src='@@TX_GRAMA2@@';TEXIMG.terra1.src='@@TX_TERRA1@@';TEXIMG.pedra_tan.src='@@TX_PEDRA_TAN@@';TEXIMG.pedra_cinza.src='@@TX_PEDRA_CINZA@@';TEXIMG.agua.src='@@TX_AGUA@@';
const ARVIMG={verde:new Image(),luna:new Image()};ARVIMG.verde.src='@@ARV_VERDE@@';ARVIMG.luna.src='@@ARV_LUNA@@';
const CASA_IMG=new Image();CASA_IMG.src='@@CASA1@@';
const RUINA_IMG=new Image();RUINA_IMG.src='@@RUINA1@@';
const CASTELO_IMG=new Image();CASTELO_IMG.src='@@CASTELO1@@';
const CASA2_IMG=new Image();CASA2_IMG.src='@@CASA2@@';
const LOJA_IMG=new Image();LOJA_IMG.src='@@LOJA1@@';
const FERRARIA_IMG=new Image();FERRARIA_IMG.src='@@FERRARIA1@@';
const ESTALAGEM_IMG=new Image();ESTALAGEM_IMG.src='@@ESTALAGEM1@@';
const ALQUIMIA_IMG=new Image();ALQUIMIA_IMG.src='@@ALQUIMIA1@@';
const GUILDA_IMG=new Image();GUILDA_IMG.src='@@GUILDA1@@';
const POCO_IMG=new Image();POCO_IMG.src='@@POCO1@@';
const HOUSE_IMGS={Loja:LOJA_IMG,Ferreiro:FERRARIA_IMG,Estalagem:ESTALAGEM_IMG,Alquimia:ALQUIMIA_IMG,Guildas:GUILDA_IMG,Casa:CASA2_IMG};
const pronta=im=>im.complete&&im.naturalWidth>0;
const propH=prop;
prop=function(p){const {x,y}=p;
 if(p.type==='muro'){const [a,b,d]=PEDRA[p.k],atras=Math.abs(P.x-x-16)<50&&P.y<y+8&&P.y>y-60,im=MUROIMG[p.k].horiz;c.globalAlpha=atras?.4:1;
  if(pronta(im))c.drawImage(im,x-3,y-44,T+6,T+44);else{R(x,y-44,T+.5,T+44,a);R(x,y-44,T,T,d);R(x,y-44,T,3,'#ffffff30');for(let j=-6;j<30;j+=12){R(x,y+j,T,1.5,b);R(x+((j/12&1)?8:22),y+j,1.5,12,b)}if(((x+y)/T|0)%2===0){R(x+6,y-56,20,14,a);R(x+6,y-56,20,4,d)}}
  c.globalAlpha=1;return}
 if(p.type==='torre'){const [a,b,d]=PEDRA[p.k],atras=Math.abs(P.x-x)<50&&P.y<y&&P.y>y-130,im=MUROIMG[p.k].torre;c.globalAlpha=atras?.4:1;
  if(pronta(im)){E(x,y,38,12,'#0004');c.drawImage(im,x-40,y-138,80,138)}else{E(x,y,38,12,'#0004');R(x-30,y-100,60,100,a);R(x+12,y-100,18,100,b);R(x-36,y-110,72,14,d);for(let i=-34;i<30;i+=20)R(x+i,y-122,12,14,d);R(x-4,y-70,8,18,'#1c1008');roofAt(x-28,y-118,56,34,p.k)}
  const f=Math.sin(time*4+x)*4;R(x-1,y-172,2,24,'#ddd');Pg([[x+1,y-172],[x+24,y-166+f],[x+1,y-158]],STY[p.k].flag);c.globalAlpha=1;return}
 if(p.type==='tenda'){E(x,y+12,36,9,'#0005');Pg([[x-34,y+12],[x,y-32],[x+34,y+12]],'#8a6a44');Pg([[x,y-32],[x+34,y+12],[x+10,y+12]],'#6a4e30');Pg([[x-9,y+12],[x,y-8],[x+9,y+12]],'#1c1008');R(x-1,y-40,2,10,'#4a2f1b');return}
 if(p.type==='fogueira'){E(x,y+6,20,8,'#2a1a10');for(const q of [-1,1])Pg([[x-14*q,y+8],[x-10*q,y+2],[x+14*q,y-2],[x+12*q,y+4]],'#5b3b22');const f=Math.sin(time*10+x)*3;O(x,y-8,22,'#ff8a2a22');E(x,y-6,8,12+f,'#ff7a27');E(x,y-3,4,7+f/2,'#ffe27a');return}
 if(p.type==='entulho'){const usado=(P.buscas[p.id]||0)>P.tempo;E(x,y+8,18,6,'#0004');R(x-15,y-4,13,11,'#7a756c');R(x-1,y-9,11,16,'#5c5750');R(x+6,y,12,8,'#8d877a');R(x-9,y-8,16,4,'#6b4a2e');if(!usado){const t=(time*1.5+x)%3;if(t<.5){c.globalAlpha=1-t*2;O(x+3,y-12,3,'#fff6b0');c.globalAlpha=1}}return}
 if(p.type==='altar'){const on=P.provas[mapaPronto]===2;E(x,y+16,30,9,'#0005');R(x-24,y,48,16,'#d8d0bc');R(x-18,y-8,36,10,'#eee6d0');R(x-4,y-30,8,22,'#c8bc98');O(x,y-36,9,on?'#ffe27a':'#8a84a0');O(x,y-36,22+Math.sin(time*3)*3,on?'#ffe27a44':'#ffffff22');if(on)R(x-2,y-120,4,76,'#ffe27a55');return}
 if(p.type==='mosteiro'){for(const q of [-1,1])R(x+q*46-6,y-62,12,70,'#a8322e');R(x-62,y-70,124,10,'#c8453d');Pg([[x-76,y-68],[x-40,y-98],[x+40,y-98],[x+76,y-68]],'#d9a62a');Pg([[x-40,y-96],[x,y-124],[x+40,y-96]],'#b5832a');O(x,y-126,5,'#ffe27a');O(x,y-40,26,'#fff2a022');return}
 propH(p)};
const desenharH=draw;
draw=function(){desenharH();if(desp<=0)return;const sw=vw/Z,sh=vh/Z,cx=Math.max(0,Math.min(W*T-sw,P.x-sw/2)),cy=Math.max(0,Math.min(H*T-sh,P.y-sh/2));c=g;g.save();g.setTransform(ratio*Z,0,0,ratio*Z,-cx*ratio*Z,-cy*ratio*Z);
 O(P.x,P.y-4,30+Math.sin(time*8)*4,'#fff2a02a');for(let i=0;i<10;i++){const t=(time*1.4+i/10)%1;c.globalAlpha=1-t;O(P.x+Math.sin(i*2.3+time*2)*20,P.y+12-t*55,2.5,'#fff2a0')}c.globalAlpha=1;g.restore()};

/* ---------- crônicas (aparece depois da primeira carta) ---------- */
PAGINAS.cron=c=>{c.append(el('h2','Ecos do Passado · '+P.cartas+' de 10'),el('p','Cartas aparecem, raramente, ao derrotar bandidos de acampamento e ao vasculhar entulhos em construções abandonadas (4% de chance).'));
 CARTAS.slice(0,P.cartas).forEach(([t,x],i)=>c.append(el('h3',(i+1)+'. '+t),el('p',x)));
 if(P.cartas>=10){c.append(el('h2','Missão divina: O Caminho do Despertar'),el('p','Acenda os cinco altares. Cada um fica numa construção abandonada: derrote 8 bandidos do reino e vença a prova.'));
  for(const k of ORDEM)c.append(linha(REINOS[k]+' · '+PROVAS[k][0],P.provas[k]===2?'Altar aceso':P.provas[k]===0?'Bandidos: '+Math.min(8,(P.cont['band_'+k]||0)-P.provaBase[k])+' de 8':'Ainda não visitado'));
  c.append(el('p',P.desperto?'Você despertou: '+DESPERTAR[P.cls]+'.':nProvas()===5?'Procure o Mestre Anzo em Alvora.':''))}};
const menuH=abrirMenu;abrirMenu=function(a){if(P.cartas>0)ABAS.cron='Crônicas';else delete ABAS.cron;if(aba==='cron'&&!ABAS.cron)aba='heroi';menuH(a)};
const devH=PAGINAS.dev;PAGINAS.dev=c=>{devH(c);c.append(linha('Achar uma carta','Teste da história',bt('Usar',()=>{fecharMenu();acharCarta()},P.cartas>=10)),linha('Concluir as provas','Exige 10 cartas',bt('Usar',()=>{for(const k of ORDEM)P.provas[k]=2;erguer();save();abrirMenu()},P.cartas<10)))};
CONQ.push(['cronista','Cronista','Reúna as dez cartas',()=>P.cartas>=10,2000,'Cronista'],['desperto','Desperto','Desperte com o Mestre Anzo',()=>!!P.desperto,3000,'Desperto']);
CONQ.push(['lenda_viva','Lenda viva','Alcance o nível máximo (2500)',()=>P.lv>=2500,10000,'Lenda Viva'],
 ['comemorativo','Comemorativo','Resgate um código de evento',()=>!!(P.codigos&&Object.keys(P.codigos).length),300,'Comemorativo'],
 ['flagelo5','Flagelo dos cinco','Derrote os cinco chefes mundiais',()=>Object.keys(MUNDIAIS).every(k=>P.mb[k]?.n>0),4000,'Flagelo dos Cinco'],
 ['guildeiro','Guildeiro lendário','Alcance o nível 10 em uma guilda',()=>Object.keys(GUILDAS).some(k=>nivelG(k)>=10),3000,'Guildeiro Lendário'],
 ['viajante5','Andarilho dos cinco reinos','Viaje para os cinco reinos',()=>ORDEM.every(k=>P.visitados&&P.visitados[k]),800,'Andarilho dos Cinco Reinos']);
const viajarH=viajar;
viajar=function(destino,chegada){P.visitados=P.visitados||{};P.visitados[destino]=1;viajarH(destino,chegada)};
const prepararH=preparar;
preparar=function(){const d={cartas:0,vistos:{},buscas:{},provas:{},provaBase:{},desperto:0,visitados:{campos:1}};for(const k in d)if(P[k]===undefined)P[k]=d[k];prepararH()};

/* ---------- códigos de resgate ---------- */
const CODIGOS={'happy birthday':()=>unico('Varinha de Aniversário (comemorativa)','arma','aniversario')};
const optPagH=PAGINAS.opt;
PAGINAS.opt=c=>{optPagH(c);
 c.append(el('h3','Código'));
 const inp=document.createElement('input');inp.type='text';inp.placeholder='Digite um código';
 inp.style.cssText='width:100%;max-width:260px;font-size:14px;background:#000a;color:var(--fg);border:2px solid var(--line);border-radius:6px;padding:6px;margin:4px 0;display:block';
 c.append(inp);
 c.append(linha('Resgatar código','Cada código só pode ser usado uma vez neste save',bt('Resgatar',()=>{
  const cod=(inp.value||'').trim().toLowerCase();if(!cod)return;
  if(!CODIGOS[cod]){toast('Código inválido');return}
  if(P.codigos[cod]){toast('Você já resgatou esse código');return}
  P.codigos[cod]=1;CODIGOS[cod]();toast('Código resgatado!');save();abrirMenu()
 })))};
preparar();
