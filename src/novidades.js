/* ===== Novidades: música de piano, lembranças (flashbacks), ranking de guildas ===== */

/* ---------- música de piano (original, gerada no projeto) ---------- */
var PIANO=new Audio('@@MUSICA@@');PIANO.loop=true;PIANO.volume=.4;
let pianoT=0;
function pianoSync(dt){
 const quer=!!P.opt&&!!P.opt.musica&&!paused&&!noTitulo&&!document.hidden;
 const chefe=foes.some(f=>f.boss&&!f.dead&&f.st!=='idle');
 PIANO.volume=chefe?.12:.4;
 if(quer){if(PIANO.paused){pianoT-=dt;if(pianoT<=0){pianoT=1;PIANO.play().catch(()=>{})}}}
 else if(!PIANO.paused)PIANO.pause();
}
addEventListener('pointerdown',()=>{if(P.opt&&P.opt.musica&&!paused&&!noTitulo)PIANO.play().catch(()=>{})});

/* ---------- lembranças: cenas do passado, uma vez por reino ---------- */
const LEMB={
 campos:['Lembrança de Alvora',[
  'Antes do eclipse, o Rei Vaelor ria nas varandas do castelo. Ilse corria entre as árvores, com a capa vermelha que a mãe costurou para ela.',
  'Um dia o céu escureceu no meio da tarde. Os sinos não tocaram. Ninguém da vila soube dizer por quê.',
  'Vaelor entregou a primeira relíquia ao ferreiro real. Desde então, ele não olhou mais para a filha do mesmo jeito.']],
 neve:['Lembrança de Geada',[
  'No alto da montanha, o mestre Anzo cuidava do santuário. Ele dizia que o frio não era inimigo, era memória.',
  'Ilse adoeceu no inverno. A febre não cedia, e ela falava com alguém que ninguém via.',
  'Quando o rei pediu ajuda, Anzo recusou. Disse que quem volta do outro lado não volta igual.']],
 deserto:['Lembrança de Sahir',[
  'Sahir não tinha reis, tinha caravanas. E a areia contava histórias para quem sabia escutar.',
  'Num dia, a terra secou de uma vez. A rainha escreveu ao marido: "Você está tirando tudo de todos."',
  'A carta nunca foi respondida. Em vez disso, a coroa começou a ser forjada.']],
 brasa:['Lembrança de Brasa',[
  'Em Brasa, o fogo nunca apagava. Os forjadores diziam que ele ensinava paciência.',
  'No ferreiro real, cinco relíquias foram fundidas numa coroa. O metal chorou no calor, e dizem que ainda chora.',
  'Um forjador escreveu no fim da vida: "Ouvi o rei rindo, rindo, rindo, enquanto eu batia o martelo."']],
 luna:['Lembrança de Lunaris',[
  'Lunaris só acordava à noite. As pessoas falavam baixo, como quem não quer acordar alguma coisa.',
  'A princesa Ilse, já doente, subia na torre para ver a lua. Dizia que a lua a chamava pelo nome.',
  'No segundo eclipse, a lua ficou vermelha. Vaelor subiu ao trono sozinho e pôs a coroa. O céu nunca mais voltou ao normal.']]
};

function lembranca(k){
 const cena=LEMB[k];if(!cena||P.segr['lemb:'+k])return;
 P.segr['lemb:'+k]=1;save();paused=true;joy=null;
 const d=document.createElement('div');
 d.style.cssText='position:fixed;inset:0;z-index:60;background:#05040a;color:#e8dcc0;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:24px;box-sizing:border-box;text-align:center;font-family:Georgia,serif';
 const h=document.createElement('h3');h.textContent=cena[0];h.style.cssText='margin:0 0 18px;color:#c8a24a;font-weight:normal;letter-spacing:.08em';
 const t=document.createElement('p');t.style.cssText='max-width:540px;min-height:6em;margin:0;font-size:18px;line-height:1.55';
 const dica=document.createElement('small');dica.textContent='toque para continuar';dica.style.cssText='position:absolute;bottom:22px;opacity:.55';
 d.append(h,t,dica);document.body.append(d);
 const pgs=cena[1];let i=0,pos=0,txt='',rel=null;
 const fim=()=>{clearInterval(rel);d.remove();paused=false};
 const mostra=()=>{txt=pgs[i];pos=0;t.textContent='';clearInterval(rel);rel=setInterval(()=>{pos++;t.textContent=txt.slice(0,pos);if(pos>=txt.length)clearInterval(rel)},35)};
 d.addEventListener('pointerdown',e=>{e.preventDefault();if(pos<txt.length){pos=txt.length;t.textContent=txt;clearInterval(rel);return}i++;if(i>=pgs.length)return fim();mostra()});
 mostra();
}
let ultimoReino=null;
const updAnterior=update;
update=function(dt){
 updAnterior(dt);
 pianoSync(dt);
 if(!paused&&!noTitulo&&P.mapa!==ultimoReino){ultimoReino=P.mapa;lembranca(P.mapa)}
};

/* ---------- ranking das maiores guildas (só com dados do aparelho) ---------- */
function rankingGuildas(){
 const s=Math.max(0,Math.floor((Date.now()-P.inicioG)/6048e5));
 const lista=[['Punho de Ferro',212,6],['Corvos de Geada',168,4],['Filhos da Areia',131,3],['Lanterneiros',97,2],['Ordem da Lâmina',64,3],['Círculo do Olho',58,2],['Companhia da Balança',49,2]]
  .map(([n,b,c])=>[n,b+c*s]);
 if(P.minhaG)lista.push([P.minhaG.n||'Sua guilda',P.minhaG.membros||1]);
 return lista.sort((a,b)=>b[1]-a[1]).slice(0,5);
}
const guilC=PAGINAS.guil;
PAGINAS.guil=c=>{guilC(c);c.append(el('h3','Top 5 guildas'),el('p','Números do seu aparelho. Crescem com o tempo de jogo.'));
 rankingGuildas().forEach(([n,v],i)=>c.append(linha((i+1)+'º '+n,Math.round(v)+' membros')))};

/* ---------- arquivo de documentos: 10 por reino, versões contraditórias ---------- */
const ARQ_TEMAS=['O que causou o eclipse','Onde está a coroa','Quem era Anzo','O que aconteceu com Ilse','Quem era Vaelor'];
/* ordem dos 10 documentos de cada reino: tema 0 (A,B), tema 1 (A,B)... */
const ARQ={
 campos:['Em Alvora dizem que o eclipse veio depois que o rei mandou cortar o carvalho do bosque sagrado. A árvore caiu e o céu escureceu no mesmo dia.',
  'Um velho pastor disse que os sinos das muralhas tocaram ao contrário na véspera do eclipse. Ninguém quis ouvir o aviso.',
  'A coroa passou pelas mãos do ferreiro real de Alvora e foi trancada no cofre do castelo. A chave sumiu com o último conselheiro.',
  'Há quem diga que a coroa está escondida sob a fonte da praça. Ela não é vista desde que a água parou de correr.',
  'Anzo visitou Alvora uma única vez. Trouxe um saco de sementes e disse que o campo precisava esquecer o rei.',
  'Anzo é lembrado aqui como traidor. Recusou ajudar o rei, e por isso o rei mandou queimar o santuário dele nas colinas.',
  'A princesa Ilse brincava nos campos. Quando adoeceu, o campo murchou junto com ela, e as flores só voltaram depois do funeral.',
  'Ilse não morreu. Dizem que fugiu pela floresta com a capa vermelha e ainda aparece nas noites de lua cheia.',
  'O Rei Vaelor era justo antes do primeiro eclipse. O retrato dele no salão do castelo ainda olha para o sul.',
  'Vaelor sempre foi um tirano disfarçado de pai. Alvora só se calou porque tinha medo do que ele faria com as colheitas.'],
 neve:['Geada diz que o eclipse nasceu quando um rio congelado guardou algo que nunca deveria ter sido tirado da terra.',
  'Os mineiros de Geada ouviram um barulho embaixo da montanha dias antes do céu escurecer. Fugiram antes que o céu caísse.',
  'Os ferreiros de Geada forjaram a coroa com gelo de uma geleira. A peça era leve como vento e fria como ferro.',
  'A coroa não foi forjada em Geada. Foi levada para o norte por alguém que atravessou o lago congelado e nunca voltou.',
  'Anzo morava no santuário de luz, no alto da montanha. Dizem que caminhava sobre a neve sem deixar pegadas.',
  'Anzo era um charlatão. Vendia água benta a viajantes e fugiu com as moedas quando o eclipse começou.',
  'Ilse esteve em Geada no inverno. A febre cedeu quando ela pôs as mãos na neve, como se a neve a aceitasse.',
  'Ilse adoeceu aqui e morreu no santuário. Os geadenses enterraram o corpo sob o gelo para que o frio a guardasse.',
  'Vaelor visitou Geada para pedir ajuda ao mestre Anzo. Saiu sem respostas e com o rosto mais duro do que quando chegou.',
  'Em Geada, Vaelor é chamado de rei de gelo. Não pelo frio, mas porque nada que ele tocava conseguia derreter.'],
 deserto:['Em Sahir contam que o eclipse foi o ouro dos reis sendo cobrado. A areia escureceu como se o sol tivesse virado cinza.',
  'Os caravaneiros dizem que o eclipse não tem causa. Ele chegou no dia em que o último poço da rota secou.',
  'A coroa foi enterrada no deserto para que ninguém a encontrasse. Dizem que a areia a engole nas noites de vento.',
  'A coroa foi comprada por um mercador de Sahir, que a vendeu a um rei estrangeiro. O dinheiro sumiu com a caravana.',
  'Anzo passou pelas dunas como um peregrino. Deixou com a rainha um mapa de um oásis que só aparece uma vez por século.',
  'Anzo era visto como profeta em Sahir, mas os sacerdotes diziam que ele mentia. Quando o rei o chamou, ele sumiu na tempestade.',
  'Ilse nunca esteve em Sahir. A história dela foi inventada pelos caravaneiros para explicar a sombra que cobria o horizonte.',
  'Ilse atravessou o deserto a pé, sozinha, com um cântaro vazio. Dizem que chegou a uma cidade enterrada e não quis mais falar.',
  'Vaelor mandou abrir cem poços em Sahir antes do eclipse. Muitos secaram antes de dar água, e o rei nunca explicou por quê.',
  'A rainha de Sahir escreveu que Vaelor era um pai amoroso que se perdeu. Ele amava a filha; o problema era o resto.'],
 brasa:['Em Brasa, o eclipse foi causado pela fornalha que nunca apagou. O fogo subiu tanto que cobriu o sol de fumaça.',
  'Os forjadores dizem que o eclipse veio quando o último martelo bateu na coroa. O som cruzou o vulcão e acordou algo embaixo.',
  'A coroa foi fundida no coração da forja de Brasa. As cinco relíquias derreteram juntas, e o metal ainda estala quando esquenta.',
  'A coroa nunca tocou o fogo. Foi moldada com cera e areia, e o ouro foi trocado por ferro antes do fim.',
  'Anzo esteve em Brasa uma noite. Disse aos forjadores que o fogo era só um pedaço do que existe do outro lado do eclipse.',
  'Anzo nunca pisou em Brasa. A história veio de um guarda que mentiu para ganhar moedas.',
  'Ilse adoeceu depois de visitar a forja. O calor a deixou pálida, e ela pediu para ser levada à torre mais alta.',
  'Não há registro de Ilse em Brasa. A história veio de Alvora, e os forjadores nem sabem quem era a menina.',
  'Vaelor deu a ordem para fundir a coroa em Brasa. Dizem que ele sorria, pela primeira vez em muitos meses.',
  'Vaelor chorou quando viu a coroa pronta. Foi o que disse o ferreiro, que jurou nunca mais forjar nada para reis.'],
 luna:['Em Lunaris, o eclipse é explicado pela própria lua, que decidiu olhar para baixo e não suportou o que viu.',
  'Os astrônomos de Lunaris sabem que o eclipse foi previsto há séculos. Só ninguém acreditou nas tábuas de pedra.',
  'A coroa foi colocada no alto da torre de Lunaris, onde a lua pode vê-la. Ninguém ousa subir até lá depois do anoitecer.',
  'Dizem que a coroa está enterrada nas ruínas de Lunaris. Quem a procurou voltou sem lembrar do próprio nome.',
  'Anzo viveu entre os astrônomos de Lunaris e ensinou os nomes de estrelas que não existem no céu comum.',
  'Os astrônomos acusaram Anzo de roubar as tábuas. Ele fugiu levando consigo a metade que faltava.',
  'Ilse nasceu na noite do eclipse em Lunaris. As velhas disseram que ela tinha dois reflexos nos olhos.',
  'Ilse nunca esteve em Lunaris. Confundem com outra criança, a filha de um mercador que morreu no mesmo ano.',
  'Vaelor subiu sozinho até a torre na noite do segundo eclipse. Ninguém viu o que aconteceu lá em cima.',
  'Em Lunaris, Vaelor é lembrado como o homem que pediu perdão à lua. Ninguém sabe se ela respondeu.']
};
const arqTitulo=(k,i)=>'Documento de '+REINOS[k]+' · '+ARQ_TEMAS[i>>1]+' ('+(i&1?'versão B':'versão A')+')';

/* posições fixas e determinísticas dos 10 documentos em cada reino */
function docsNoMapa(){
 const k=P.mapa;if(!ARQ[k]||typeof map==='undefined')return;
 let s=9001+ORDEM.indexOf(k)*5003;const rd=(a,b)=>(s=(s*16807)%2147483647,a+s%(b-a+1));
 const pos=[];let t=0;
 while(pos.length<10&&t<20000){t++;const x=rd(6,W-7),y=rd(6,206);if(map[y][x]!==0)continue;if(pos.some(([a,b])=>Math.abs(a-x)+Math.abs(b-y)<26))continue;pos.push([x,y])}
 pos.forEach(([x,y],i)=>props.push({type:'doc',i,x:x*T+16,y:y*T+16,by:y*T+16}));
}
const popAnterior=populate;
populate=function(){popAnterior();docsNoMapa()};

/* desenho do pergaminho e leitura ao chegar perto */
const propAnterior=prop;
prop=function(p){
 if(p.type==='doc'){if(temS('doc'+p.i))return;E(p.x,p.y+5,7,3,'#0000004a');R(p.x-6,p.y-4,12,9,'#e8d7a8');R(p.x-6,p.y-4,12,2,'#b89a5a');R(p.x-4,p.y,8,1,'#8a6f40');R(p.x-4,p.y+3,6,1,'#8a6f40');return}
 return propAnterior(p);
};
const updDocs=update;
update=function(dt){
 updDocs(dt);
 if(paused||noTitulo)return;
 for(const p of props){
  if(p.type!=='doc'||temS('doc'+p.i)||dist(P.x,P.y,p.x,p.y)>26)continue;
  const k=P.mapa;achar('doc'+p.i,'Documento encontrado: '+ARQ_TEMAS[p.i>>1]);
  lerCarta(arqTitulo(k,p.i),ARQ[k][p.i]);
  if(arqTotal()===50&&!P.segr['arquivo:ok']){P.segr['arquivo:ok']=1;hist('Arquivo completo: a Quest Divina foi liberada');toast('Arquivo completo! Quest Divina liberada')}
  break;
 }
};
function arqTotal(){let n=0;for(const k in ARQ)for(let i=0;i<10;i++)if(P.segr[k+':doc'+i])n++;return n}

/* aba do arquivo */
ABAS.arq='Arquivo';
PAGINAS.arq=c=>{
 c.append(el('h2','Arquivo dos cinco reinos'),el('p','Documentos encontrados em ruínas, acampamentos e cavernas. Versões diferentes contam a mesma história de maneiras contraditórias: decida em qual acreditar.'));
 c.append(el('p','Encontrados: '+arqTotal()+' de 50'+(P.segr['arquivo:ok']?' · Quest Divina liberada':'')));
 for(let t=0;t<5;t++){
  c.append(el('h3',ARQ_TEMAS[t]));
  for(const k of Object.keys(ARQ)){
   for(const v of [0,1]){
    const i=t*2+v;if(!P.segr[k+':doc'+i])continue;
    c.append(linha(REINOS[k]+' · '+(v?'versão B':'versão A'),'',bt('Ler',()=>lerCarta(arqTitulo(k,i),ARQ[k][i]))));
   }
  }
 }
};
