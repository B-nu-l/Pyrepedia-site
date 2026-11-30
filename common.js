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
  const st=c.getAttribute('style')||'',src=c.getAttribute('src')||'',href=c.getAttribute('href')||'';
  [...c.attributes].forEach(a=>c.removeAttribute(a.name));
  if(tag==='SPAN'){
   let s='';const f=st.match(/font-family:\s*([^;]+)/),z=st.match(/font-size:\s*([\w.%-]+)/);
   if(f){const nm=f[1].split(',')[0].replace(/["'&quot;]/g,'').trim();if(/^[\w -]+$/.test(nm))s+="font-family:'"+nm+"';"}
   if(z)s+='font-size:'+z[1]+';';
   if(s)c.setAttribute('style',s);
  }
  if(tag==='IMG'){if(/^(https:\/\/|\/?files\/)/.test(src))c.setAttribute('src',src);else{c.remove();return}}
  if(tag==='A'&&/^https:\/\//.test(href)){c.setAttribute('href',href);c.setAttribute('target','_blank');c.setAttribute('rel','noopener')}
  w(c);
 })})(t.content);
 return t.innerHTML;
}
function wl(h){return h.replace(/\[\[([^\]<]+)\]\]/g,(m,t)=>'<a href="#" data-wl="'+t.replace(/"/g,'&quot;')+'">'+t+'</a>')}
const CSS=`:root{--bg:#fff;--fg:#1a1a1a;--mut:#666;--line:#ccc;--side:#f4f4f4}
@media (prefers-color-scheme:dark){:root{--bg:#1b1b1b;--fg:#e6e6e6;--mut:#999;--line:#444;--side:#242424;color-scheme:dark}}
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
#ed img,#view img{max-width:100%}#view pre,#ed pre{overflow-x:auto;border:1px solid var(--line);padding:8px}a{color:inherit}`;
document.head.insertAdjacentHTML('beforeend','<style>'+CSS+'</style>');
