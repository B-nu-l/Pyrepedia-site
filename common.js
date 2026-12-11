const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const OKT=new Set(['B','I','U','S','STRONG','EM','BR','DIV','P','SPAN','H1','H2','H3','UL','OL','LI','IMG','A','CODE','PRE','BLOCKQUOTE']);
// stored rich text is treated as untrusted on every render
function clean(html){
 const t=document.createElement('template');t.innerHTML=html;
 (function w(n){[...n.childNodes].forEach(c=>{
  if(c.nodeType===3)return; if(c.nodeType!==1){c.remove();return}
  const tag=c.tagName;
  if(tag==='A'&&c.dataset.wl){c.replaceWith(document.createTextNode('[['+c.dataset.wl+']]'));return}
  if(!OKT.has(tag)){w(c);c.replaceWith(...c.childNodes);return}
  const alt=c.getAttribute('alt')||'',al=c.getAttribute('data-al'),cap=c.getAttribute('data-cap')||'',nt=c.getAttribute('data-note'),st=c.getAttribute('style')||'',src=c.getAttribute('src')||'',href=c.getAttribute('href')||'';
  [...c.attributes].forEach(a=>c.removeAttribute(a.name));
  if(tag==='SPAN'){
   let s='';const f=st.match(/font-family:\s*([^;]+)/),z=st.match(/font-size:\s*([\w.%-]+)/);
   if(f){const nm=f[1].split(',')[0].replace(/["'&quot;]/g,'').trim();if(/^[\w -]+$/.test(nm))s+="font-family:'"+nm+"';"}
   if(z)s+='font-size:'+z[1]+';';
   if(s)c.setAttribute('style',s);
  }
  if(tag==='IMG'){if(/^(https:\/\/|\/?files\/)/.test(src)){c.setAttribute('src',src);const wm=st.match(/width:\s*(\d{1,3})/);if(wm)c.setAttribute('style','width:'+Math.min(100,Math.max(5,+wm[1]))+'%');
   if(['left','right','center'].includes(al))c.setAttribute('data-al',al);if(cap)c.setAttribute('data-cap',cap.slice(0,300));if(alt)c.setAttribute('alt',alt.slice(0,200))}else{c.remove();return}}
  if(tag==='A'&&nt!==null&&nt.length<300){c.setAttribute('data-note',nt);c.setAttribute('href','#')}
  if(tag==='A'&&/^https:\/\//.test(href)){c.setAttribute('href',href);c.setAttribute('target','_blank');c.setAttribute('rel','noopener')}
  w(c);
 })})(t.content);
 return t.innerHTML;
}
function wl(h){return h.replace(/\[\[([^\]<]+)\]\]/g,(m,t)=>'<a href="#" data-wl="'+t.replace(/"/g,'&quot;')+'">'+t+'</a>')}
const CSS=`:root{--bg:#0b0f1a;--fg:#e6e8f0;--mut:#8a90a6;--line:#262c40;--side:#101522;--acc:#7b83f0;color-scheme:dark}
::selection{background:#4a52c8}
body{margin:0;background:var(--bg);color:var(--fg);font:15px system-ui,sans-serif}
#app{display:flex;min-height:100vh;flex-wrap:wrap}
aside{width:290px;max-width:100%;background:var(--side);border-right:1px solid var(--line);padding:10px;box-sizing:border-box}
main{flex:1;min-width:280px;padding:16px;box-sizing:border-box}
input,select,button{font:inherit;color:var(--fg);background:var(--bg);border:1px solid var(--line);padding:4px 6px}
button{cursor:pointer}#q{width:100%;box-sizing:border-box;margin:6px 0}
.folder{font-weight:bold;cursor:pointer;margin-top:4px}.folder.sel{text-decoration:underline}
.nest{margin-left:14px}.doc{cursor:pointer;padding:2px 6px}.doc:hover{text-decoration:underline}
.tag{color:var(--mut);font-size:12px}.snip{color:var(--mut);font-size:13px;margin-left:6px}
.row{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0;align-items:center}
#ed,#view{max-width:820px;box-sizing:border-box;line-height:1.5}
#ed{border:1px solid var(--line);min-height:50vh;padding:12px;outline:none}
#fp{border:1px dashed var(--line);padding:8px;margin:6px 0}
#fp .fr{display:flex;gap:8px;align-items:center;margin:4px 0}#fp .fr span{flex:1;font-size:18px}
#ed img,#view img{max-width:100%}#view pre,#ed pre{overflow-x:auto;border:1px solid var(--line);padding:8px}a{color:inherit}
.fg{margin:.4rem 0 1rem;max-width:100%}.fg img{width:100%;height:auto;display:block}.fg figcaption{font-size:.8rem;color:var(--mut);padding-top:.25rem}
.fg.al-right{float:right;margin-left:1rem}.fg.al-left{float:left;margin-right:1rem}.fg.al-center{margin-left:auto;margin-right:auto}#view::after{content:"";display:block;clear:both}
#ed img[data-al=right]{float:right;margin:0 0 .5rem 1rem}#ed img[data-al=left]{float:left;margin:0 1rem .5rem 0}#ed img[data-al=center]{display:block;margin:0 auto}#ed img.sel{outline:3px solid var(--acc)}#ed::after{content:"";display:block;clear:both}
#view a,#ed a{color:var(--acc);text-decoration:underline dotted;text-underline-offset:3px}#view a.dead{color:inherit;text-decoration:none;cursor:default}
#card{position:fixed;z-index:90;max-width:300px;background:var(--side);border:1px solid var(--line);padding:10px;box-shadow:0 6px 20px rgba(0,0,0,.5);pointer-events:none;font-size:14px;line-height:1.4}#card img{width:100%;max-height:130px;object-fit:cover;margin-bottom:6px;display:block}#card b{display:block;margin-bottom:4px}#card div{color:var(--mut)}button:hover{border-color:var(--acc)}.doc:hover,.folder:hover{color:var(--acc)}#ttl{cursor:pointer}
#home{max-width:640px;margin:3vh auto;text-align:center}#home img{width:min(420px,80%);height:auto}#home p{font-size:18px;line-height:1.7}`;
if(!window.NO_BASE_CSS)document.head.insertAdjacentHTML('beforeend','<style>'+CSS+'</style>');

function homeHTML(text){return '<div id="home"><img src="wordmark-dark.png?v=1796985160813" alt="Pyrepedia"><p>'+esc(text).replace(/\n/g,'<br>')+'</p></div>'}

// ---- links between pages, with hover preview card ----
let cardTimer,cardTok=0;
function hideCard(){clearTimeout(cardTimer);cardTok++;const c=$('#card');if(c)c.remove()}
function showCard(a,path,preview){clearTimeout(cardTimer);const tok=++cardTok;
 cardTimer=setTimeout(async()=>{let d;try{d=await preview(path)}catch(e){return}
  if(tok!==cardTok||!d)return;
  const c=document.createElement('div');c.id='card';
  if(d.img&&/^(https:\/\/|\/?files\/)/.test(d.img)){const i=document.createElement('img');i.src=d.img;c.appendChild(i)}
  const b=document.createElement('b');b.textContent=d.title;c.appendChild(b);
  if(d.text){const t=document.createElement('div');t.textContent=d.text;c.appendChild(t)}
  document.body.appendChild(c);
  const r=a.getBoundingClientRect(),cw=c.offsetWidth,ch=c.offsetHeight;
  const x=Math.min(Math.max(8,r.left),innerWidth-cw-8);let y=r.bottom+6;if(y+ch>innerHeight-8)y=Math.max(8,r.top-ch-6);
  c.style.left=x+'px';c.style.top=y+'px'},250)}
// find(q) -> note or undefined; go(path) opens it; preview(path) -> {title,text,img}
function hookLinks(root,find,go,preview){
 root.querySelectorAll('a[data-note],a[data-wl]').forEach(a=>{
  const t=find(a.dataset.note!==undefined?{path:a.dataset.note}:{title:a.dataset.wl});
  if(!t){a.removeAttribute('href');a.classList.add('dead');a.title='This page is not available';return}
  a.onclick=e=>{e.preventDefault();hideCard();go(t.path)};
  a.onmouseenter=()=>showCard(a,t.path,preview);a.onmouseleave=hideCard;
 })}

// images with size / position / caption become figures when shown
function figurize(root){root.querySelectorAll('img').forEach(i=>{const al=i.dataset.al,cap=i.dataset.cap,w=i.style.width;if(!al&&!cap&&!w)return;
 const f=document.createElement('figure');f.className='fg'+(al?' al-'+al:'');if(w)f.style.width=w;i.removeAttribute('style');
 i.replaceWith(f);f.appendChild(i);if(cap){const c=document.createElement('figcaption');c.textContent=cap;f.appendChild(c)}})}
