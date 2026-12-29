/* Painel dos Anais VSV 2026: sem bibliotecas, sem cookies e sem chamadas a outros sites. */
{
const R=document.getElementById('painel-vsv'), $=s=>R.querySelector(s), $$=s=>[...R.querySelectorAll(s)];
const {A,SET,DIM,VOZ,CAM}=JSON.parse(document.getElementById('dados-vsv').textContent);
const url=n=>'https://doi.org/'+A[n].d, pl=(n,s)=>n+' '+s+(n===1?'':'s');
const junta=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' e '+l.at(-1);
const elo=n=>`<a href="${url(n)}" target="_blank" rel="noopener" aria-label="doi.org/${A[n].d}, artigo ${n}">doi.org/${A[n].d}</a>`;
const ficha=(n,lig)=>{const a=A[n];return `<p class="q">${a.h}</p><h3>${a.t}</h3><p class="aut">${a.a}</p><p>${a.f}</p>${lig?`<p class="lig">${lig}</p>`:''}
<a class="bt amarelo" href="${url(n)}" target="_blank" rel="noopener">Ler o artigo ${n}</a><p class="fino">${elo(n)}</p>`};
const linhas=l=>'<ul>'+l.map(n=>n==='E'?'<li><strong>Entre Evas e Marias</strong> (intervenção artística)<br><a href="#intervencoes">Ver as intervenções</a></li>':`<li><button type="button" data-abre="${n}">${A[n].h}</button>${elo(n)}</li>`).join('')+'</ul>';
const tecla=(el,f)=>{el.addEventListener('click',f);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}})};
const estreito=matchMedia('(max-width:900px)');

/* pergunta */
let fila=[],atual=17;
const florDe=n=>$(`.flor[data-n="${n}"] svg`).cloneNode(true);
const pergunta=n=>{atual=n;$('#perg-texto').innerHTML=A[n].h;$('#perg-quem').innerHTML=`${A[n].t}. ${A[n].a}.`;$('#perg-doi').href=url(n);$('#perg-id').textContent='doi.org/'+A[n].d;
 const f=$('#perg-flor');f.href='#artigo-'+n;f.replaceChildren(florDe(n))};
$('#perg-outra').addEventListener('click',()=>{if(!fila.length){fila=Object.keys(A).map(Number).filter(n=>n!==atual);for(let i=fila.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[fila[i],fila[j]]=[fila[j],fila[i]]}}pergunta(fila.pop())});
pergunta(17);

/* canteiro */
const fc=$('#ficha-canteiro'),jar=$('.jardim'),leg=$('.legenda'),est=$('#cant-estado');let dim=-1;
const lugarFicha=()=>{const s=$('.flor.sel');if(estreito.matches&&s)s.closest('.canto').after(fc);else $('#canteiro .painel').append(fc)};
const abreFlor=n=>{$$('.flor').forEach(f=>{const s=+f.dataset.n===n;f.classList.toggle('sel',s);s?f.setAttribute('aria-current','true'):f.removeAttribute('aria-current')});
 fc.innerHTML=ficha(n,'Neste artigo se encontram: '+junta(DIM.filter(d=>d[1].includes(n)).map(d=>d[0].toLowerCase()))+'.');lugarFicha()};
$$('.flor').forEach(f=>f.addEventListener('click',e=>{e.preventDefault();abreFlor(+f.dataset.n)}));
$$('.pet').forEach(p=>tecla(p,()=>{const i=+p.dataset.d;dim=dim===i?-1:i;
 $$('.pet').forEach(q=>q.setAttribute('aria-pressed',+q.dataset.d===dim));leg.classList.toggle('tem',dim>=0);jar.classList.toggle('tem',dim>=0);
 $$('.flor').forEach(f=>f.classList.toggle('fora',dim>=0&&!DIM[dim][1].includes(+f.dataset.n)));
 est.textContent=dim<0?'':`${DIM[dim][0]}: ${pl(DIM[dim][1].length,'artigo')}. Toque na mesma pétala para ver todos.`;
 if(dim>=0&&!DIM[dim][1].includes(+$('.flor.sel').dataset.n))abreFlor(DIM[dim][1][0])}));
estreito.addEventListener('change',lugarFicha);abreFlor(26);

/* roda */
const fr=$('#ficha-roda'),sr=$('#svg-roda');
const pinta=(vs,ns,liga)=>{sr.classList.add('tem');$$('.voz').forEach(g=>{const i=+g.dataset.v;g.classList.toggle('liga',vs.includes(i));g.setAttribute('aria-pressed',ns.length!==1&&vs.includes(i))});
 $$('.lugar').forEach(a=>a.classList.toggle('liga',ns.includes(a.dataset.n)));$$('.fio').forEach(p=>p.classList.toggle('liga',liga(p)))};
const abreVoz=i=>{const [v,l]=VOZ[i];pinta([i],l.map(String),p=>+p.dataset.v===i);$$('.lugar').forEach(a=>a.classList.remove('sel'));$('#sel-voz').value=i;
 const art=l.filter(n=>n!=='E').length;fr.innerHTML=`<p class="q">${v}</p><p>Presente nas referências de ${pl(art,'artigo')}${l.includes('E')?' e de uma intervenção artística':''}. Que conversa você quer ouvir primeiro?</p>`+linhas(l)};
const abreLugar=n=>{const vs=VOZ.map((v,i)=>v[1].includes(n)?i:-1).filter(i=>i>=0);pinta(vs,[String(n)],p=>p.dataset.n===String(n));$$('.lugar').forEach(a=>a.classList.toggle('sel',a.dataset.n===String(n)));
 const q=vs.length?'Na roda, conversa com '+junta(vs.map(i=>VOZ[i][0]))+'.':'Este artigo dialoga com outras referências.';
 fr.innerHTML=n==='E'?`<p class="q">Entre Evas e Marias</p><p>Uma frase na porta de um banheiro em Lisboa, que parece ofensa e se revela denúncia.</p><p class="lig">${q}</p><a class="bt amarelo" href="#intervencoes">Ver as intervenções artísticas</a>`:ficha(n,q)};
$$('.voz').forEach(g=>tecla(g,()=>{if(sr.classList.contains('tem')&&g.getAttribute('aria-pressed')==='true')sr.classList.remove('tem');else abreVoz(+g.dataset.v)}));
$$('.lugar').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();abreLugar(a.dataset.n==='E'?'E':+a.dataset.n)}));
$('#sel-voz').addEventListener('change',e=>{abreVoz(+e.target.value);centra($(`.voz[data-v="${e.target.value}"]`))});

/* caminhos */
const fm=$('#ficha-ramos'),sm=$('#svg-ramos');
const marca=(cs,n)=>{sm.classList.add('tem');$$('.ramo').forEach(g=>g.classList.toggle('liga',cs.includes(+g.dataset.c)));$$('.rot').forEach(g=>g.setAttribute('aria-pressed',!n&&cs.includes(+g.dataset.c)));$$('.folha').forEach(a=>a.classList.toggle('sel',+a.dataset.n===n))};
const abreRamo=i=>{marca([i],0);$('#sel-cam').value=i;const [c,l]=CAM[i];fm.innerHTML=`<p class="q">${c}</p><p>${pl(l.length,'artigo')} neste ramo. Por qual folha você começa?</p>`+linhas(l)};
const abreFolha=n=>{marca([],n);const c=CAM.filter(c=>c[1].includes(n)).map(c=>c[0].toLowerCase());fm.innerHTML=ficha(n,(c.length>1?'Caminhos que aponta: ':'Caminho que aponta: ')+c.join('; ')+'.')};
$$('.rot').forEach(g=>tecla(g,()=>{if(sm.classList.contains('tem')&&g.getAttribute('aria-pressed')==='true')sm.classList.remove('tem');else abreRamo(+g.dataset.c)}));
$$('.folha').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();abreFolha(+a.dataset.n)}));
$('#sel-cam').addEventListener('change',e=>{abreRamo(+e.target.value);centra($(`.ramo[data-c="${e.target.value}"]`))});

/* abrir um artigo a partir de uma lista, com volta */
[[fr,abreLugar,()=>abreVoz(+$('#sel-voz').value)],[fm,abreFolha,()=>abreRamo(+$('#sel-cam').value)]].forEach(([f,abre,volta])=>f.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.abre){abre(+b.dataset.abre);f.insertAdjacentHTML('afterbegin','<button type="button" class="volta">Voltar à lista</button>');f.firstChild.focus({preventScroll:true})}else volta()}));
const centra=el=>{const c=el.closest('.rolar'),a=el.getBoundingClientRect(),b=c.getBoundingClientRect();c.scrollLeft+=a.left+a.width/2-b.left-b.width/2};
abreVoz(0);abreRamo(3);centra(sr);centra(sm);sr.classList.remove('tem');sm.classList.remove('tem');

/* lista */
const lis=$$('.lista li'),norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();let conj='';
const texto=lis.map(li=>{const n=+li.id.slice(7);return norm([n,li.querySelector('h3').textContent,A[n].a,A[n].f,A[n].h,SET[A[n].s],...DIM.filter(d=>d[1].includes(n)).map(d=>d[0]),...VOZ.filter(v=>v[1].includes(n)).map(v=>v[0])].join(' ').replace(/<[^>]*>/g,''))});
const filtra=()=>{const q=norm($('#busca').value.trim()).split(/\s+/);let c=0;lis.forEach((li,i)=>{const ok=(conj===''||li.dataset.s===conj)&&q.every(p=>texto[i].includes(p));li.hidden=!ok;c+=ok});$('#conta').textContent=pl(c,'artigo');$('#nada').hidden=c>0};
$('#busca').addEventListener('input',filtra);
$$('.chip').forEach(b=>b.addEventListener('click',()=>{conj=b.dataset.s;$$('.chip').forEach(x=>x.setAttribute('aria-pressed',x===b));filtra()}));
$('#perg-flor').addEventListener('click',()=>{conj='';$('#busca').value='';$$('.chip').forEach(x=>x.setAttribute('aria-pressed',x.dataset.s===''));filtra()});
filtra();
}
