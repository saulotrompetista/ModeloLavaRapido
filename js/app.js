const NOME='Saulo';
const WHATS_LOJA='';              // número real da loja, ex.: 5511912345678
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const ir=id=>document.getElementById(id).scrollIntoView();
document.title='Lava Rápido '+NOME;
$('.nome').textContent='Lava Rápido '+NOME;
const nav=$('nav');
[['inicio','Início'],['agendamento','Agendamento'],['orcamento','Faça seu orçamento'],['quem','Quem somos'],['fotos','Fotos'],['avaliacoes','Avaliações'],['contato','Contato']].forEach(([id,txt])=>{
 const b=document.createElement('button');b.textContent=txt;b.dataset.ir=id;nav.append(b)});
$('#burger').onclick=()=>nav.classList.toggle('open');
$$('[data-ir]').forEach(b=>b.onclick=()=>{nav.classList.remove('open');ir(b.dataset.ir)});
const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('nav button').forEach(b=>b.classList.toggle('on',b.dataset.ir===e.target.id))}),{rootMargin:'-40% 0px -55%'});
$$('section').forEach(s=>obs.observe(s));
$('#f').onsubmit=e=>{e.preventDefault();if(!e.target.d.value){abrirData();return}if(!e.target.h.value){abrirHora();return}const d=Object.fromEntries(new FormData(e.target));
 const msg=`Agendamento: ${d.n} (${d.t}), ${d.s}, ${d.v}, ${d.d.split('-').reverse().join('/')} às ${d.h}`;
 if(WHATS_LOJA){window.open(`https://wa.me/${WHATS_LOJA}?text=${encodeURIComponent(msg)}`,'_blank');$('#ok').textContent='Envie a mensagem no WhatsApp para confirmar.'}
 else $('#ok').textContent='Demonstração, nada foi enviado. '+msg};
$('#o').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target),s=d.getAll('s');
 if(!s.length){$('#oko').textContent='Escolha pelo menos um serviço.';return}
 const msg=`Orçamento: ${d.get('n')} (${d.get('t')}), ${d.get('v')} ${d.get('m')}. Serviços: ${s.join(', ')}. ${d.get('obs')}`;
 if(WHATS_LOJA){window.open(`https://wa.me/${WHATS_LOJA}?text=${encodeURIComponent(msg)}`,'_blank');$('#oko').textContent='Envie a mensagem no WhatsApp para receber o valor.'}
 else $('#oko').textContent='Demonstração, nada foi enviado. '+msg};
let avs=[];try{avs=JSON.parse(localStorage.getItem('avaliacoes'))||[]}catch(e){}
function mostrarAvs(){const l=$('#lista');l.textContent=avs.length?'':'Ainda não há avaliações. Seja o primeiro!';
 avs.forEach(a=>{const d=document.createElement('div');d.className='av';const b=document.createElement('b');b.textContent='★'.repeat(a.e)+' '+a.n;const p=document.createElement('p');p.textContent=a.c;d.append(b,p);l.append(d)})}
$('#av').onsubmit=e=>{e.preventDefault();avs.unshift(Object.fromEntries(new FormData(e.target)));try{localStorage.setItem('avaliacoes',JSON.stringify(avs))}catch(x){}e.target.reset();mostrarAvs()};
mostrarAvs();
const dg=$('dialog');$$('.fotos img').forEach(i=>i.onclick=()=>{dg.firstElementChild.src=i.src;dg.showModal()});dg.onclick=()=>dg.close();
const s=document.createElement('span');s.className='dev';s.textContent='Desenvolvido por Saulo Programador';
$('footer').append(s);


const pk=document.createElement('dialog');pk.id='pk';document.body.append(pk);
const campo=n=>$('#f').elements[n],z=n=>String(n).padStart(2,'0');
let mes,dia=null;
function botao(pai,txt,fn,off){const b=document.createElement('button');b.type='button';b.textContent=txt;b.disabled=!!off;b.onclick=e=>{e.stopPropagation();fn()};pai.append(b);return b}
function caixa(c){const d=document.createElement('div');d.className=c;pk.append(d);return d}
function calendario(){
 pk.innerHTML='';const hoje=new Date();hoje.setHours(0,0,0,0);
 const y=mes.getFullYear(),m=mes.getMonth(),top=caixa('top');
 botao(top,'‹',()=>{mes=new Date(y,m-1,1);calendario()},mes<=hoje);
 top.append(mes.toLocaleDateString('pt-BR',{month:'long',year:'numeric'}));
 botao(top,'›',()=>{mes=new Date(y,m+1,1);calendario()});
 const g=caixa('g');['D','S','T','Q','Q','S','S'].forEach(t=>{const s=document.createElement('b');s.textContent=t;g.append(s)});
 for(let i=0;i<mes.getDay();i++)g.append(document.createElement('span'));
 for(let n=1;n<=new Date(y,m+1,0).getDate();n++){const d=new Date(y,m,n);
  botao(g,n,()=>{dia=d;campo('d').value=z(n)+'/'+z(m+1)+'/'+y;campo('h').value='';pk.close()},d<hoje||d.getDay()===0)}
}
function passou(h,min){if(!dia)return false;const t=new Date(dia);t.setHours(h,min);return t<new Date()}
function relogio(hora){
 pk.innerHTML='';caixa('top').textContent=hora===undefined?'Escolha a hora':'Escolha os minutos';
 const r=caixa('rel'),itens=hora===undefined?[8,9,10,11,12,13,14,15,16,17,18]:[0,15,30,45];
 itens.forEach((v,i)=>{const a=i/itens.length*2*Math.PI;
  const off=hora===undefined?passou(v,v===18?0:45):passou(hora,v)||(hora===18&&v>0);
  const b=botao(r,z(v),()=>{if(hora===undefined)relogio(v);else{campo('h').value=z(hora)+':'+z(v);pk.close()}},off);
  b.style.left=50+40*Math.sin(a)+'%';b.style.top=50-40*Math.cos(a)+'%'});
}
function abrirData(){const b=dia||new Date();mes=new Date(b.getFullYear(),b.getMonth(),1);calendario();pk.showModal()}
function abrirHora(){relogio();pk.showModal()}
[['d',abrirData],['h',abrirHora]].forEach(([n,fn])=>{const i=campo(n);i.style.cursor='pointer';i.onclick=fn;i.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn()}}});
pk.onclick=e=>{if(e.target===pk)pk.close()};
