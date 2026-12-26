/* ===== Conta, etiquetas, tela inicial e painel de desenvolvedor ===== */

/* OG só é concedida enquanto isto for true. Na próxima atualização, mudar para false:
   quem já ganhou continua com a etiqueta, pois ela fica guardada no aparelho. */
const OG_ATIVO=true;
/* etiquetas por e-mail; guardamos só o resumo para o endereço não ficar no código público */
const DEVS=['jrnjvnxs7'];
const TESTERS=['1u2x6wruxtd','1q9e0timxb9'];
const resumo=s=>{let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^(a>>>16),2246822507)^Math.imul(b^(b>>>13),3266489909);b=Math.imul(b^(b>>>16),2246822507)^Math.imul(a^(a>>>13),3266489909);return(4294967296*(2097151&b)+(a>>>0)).toString(36)};
const CONTA='eclipse-conta';
let conta={email:'',nome:'',google:0,og:0};try{conta={...conta,...JSON.parse(localStorage.getItem(CONTA))}}catch(e){}
const salvarConta=()=>{try{localStorage.setItem(CONTA,JSON.stringify(conta))}catch(e){}};
/* DEV e TESTER exigem a conta escolhida no seletor do Android (no navegador o e-mail é apenas digitado) */
const ehDev=()=>!!conta.google&&DEVS.includes(resumo(conta.email));
const etiquetas=()=>[ehDev()&&['DEV','#ff5a4a'],conta.google&&TESTERS.includes(resumo(conta.email))&&['TESTER','#4ad8ff'],conta.og&&['OG','#d28aff']].filter(Boolean);

function pedirNome(){paused=true;const d=$('dlg');d.hidden=false;d.innerHTML='';const n=el('input');n.maxLength=16;n.value=conta.nome||(P.criado?P.nome:'');n.placeholder='Seu nome no jogo';
 d.append(el('h2','Escolha seu nome'),el('p',conta.email),n,el('p',''),bt('Confirmar',()=>{const v=n.value.trim();if(!v)return toast('Digite um nome');conta.nome=v;salvarConta();if(P.criado){P.nome=v;save()}d.hidden=true;pintarMenu()}))}
/* chamada pelo aplicativo Android depois do seletor de contas */
window.contaGoogle=(email,google)=>{email=String(email||'').trim().toLowerCase();if(!email)return;if(conta.email!==email)conta.nome='';conta.email=email;conta.google=google===false?0:1;salvarConta();pintarMenu();if(!conta.nome)pedirNome()};
function entrarConta(){if(window.Conta)return window.Conta.entrar();
 const d=$('dlg');d.hidden=false;d.innerHTML='';const i=el('input');i.type='email';i.placeholder='seu@email.com';
 d.append(el('h2','Entrar'),el('p','No navegador não há login do Google: digite o e-mail. No aplicativo, você escolhe a conta do celular.'),i,el('p',''),bt('Continuar',()=>{if(!/^\S+@\S+\.\S+$/.test(i.value))return toast('E-mail inválido');d.hidden=true;window.contaGoogle(i.value,false)}),bt('Cancelar',()=>d.hidden=true))}
function sairConta(){conta.email='';conta.nome='';conta.google=0;salvarConta();pintarMenu()}

/* etiquetas acima do herói e na ficha */
const heroiC=pintarHeroi;
pintarHeroi=function(cx,x,y){heroiC(cx,x,y);if(cx!==g)return;const l=etiquetas();if(!l.length)return;const ant=c;c=cx;const larg=l.map(([t])=>t.length*7+8),total=larg.reduce((a,b)=>a+b,0);let px=x-total/2;
 l.forEach(([t,cor],i)=>{label('['+t+']',px+larg[i]/2,y-(montado?60:P.titulo?46:34),cor,10);px+=larg[i]});c=ant};
const fichaC=PAGINAS.heroi;
PAGINAS.heroi=c=>{if(etiquetas().length)c.append(el('p','Etiquetas: '+etiquetas().map(e=>'['+e[0]+']').join(' ')));fichaC(c)};

/* ---------- painel DEV (OP) ---------- */
PAGINAS.dev=c=>{c.append(el('h2','Painel DEV'),el('p','Poderes de operador, para testar o jogo.'));const acao=(n,d,fn)=>c.append(linha(n,d,bt('Usar',()=>{fn();save();toast(n);if(!$('tela').hidden)abrirMenu()})));
 acao('Modo deus: '+(P.modoDeus?'ligado':'desligado'),'Sem perder vida',()=>P.modoDeus=P.modoDeus?0:1);
 acao('+10.000 ouro','e 1.000 moedas de guilda',()=>{P.gold+=10000;P.moedasG+=1000});
 acao('+5 níveis','Sobe o personagem',()=>{for(let i=0;i<5;i++)gain(need()-P.xp,0)});
 acao('Liberar reinos','Abre barcos e passagens',()=>ORDEM.forEach(k=>P.passe[k]=1));
 acao('Liberar andares','Masmorras deste reino até o 91',()=>CAVAS.forEach((_,i)=>P.abismo[chaveM(i)]=91));
 acao('5 Selos de Invocação','Para chamar chefes mundiais',()=>P.selos+=5);
 acao('Anoitecer','Para testar as estátuas',()=>clock=DAY*.7);
 acao('+500 XP de guilda','Para a(s) guilda(s) que você participa',()=>{let n=0;for(const k in GUILDAS)if(P.guildas[k]!==undefined){xpGuilda(k,500);n++}if(!n)toast('Você não está em nenhuma guilda')})};
const menuC=abrirMenu;abrirMenu=function(a){if(ehDev()&&!noTitulo)ABAS.dev='DEV';else delete ABAS.dev;if(aba==='dev'&&!ABAS.dev)aba='heroi';menuC(a)};

/* ---------- tela inicial ---------- */
let noTitulo=true;
const fecharC=fecharMenu;fecharMenu=function(){fecharC();if(noTitulo){paused=true;$('pad').hidden=true;$('tela').style.zIndex=''}};
function pintarMenu(){$('entrar').textContent=conta.email?(conta.nome||conta.email)+' '+etiquetas().map(e=>'['+e[0]+']').join(''):'Entrar com Google';$('jogar').textContent=P.criado?'Jogar (continuar)':'Jogar'}
function jogar(){noTitulo=false;if(OG_ATIVO&&!conta.og){conta.og=1;salvarConta();setTimeout(()=>toast('Você ganhou a etiqueta OG!'),900)}
 $('menu').hidden=true;if(!P.criado){if(conta.nome)P.nome=conta.nome;return criar()}paused=false;$('pad').hidden=false}
function opcoesTitulo(){$('tela').style.zIndex=7;const antes=ABAS.dev;delete ABAS.dev;abrirMenu('opt');const s=$('tela').querySelector('section'),nav=$('tela').querySelector('nav');
 nav.querySelectorAll('button').forEach(b=>{if(b.textContent!=='✕')b.hidden=true});
 s.append(el('h3','Conta'),linha(conta.email||'Não conectada',conta.email?'Nome: '+(conta.nome||'—'):'Use o botão Entrar com Google',...(conta.email?[bt('Trocar nome',()=>{fecharMenu();pedirNome()}),bt('Sair',()=>{sairConta();fecharMenu()})]:[])),
  linha('Novo jogo','Apaga o progresso deste aparelho (as etiquetas ficam)',bt('Apagar e começar',e=>{},false)));
 const b=s.lastChild.querySelector('button');b.onclick=()=>{if(!b.dataset.ok){b.dataset.ok=1;b.textContent='Tocar de novo confirma';return}P=novo();populate();save();fecharMenu();pintarMenu()}}
$('entrar').onclick=entrarConta;$('opcoes').onclick=opcoesTitulo;$('jogar').onclick=jogar;
const voltarC=window.voltar;window.voltar=()=>{if(noTitulo){if(!$('tela').hidden){fecharMenu();return true}if(!$('dlg').hidden){$('dlg').hidden=true;return true}return false}return voltarC()};
