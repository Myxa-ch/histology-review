(() => {
 const siteBase = new URL("./", location.href);
 const rawBase = "https://raw.githubusercontent.com/Myxa-ch/histology-review/4856f8b55ad8bd3b3f52fb13cae3b8011e48454a/exam/";
 const state=new WeakMap();
 function original(i){const v=i.getAttribute("src");if(!v)return null;const u=new URL(v,location.href);return u.href.startsWith(siteBase.href+"photos/") ? u.pathname.slice(siteBase.pathname.length):null}
 function setup(i){if(state.has(i))return;const s={base:null,attempt:0,expected:null};state.set(i,s);
  const retry=document.createElement("button");retry.type="button";retry.className="photo-retry";retry.textContent="Повторить загрузку фото";retry.hidden=true;i.insertAdjacentElement("afterend",retry);s.retry=retry;
  if(i.closest("figure")){const link=document.createElement("a");link.className="photo-open";link.target="_blank";link.rel="noopener";link.textContent="Открыть фото отдельно";retry.insertAdjacentElement("afterend",link);s.link=link;}
  function sync(){const path=original(i);if(!path||i.getAttribute("src")===s.expected)return;if(s.base===path&&s.attempt>0)return;s.base=path;s.attempt=0;s.expected=null;retry.hidden=true;if(s.link)s.link.href=new URL(path,siteBase).href;}
  function fail(){sync();if(!s.base)return;if(s.attempt===0){s.attempt=1;s.expected=new URL(s.base,rawBase).href;i.src=s.expected;}else if(s.attempt===1){s.attempt=2;s.expected=new URL(s.base+"?retry="+Date.now(),siteBase).href;i.src=s.expected;}else retry.hidden=false;}
  i.addEventListener("load",()=>{retry.hidden=true;});i.addEventListener("error",fail);retry.onclick=()=>{s.attempt=0;s.expected=new URL(s.base+"?retry="+Date.now(),siteBase).href;retry.hidden=true;i.src=s.expected;};
  new MutationObserver(()=>{sync();if(i.id==="picture"&&s.base)i.loading="eager";}).observe(i,{attributes:true,attributeFilter:["src"]});
  sync();if(i.complete&&i.naturalWidth===0&&s.base)fail();
 }
 document.querySelectorAll("figure img[src],#picture").forEach(setup);
 function prioritize(){const id=location.hash.slice(1),t=document.getElementById(id);if(t)t.querySelectorAll("img[src]").forEach(i=>i.loading="eager");const cards=[...document.querySelectorAll(".card:not([hidden])")];if(cards.length<=3)cards.forEach(c=>c.querySelectorAll("img[src]").forEach(i=>i.loading="eager"));}
 window.addEventListener("hashchange",prioritize);document.querySelector("#search")?.addEventListener("input",()=>requestAnimationFrame(prioritize));document.querySelector("#scope")?.addEventListener("change",()=>requestAnimationFrame(prioritize));document.addEventListener("toggle",e=>{if(e.target.open)e.target.querySelectorAll("img[src]").forEach(i=>i.loading="eager")},true);prioritize();
})();