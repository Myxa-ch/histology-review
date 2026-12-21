(() => {
let active=document.body.dataset.page;
const single=document.body.dataset.private==='true';
const modeInfo=window.ATLAS_MODES||{};
const $=(s)=>document.querySelector(s);
const qs=$('#search'), sel=$('#scope'), stat=$('#results');
const cards=[...document.querySelectorAll('.card')], groups=[...document.querySelectorAll('.group')];
const norm=s=>s.toLocaleLowerCase('ru').replaceAll('ё','е').trim();
const terms=cards.map(c=>norm(c.innerText));
function filter(){
 const t=norm(qs.value), f=sel.value;
 let k=0;
 cards.forEach((c,i)=>{
   const n=c.dataset.number;
   const match=!t||(/^(?:№\s*)?\d+$/.test(t)? n===t.replace(/^№\s*/,''):t.split(/\s+/).every(q=>terms[i].includes(q)));
   const show=c.dataset.mode===active&&(!f||c.dataset.group===f)&&match;c.hidden=!show;if(show)k++;
 });
 groups.forEach(g=>g.hidden=![...g.querySelectorAll('.card')].some(c=>!c.hidden));
 stat.textContent=k===0?'Ничего не найдено. Попробуй номер или другое слово.':'Показано: '+k+' из '+cards.filter(c=>c.dataset.mode===active).length;
}
if(qs&&sel){qs.addEventListener('input',filter);sel.addEventListener('change',filter);filter()}
let expanded=false;const toggle=$('#answers');
if(toggle)toggle.onclick=()=>{
 const ds=cards.filter(c=>!c.hidden).flatMap(c=>[...c.querySelectorAll('details.answer')]);
 expanded=ds.some(x=>!x.open);ds.forEach(x=>x.open=expanded);
 toggle.textContent=expanded?'Скрыть ответы':'Открыть ответы';
};
function activate(next){
 active=next;qs.value='';sel.value='';
 document.querySelectorAll('[data-tab]').forEach(b=>b.dataset.tab===active? b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 document.querySelectorAll('.side [data-mode],#scope [data-mode]').forEach(el=>el.hidden=el.dataset.mode!==active);
 if(modeInfo[active]){$('#layout-title').textContent=modeInfo[active][0];$('#helper').textContent=modeInfo[active][1]}
 const b=$('#answers');if(b){b.hidden=!cards.some(c=>c.dataset.mode===active&&c.querySelector('.answer'));b.textContent='Открыть ответы'}
 filter();
}
function fromHash(){
 const hash=location.hash.slice(1);
 const target=hash&&document.getElementById(hash);
 if(single){
   const next=modeInfo[hash]?hash:target?.dataset.mode||active;
   activate(next);
   if(modeInfo[hash])requestAnimationFrame(()=>window.scrollTo(0,0));
 }
 if(target?.classList.contains('card')||target?.classList.contains('group')){
   qs.value='';sel.value='';filter();
   requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));
 }
}
window.addEventListener('hashchange',fromHash);fromHash();
document.querySelectorAll('.copy').forEach(b=>b.addEventListener('click',async e=>{
 if(!navigator.clipboard||!window.isSecureContext)return;
 e.preventDefault();const link=new URL(b.getAttribute('href'),location.href).href;
 try{await navigator.clipboard.writeText(link);b.textContent='Скопировано';setTimeout(()=>b.textContent='Ссылка',1800)}
 catch{location.hash=new URL(link).hash}
}));
const z=$('#zoom');
if(z?.showModal){
 const open=e=>{const i=e.target;if(i.tagName==='IMG'&&i.closest('figure')){z.querySelector('img').src=i.src;z.querySelector('img').alt=i.alt;z.showModal()}};
 document.addEventListener('click',open);document.addEventListener('keydown',e=>{if(e.key==='Enter')open(e)});
 z.querySelector('button').onclick=()=>z.close();
}
})();
