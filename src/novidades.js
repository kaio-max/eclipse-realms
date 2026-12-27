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
