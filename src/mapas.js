/* ===== Cinco mapas separados: geração, portos, passagens, vilas, cavernas e viagem =====
   Só o reino atual fica na memória. Cada mapa tem 300 × 220 de superfície e a faixa de cavernas. */

const ORDEM=['campos','neve','deserto','brasa','luna'];
const nomeReino=k=>REINOS[k];
/* zonas de cada reino: [condição, região]; a última é o padrão. b = borda irregular */
const ZONAS={
 campos:(x,y,b)=>y<46&&x>=104&&x<=196?'castelo':y+b<62?'montanha':x+b<112?'floresta':y+b>165?'pantano':x+b>228?'montanha':'campos',
 neve:(x,y,b)=>x+b>205&&y+b<100?'montanha':y+b>172&&x<110?'floresta':'neve',
 deserto:(x,y,b)=>dist(x,y,70,160)+b<32?'campos':x+b<78||y+b<40?'montanha':'deserto',
 brasa:(x,y,b)=>x+b>220?'montanha':y+b<50&&x+b<95?'castelo':'brasa',
 luna:(x,y,b)=>y+b>168?'pantano':x+b>215&&y+b<105?'floresta':'luna'};
const MAPAS={
 campos:{capital:'Alvora, a capital verde',vilas:[['Vila do Moinho',66,88],['Aldeia do Charco',214,184]],
  chefes:{lobo:[50,120],golem:[244,44],bruxa:[108,194],rei:[150,18]},
  cavas:[['Catacumbas de Alvora',196,90,['esqueleto','morcego'],5],['Toca das Aranhas',52,170,['aranha','slime'],7]],
  ruinas:[[24,30],[270,200],[96,58]],saidas:{ida:'oeste'},
  bichos:[['campos','slime',60],['campos','lobo',14],['floresta','lobo',50],['floresta','aranha',34],['pantano','aranha',26],['pantano','slime',26],['montanha','morcego',34],['montanha','esqueleto',24],['montanha','bandido',12],['castelo','esqueleto',40],['castelo','gelo',8],['castelo','diabrete',8]],
  coisas:[['floresta','erva',18],['pantano','erva',12],['montanha','minerio',18],['floresta','madeira',16],['campos','bau',14],['floresta','bau',10],['montanha','bau',10],['pantano','bau',8],['castelo','bau',6]]},
 neve:{capital:'Geada, a cidade de gelo',vilas:[['Refúgio Branco',62,52],['Vila dos Caçadores',216,178]],
  chefes:{yeti:[52,188]},cavas:[['Gruta de Cristal',92,92,['gelo','alfa'],11],['Fenda Gelada',236,68,['gelo','morcego'],13]],
  ruinas:[[30,30],[250,28],[130,200]],saidas:{volta:'leste',ida:'sul'},
  bichos:[['neve','alfa',110],['neve','gelo',80],['neve','morcego',20],['montanha','morcego',26],['montanha','esqueleto',26],['floresta','lobo',24]],
  coisas:[['neve','minerio',20],['floresta','erva',10],['neve','bau',26],['montanha','bau',12],['floresta','bau',6]]},
 deserto:{capital:'Sahir, a cidade dourada',vilas:[['Oásis de Amir',84,150],['Posto das Caravanas',222,58]],
  chefes:{escorpiao:[238,184]},cavas:[['Tumba de Sahir',196,150,['esqueleto','escorpiao'],14],['Cisterna Seca',96,70,['escorpiao','morcego'],15]],
  ruinas:[[40,28],[268,30],[130,196]],saidas:{volta:'norte',ida:'leste'},
  bichos:[['deserto','escorpiao',110],['deserto','bandido',70],['deserto','esqueleto',30],['montanha','morcego',30],['montanha','bandido',20],['campos','slime',16]],
  coisas:[['campos','erva',12],['montanha','minerio',18],['deserto','tecido',16],['deserto','bau',28],['montanha','bau',10],['campos','bau',6]]},
 brasa:{capital:'Brasa, a forja do mundo',vilas:[['Vila das Cinzas',76,168],['Forte Obsidiana',212,54]],
  chefes:{dragao:[244,184]},cavas:[['Minas Ardentes',104,70,['diabrete','salamandra'],18],['Coração do Vulcão',200,150,['salamandra','esqueleto'],19]],
  ruinas:[[30,28],[262,26],[120,198]],saidas:{volta:'oeste',ida:'norte'},
  bichos:[['brasa','diabrete',100],['brasa','salamandra',90],['brasa','morcego',30],['montanha','esqueleto',34],['montanha','bandido',16],['castelo','esqueleto',30]],
  coisas:[['brasa','minerio',24],['brasa','obsidiana',16],['brasa','bau',26],['montanha','bau',10],['castelo','bau',8]]},
 luna:{capital:'Lunaris, o bosque encantado',vilas:[['Vilarejo das Luzes',70,66],['Clareira Antiga',230,152]],
  chefes:{cervo:[52,170]},cavas:[['Caverna Lunar',100,142,['espirito','cogumelo'],21],['Raízes do Mundo',214,70,['cogumelo','aranha'],22]],
  ruinas:[[30,28],[266,26],[260,196]],saidas:{volta:'sul'},
  bichos:[['luna','cogumelo',100],['luna','espirito',90],['luna','aranha',30],['pantano','aranha',26],['pantano','slime',20],['floresta','lobo',34]],
  coisas:[['luna','erva',20],['pantano','erva',8],['luna','bau',30],['pantano','bau',8],['floresta','bau',8]]}};

/* níveis por mapa */
const NIVEIS={campos:{campos:1,floresta:3,pantano:5,montanha:7,castelo:18},neve:{neve:10,montanha:11,floresta:9},deserto:{deserto:13,montanha:14,campos:12},brasa:{brasa:17,montanha:18,castelo:19},luna:{luna:20,pantano:21,floresta:19}};

/* ---------- viagem entre reinos ---------- */
const VIAGEM={
 campos:{tipo:'barco',quem:'Capitã Marta',boss:'lobo',item:'madeira',n:8,texto:'Meu barco está com o casco rachado, e Fenra ataca quem vai buscar madeira. Derrote a loba e traga 8 madeiras da Floresta Velha.'},
 neve:{tipo:'passagem',quem:'Guardião Torvald',boss:'yeti',mob:'alfa',n:12,texto:'O desfiladeiro ao sul está fechado. Derrube o yeti Urgan e 12 lobos brancos, e eu abro o portão para Sahir.'},
 deserto:{tipo:'barco',quem:'Mestre Farid',boss:'escorpiao',item:'tecido',n:8,texto:'Sem velas não há mar. Traga 8 tecidos espalhados pelas dunas e acabe com a rainha Skarra, que ronda o cais.'},
 brasa:{tipo:'passagem',quem:'Vigia Brenna',boss:'dragao',item:'obsidiana',n:8,texto:'A ponte antiga para Lunaris precisa de 8 obsidianas. E ninguém atravessa enquanto o dragão Ignar voar.'}};
const PONTOS={oeste:[16,115],leste:[283,115],norte:[150,10],sul:[150,208]};

/* ---------- moradores das vilas e suas missões ---------- */
const VILEIROS={campos:[['slime',12,'Moleiro Bento','Gosmas estragam a farinha.'],['aranha',10,'Pescadora Ilda','Aranhas rasgam minhas redes.']],
 neve:[['gelo',10,'Lenhadora Sigrid','Os elementais apagam nossas fogueiras.'],['alfa',12,'Rastreador Ulf','A alcateia branca cercou a vila.']],
 deserto:[['escorpiao',12,'Aguadeiro Samir','Escorpiões tomaram o poço.'],['bandido',10,'Escriba Leila','Os bandidos levaram os registros.']],
 brasa:[['salamandra',12,'Ferreiro Osk','Salamandras comem o carvão.'],['diabrete',12,'Sentinela Mira','Diabretes rondam o forte à noite.']],
 luna:[['cogumelo',12,'Herbalista Fern','Os cogumelos acordaram furiosos.'],['espirito',12,'Vigia Lume','Os espíritos apagam as lanternas.']]};
ORDEM.forEach((k,m)=>VILEIROS[k].forEach(([mob,n,nome,fala],i)=>{const id='v_'+k+i,xp=140+m*110+i*40,ouro=100+m*80;
 Q[id]={t:fala.replace(/\.$/,''),ask:fala+' Derrote '+n+' criaturas do tipo '+KIND[mob].n+'.',mob,prog:kills(id,mob,n),done:'A vila respira de novo. Obrigado.',rw:()=>{gain(xp,ouro);P.pots+=2;P.rep[k]=(P.rep[k]||0)+30},rt:'2 poções, '+xp+' XP, '+ouro+' ouro e fama'};
 PESSOAL[id]='Vivo aqui desde que nasci. Vila pequena, problema grande.'}));

/* ---------- geração ---------- */
function assentamento(v,k,grande){const {x,y}=v;
 if(grande){building(x-12,y-9,8,5,k,'Palácio',1);building(x+3,y-8,5,4,k,'Loja');building(x-8,y+4,5,4,k,'Ferreiro');building(x+3,y+4,5,4,k,'Estalagem');if(k==='campos')building(x+10,y+4,5,4,k,'Alquimia')}
 else{building(x-7,y-6,4,3,k,'Loja');building(x+3,y-6,4,3,k,'Estalagem');building(x-7,y+3,4,3,k,'Casa')}
 props.push({type:'stone',x:(x+(grande?8:6))*T,y:(y-2)*T,by:(y-2)*T+10,v},{type:'fountain',x:(x-4)*T,y:(y-2.4)*T,by:(y-2.4)*T+14,style:k});
 for(const [i,j] of [[-2,-4],[2.9,-3],[-2,3],[2.9,2.6]])props.push({type:'torch',x:(x+i)*T,y:(y+j)*T,by:(y+j)*T+6});
 if(grande)for(const [i,j] of [[-13,-2],[13,-2],[-13,8],[13,8]])props.push({type:'banner',x:(x+i)*T,y:(y+j)*T,by:(y+j)*T+10,style:k})}
let mapaPronto=null;
function carregar(k){const m=MAPAS[k];mapaPronto=k;seed=1000+ORDEM.indexOf(k)*977;
 /* povoados */
 VILAS.length=0;VILAS.push({n:m.capital,k,x:150,y:115,rx:16,ry:11});m.vilas.forEach(([n,x,y])=>VILAS.push({n,k,x,y,rx:9,ry:8}));VILAS.forEach((v,i)=>v.id=k+i);
 for(const id in ARENAS)delete ARENAS[id];Object.assign(ARENAS,m.chefes);
 CAVAS.length=0;CAVAS.push(...m.cavas);SEGREDOS.length=0;SEGREDOS.push(...m.ruinas);
 region=(x,y)=>y>=220?'caverna':ZONAS[k](x,y,Math.sin(x*.13)*5+Math.sin(y*.17)*5);
 /* estradas em L entre a capital e tudo que importa */
 const destinos=[...m.vilas.map(([,x,y])=>[x,y]),...Object.values(m.chefes),...m.cavas.map(c=>[c[1],c[2]]),...Object.values(m.saidas).map(l=>PONTOS[l])];
 ROADS.length=0;ROADS.push([118,115,182,115],[150,104,150,128]);
 for(const [x,y] of destinos){const reto=Math.abs(x-150)<=2;if(reto)ROADS.push([150,Math.min(y,115),150,Math.max(y,115)]);else ROADS.push([Math.min(x,150),115,Math.max(x,150),115],[x,Math.min(y,115),x,Math.max(y,115)])}
 const lados=Object.values(m.saidas),mar=VIAGEM[k]?.tipo==='barco'?m.saidas.ida:null,anterior=ORDEM[ORDEM.indexOf(k)-1],marVolta=anterior&&VIAGEM[anterior].tipo==='barco'?m.saidas.volta:null;
 const costas=[mar,marVolta].filter(Boolean),agua=(x,y)=>costas.some(l=>{const o=Math.sin(y*.21)*3+Math.sin(x*.19)*3;return l==='oeste'?x<15+o:l==='leste'?x>284+o:false});
 const serra=(x,y)=>lados.some(l=>!costas.includes(l)&&(l==='norte'?y<18&&Math.abs(x-150)<40:l==='sul'?y>200&&Math.abs(x-150)<40:l==='oeste'?x<18:x>281));
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const r=region(x,y),n=rnd(),q=noise(x,y);let t=0;
  if(y>=220)t=8;
  else if(road(x,y))t=vilaEm(x,y)?11:1;
  else if(agua(x,y))t=3;
  else if(serra(x,y))t=4;
  else if(!arena(x,y)&&!vilaEm(x,y)){
   if(r==='campos')t=q>1.65?3:n<.045?(n<.032?2:4):0;
   else if(r==='floresta')t=n<.17?2:0;
   else if(r==='neve')t=q>1.6?3:n<.09?(n<.065?2:n<.08?4:15):0;
   else if(r==='montanha')t=n<.12?4:n<.14?2:0;
   else if(r==='deserto')t=q>1.75?3:n<.055?(n<.025?12:n<.04?4:2):0;
   else if(r==='pantano')t=q>1.2?3:n<.1?2:0;
   else if(r==='brasa')t=q>1.25?13:n<.09?(n<.06?4:2):0;
   else if(r==='luna')t=q>1.65?3:n<.14?(n<.07?2:n<.11?14:15):0;
   else if(r==='castelo')t=n<.045?8:0}
  if(y<220&&(x<2||y<2||x>W-3||y>217)&&t!==3)t=4;
  if(k==='campos'){if(((y===44||y===45)&&x>=103&&x<=197)||((x===103||x===104||x===196||x===197)&&y<46))t=8;if((y===44||y===45)&&x>=149&&x<=151)t=10}
  map[y][x]=t}
 /* casas, portos, ruínas, cavernas */
 props.length=0;VILAS.forEach((v,i)=>assentamento(v,k,i===0));
 if(k==='campos'){props.push({type:'board',x:156.5*T,y:118.3*T,by:118.3*T+8});for(const [x,y] of [[147,46],[153,46],[143,25],[157,25]])props.push({type:'torch',x:x*T+16,y:y*T+16,by:y*T+22})}
 for(const [sent,lado] of Object.entries(m.saidas)){const [x,y]=PONTOS[lado],barco=costas.includes(lado);
  for(let dy=-3;dy<=3;dy++)for(let dx=-5;dx<=5;dx++){const tx=x+dx,ty=y+dy;if(tx<2||ty<2||tx>W-3||ty>217)continue;if(!barco)map[ty][tx]=Math.abs(dx)<=3?11:map[ty][tx]}
  if(barco){const s=lado==='oeste'?-1:1;for(let i=-3;i<=7;i++)for(let dy=-1;dy<=1;dy++){const tx=x+i*s;if(tx>1&&tx<W-2)map[y+dy][tx]=11}props.push({type:'barco',x:(x+9*s)*T,y:(y+2)*T,by:(y+2)*T,s})}
  else props.push({type:'arco',x:x*T+16,y:(y-1)*T,by:(y-1)*T})}
 for(const [x,y] of m.ruinas){for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++)if(map[y+dy][x+dx]!==1)map[y+dy][x+dx]=Math.abs(dx)===3&&dy<2?4:0;props.push({type:'ruina',x:x*T+16,y:(y-2)*T,by:(y-2)*T+8})}
 const sala=(x0,y0,w,h)=>{for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)map[y][x]=0};
 m.cavas.forEach(([,ex,ey],i)=>{const x=6+i*58;
  sala(x,246,14,11);sala(x+5,236,4,10);sala(x+12,249,14,4);sala(x+26,240,16,17);sala(x+32,230,4,10);sala(x+22,222,26,9);
  for(const [a,b] of [[x+29,243],[x+38,252],[x+26,224],[x+43,227]])map[b][a]=15;
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(map[ey+dy][ex+dx]!==1)map[ey+dy][ex+dx]=0;
  props.push({type:'cova',x:ex*T+16,y:ey*T+10,by:ey*T+4,i},{type:'saida',x:(x+3)*T,y:253*T,by:253*T,i});
  for(const [a,b] of [[x+2,247],[x+11,247],[x+28,241],[x+40,241],[x+24,224],[x+45,224]])props.push({type:'torch',x:a*T+16,y:b*T+16,by:b*T+22})});
 povoar(k);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){mg.fillStyle=MC[map[y][x]]||GROUND[region(x,y)];mg.fillRect(x*2,y*2,2,2)}
 Object.assign(NIVEL,NIVEIS[k])}

/* moradores do reino atual */
function povoar(k){NPCS.length=0;const add=(...a)=>NPCS.push(npc(...a));
 if(k==='campos'){
  add('anciao','Ancião Bertran',148,117.5,'#8a5fb0');add('aldric','Rei Aldric',142,111.6,'#a8322e','',{crown:1});add('mercador','Mercador Tobias',155.5,111.8,'#b5563f','loja');
  add('gorm','Ferreiro Gorm',144.5,123.8,'#8a5a36','forja');add('berta','Dona Berta',155.5,123.8,'#c28a3a','estalagem');add('lia','Alquimista Lia',162.5,123.8,'#3f9d74','alquimia');
  add('rui','Caçador Rui',146,118,'#6f7f36');add('nara','Guarda Nara',153,111.5,'#5878a8','',{helm:1});add('mural','Mural de caçadas',156.5,119,'','mural');add('bia','Menina Bia',153.5,117.5,'#e07fa0');
  add('tina','Cavalariça Tina',141,119.5,'#8a6a3a','estabulo')}
 else CORTE[k].forEach(([id,n,c],i)=>{const [x,y]=[[-8,-3.4],[5.5,-3.2],[-5.5,8.8],[5.5,8.8],[3,2.4]][i];add(id,n,150+x,115+y,c,['','loja','forja','estalagem',''][i],{crown:i===0})});
 VILAS.slice(1).forEach((v,i)=>{add('v_'+k+i,VILEIROS[k][i][2],v.x+2,v.y+2,['#5f8f5a','#8f6a9a'][i]);add('m_'+k+i,'Vendedor de '+v.n.split(' ').pop(),v.x-4,v.y-1.5,'#a8763a','loja');add('h_'+k+i,'Curandeira de '+v.n.split(' ').pop(),v.x+5,v.y-1.5,'#d8d0c0','estalagem')});
 for(const [sent,lado] of Object.entries(MAPAS[k].saidas)){const [x,y]=PONTOS[lado],de=sent==='ida'?k:ORDEM[ORDEM.indexOf(k)-1],v=VIAGEM[de],ida=sent==='ida';
  add('porto_'+sent,ida?v.quem:(v.tipo==='barco'?'Barqueiro':'Sentinela da passagem'),x+(lado==='oeste'?3:lado==='leste'?-3:2),y+(lado==='norte'?2:lado==='sul'?-2:0),v.tipo==='barco'?'#27457a':'#6b5a4a','viagem',{sent,helm:v.tipo!=='barco'})}
 for(const n of NPCS){n.x0=n.x;n.y0=n.y}}

populate=function(){preparar();const k=P.mapa;carregar(k);const m=MAPAS[k];foes=[];items=[];shots=[];aliados=[];armadilhas=[];fx=[];parts=[];pesca=null;montado=false;area='';pet.x=P.x;pet.y=P.y;
 naCava=P.y>=220*T?Math.max(0,Math.min(1,Math.floor((P.x/T-6)/58))):null;
 const nivelar=(f,nv,forte)=>{f.nv=nv;if(!f.boss){const q=1+(nv-1)*.09;f.hp=f.max=Math.round(f.max*q*(forte||1));f.d=Math.round(f.d*(1+(nv-1)*.045));f.xp=Math.round(f.xp*q)}return f};
 seed=99+ORDEM.indexOf(k);
 const lugar=reg=>{for(let i=0;i<9000;i++){const x=3+(rnd()*(W-6)|0),y=3+(rnd()*214|0);if(region(x,y)===reg&&free(x,y)&&!vilaEm(x,y)&&!arena(x,y)&&dist(x,y,150,115)>22)return[x*T+16,y*T+16]}return null};
 for(const [reg,kind,q] of m.bichos)for(let i=0;i<q;i++){const p=lugar(reg);if(p)foes.push(nivelar(mk(kind,...p),NIVEIS[k][reg]))}
 for(const id in ARENAS)if(!P.f[id]){const [x,y]=ARENAS[id],d=BOSS[id];foes.push({...d,boss:id,x:x*T+16,y:y*T+16,hx:x*T+16,hy:y*T+16,max:d.hp,cd:1.5,dead:0,flash:0,st:'idle',i:0,t:0,nv:NIVEIS[k][region(x,y)]})}
 let n=0;for(const [reg,tipo,q] of m.coisas)for(let i=0;i<q;i++){const p=lugar(reg),id=tipo+'_'+k+(n++);if(p&&(!P.got[id]||tipo==='bau'))items.push({x:p[0],y:p[1],type:tipo,id,open:!!P.got[id]})}
 m.cavas.forEach(([nome,,,tipos,nv],i)=>{const x=6+i*58;for(let j=0;j<18;j++){const f=nivelar(mk(tipos[j%2],(x+27+(j*5)%13)*T,(242+(j*3)%13)*T),nv);f.xp*=2;foes.push(f)}
  const g=nivelar(mk(tipos[1],(x+35)*T,226*T),nv+3,9);Object.assign(g,{elite:'Guardião: '+nome,r:24});g.xp*=12;g.g*=12;foes.push(g);
  if(!P.got['tesouro_'+k+i])items.push({x:(x+35)*T,y:223*T,type:'tesouro',id:'tesouro_'+k+i})})};

/* ---------- conversa de viagem ---------- */
const liberado=de=>!!P.passe[de];
function viajar(destino,chegada){const k0=P.mapa,tela=$('viagem'),barco=VIAGEM[chegada==='volta'?k0:destino]?.tipo==='barco';
 paused=true;$('pad').hidden=true;tela.hidden=false;tela.textContent=(VIAGEM[chegada==='volta'?k0:destino].tipo==='barco'?'Navegando':'Atravessando a passagem')+' para '+nomeReino(destino)+'…';
 setTimeout(()=>{P.mapa=destino;const [x,y]=PONTOS[MAPAS[destino].saidas[chegada]],lado=MAPAS[destino].saidas[chegada];
  P.x=(x+(lado==='oeste'?5:lado==='leste'?-5:0))*T+16;P.y=(y+(lado==='norte'?4:lado==='sul'?-4:0))*T+16;populate();tela.hidden=true;$('pad').hidden=false;paused=false;hist('Chegou ao reino de '+nomeReino(destino));save()},1400)}
function porto(n){const k=P.mapa,i=ORDEM.indexOf(k);
 if(n.sent==='volta')return dialog(n.n,'Quer voltar para '+nomeReino(ORDEM[i-1])+'?',[['Voltar',()=>viajar(ORDEM[i-1],'ida')]]);
 const v=VIAGEM[k],destino=ORDEM[i+1];
 if(liberado(k))return dialog(n.n,(v.tipo==='barco'?'O barco está pronto.':'O caminho está aberto.')+' Partimos para '+nomeReino(destino)+'?',[['Partir',()=>viajar(destino,'volta')]]);
 if(!P.tv[k])return dialog(n.n,v.texto,[['Aceitar missão',()=>{P.tv[k]=1;if(v.mob)P.f['b_t'+k]=P.k[v.mob]||0;toast('Missão de viagem aceita')}]]);
 const tem=v.item?P[v.item]:(P.k[v.mob]||0)-P.f['b_t'+k],chefe=!!P.f[v.boss];
 dialog(n.n,'Chefe: '+(chefe?'derrotado':'ainda vivo')+'\n'+(v.item?v.item[0].toUpperCase()+v.item.slice(1):KIND[v.mob].n)+': '+Math.min(tem,v.n)+' de '+v.n,chefe&&tem>=v.n?[['Entregar',()=>{if(v.item)P[v.item]-=v.n;P.passe[k]=1;hist('Abriu o caminho para '+nomeReino(destino));gain(400+i*200,200+i*100);porto(n)}]]:[])}
const talkAntes=talk;
talk=function(n){if(n.role==='viagem')return porto(n);talkAntes(n)};
const chatAntes=chat;
chat=function(n){if(n.role==='viagem')return porto(n);chatAntes(n)};

/* ---------- desenho do barco e do arco da passagem ---------- */
const propAntes=prop;
prop=function(p){const {x,y}=p;
 if(p.type==='barco'){const b=Math.sin(time*1.6)*2.5,s=p.s;E(x,y+14,62,12,'#0b1c2a55');Pg([[x-58,y-6+b],[x+58,y-6+b],[x+42,y+16+b],[x-42,y+16+b]],'#6b4424');R(x-56,y-9+b,112,6,'#8f5c30');for(let i=-36;i<=36;i+=18)O(x+i,y+4+b,3,'#2a180c');R(x-2,y-92+b,5,84,'#4a2f1b');Pg([[x+3,y-88+b],[x+3+s*46,y-52+b+Math.sin(time*2)*3],[x+3,y-22+b]],'#e8dfc8');Pg([[x+2,y-92+b],[x-s*20,y-86+b],[x+2,y-80+b]],'#c8453d');return}
 if(p.type==='arco'){const aberto=P.passe[P.mapa];for(const q of [-1,1]){R(x+q*52-12,y-58,24,72,'#6d665e');R(x+q*52-12,y-58,7,72,'#8d857a');R(x+q*52-15,y-66,30,10,'#8d857a')}R(x-52,y-66,104,14,'#5d564e');O(x,y-59,6,aberto?'#7fe6ff':'#c8453d');label('Passagem',x,y-74,'#ffd9a0',12);return}
 propAntes(p)};

/* ---------- menu: mapa e missões ---------- */
PAGINAS.mapa=c=>{c.append(el('h2',nomeReino(P.mapa)),el('p','Amarelo: você · Vermelho: chefes · Branco: povoados. A faixa de baixo são as cavernas.'));
 const [m,x]=mkc(W*2,H*2);x.drawImage(mapa,0,0);dots(x,2,0,0);x.font='bold 13px sans-serif';x.textAlign='center';x.fillStyle='#fff';x.strokeStyle='#000';x.lineWidth=3;
 const marca=(t,a,b)=>{x.strokeText(t,a*2,b*2-8);x.fillText(t,a*2,b*2-8)};for(const v of VILAS)marca(v.n.split(',')[0],v.x,v.y);for(const l of Object.values(MAPAS[P.mapa].saidas)){const [a,b]=PONTOS[l];marca('⚓',Math.max(8,Math.min(292,a)),Math.max(10,b))}m.className='mapa';c.append(m);
 VILAS.forEach(v=>{if(P.wp[v.id])c.append(bt('Viajar: '+v.n,()=>{naCava=null;montado=false;P.x=(v.x+2)*T;P.y=(v.y-1)*T;pet.x=P.x;pet.y=P.y;shots=[];aliados=[];for(const f of foes)if(f.boss){f.st='idle';f.hp=f.max;f.x=f.hx;f.y=f.hy}fecharMenu();toast(v.n)}))});
 c.append(el('h3','Os cinco reinos'));ORDEM.forEach((k,i)=>c.append(linha(nomeReino(k)+(k===P.mapa?' (você está aqui)':''),i===0?'Ponto de partida':liberado(ORDEM[i-1])?'Caminho aberto':(VIAGEM[ORDEM[i-1]].tipo==='barco'?'Precisa do barco: ':'Precisa da passagem: ')+VIAGEM[ORDEM[i-1]].quem+', em '+nomeReino(ORDEM[i-1]))))};
const misAntes=PAGINAS.mis;
PAGINAS.mis=c=>{const v=VIAGEM[P.mapa];if(v&&!liberado(P.mapa))c.append(el('h2','Próximo reino'),el('p',P.tv[P.mapa]?v.texto:'Procure '+v.quem+' no '+(v.tipo==='barco'?'porto':'fim da estrada da passagem')+' (marcado com ⚓ no mapa).'));misAntes(c)};

/* ---------- save ---------- */
const prepararAntes=preparar;
preparar=function(){const novoMundo=P.mundo===undefined;const d={mapa:'campos',passe:{},tv:{},madeira:0,tecido:0,obsidiana:0,mundo:2};for(const k in d)if(P[k]===undefined)P[k]=d[k];
 if(novoMundo){P.mapa='campos';P.x=150*T;P.y=117*T;P.wp={campos0:1};for(const id in P.got)if(!id.startsWith('bau'))delete P.got[id];
  /* quem já tinha vencido chefes distantes mantém o caminho aberto */
  const ja=[P.f.yeti,P.f.escorpiao,P.f.dragao,P.f.cervo];ja.forEach((venceu,i)=>{if(venceu)for(let j=0;j<=i;j++)P.passe[ORDEM[j]]=1})}
 prepararAntes()};
preparar();
