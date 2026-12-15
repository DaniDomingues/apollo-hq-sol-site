const el=document.querySelector('#letters'),sky=document.querySelector('.sky'),motion=matchMedia('(prefers-reduced-motion:no-preference)');
if(motion.matches&&!location.hash){
const word=el.textContent;el.textContent='';
for(const [i,l] of [...word].entries()){const s=document.createElement('span');s.textContent=l;s.style.setProperty('--delay',i*145+'ms');el.append(s);s.onanimationstart=()=>{if(s.getAnimations().every(a=>a.playState==='finished'))return;el.classList.add('typing');el.style.setProperty('--caret',s.offsetLeft+s.offsetWidth+'px')}}
el.lastElementChild.onanimationend=()=>el.classList.remove('typing');setTimeout(()=>el.classList.remove('typing'),1300)}
const clamp=x=>Math.min(1,Math.max(0,x));
document.body.classList.add('moving');
let frame=0;
function render(){frame=0;const p=clamp(scrollY/(innerHeight*.72));const d=clamp((p-.22)/.78);
sky.style.setProperty('--p',p);sky.style.setProperty('--door',d*d*(3-2*d));sky.classList.toggle('opened',d>.83);
const y=document.querySelector('.poster').getBoundingClientRect().top;
sky.style.setProperty('--mobile',clamp((innerHeight*.35-y)/(innerHeight*.32)));
sky.classList.toggle('mobile-open',y<innerHeight*.08)}
function queue(){if(!frame)frame=requestAnimationFrame(render)}
for(const event of ['scroll','resize','pageshow','load'])addEventListener(event,queue,{passive:true});render();

const stages=[
['Lia','✎','Lia está escrevendo','Na sala do Time Apollo, Lia prepara o texto da campanha. Abra a ficha dela para ver a tarefa e a hora do último registro.','lia',21,51],
['Tom','!','Tom precisa de uma decisão','No Audiovisual, a arte está pronta para revisão. A espera mostra que Tom depende da escolha da paleta antes de finalizar a peça.','tom',41,67],
['Bia','✓','Bia concluiu o planejamento','Na Pesquisa de Mercado, a entrega ficou registrada. Use o replay do dia para conferir a sequência de atividades e descobrir onde houve uma pausa.','bia',63,48]];
const controls=[...document.querySelectorAll('.steps button')];
controls.forEach((button,i)=>button.onclick=()=>{
 const [name,icon,title,copy,sprite,x,y]=stages[i];
 controls.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 const flag=document.querySelector('.flag');flag.textContent=name+'  '+icon;flag.style.left=x+'%';flag.style.top=y+'%';
 document.querySelector('.caption strong').textContent=title;
 document.querySelector('#story').textContent=copy;
 document.querySelector('.sprite').style.backgroundImage='url('+document.getElementById('char-'+sprite).src+')';
});
