/* Dibuja las tarjetas de los volúmenes y la lista del libro.
   No hace falta editar este archivo: los datos están en js/musica.js */
(function(){
const NOTE='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3v10.6A4 4 0 1 0 14 17V7h4V3Z"/></svg>';
const L={es:{vol:'Volumen',songs:'canciones',pub:'Disponible',soon:'Próximamente',listen:'Escuchar',list:'Ver las canciones',song:'canción',sp:'Versión en español',en:'Versión en inglés'},
         en:{vol:'Volume',songs:'songs',pub:'Available',soon:'Coming soon',listen:'Listen',list:'See the songs',song:'song',sp:'Spanish version',en:'English version'}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const boton=(url,txt,soon)=>url
  ?`<a class="btn gold" href="${esc(url)}" target="_blank" rel="noopener">${NOTE}<span>${txt}</span></a>`
  :`<span class="btn ghost" aria-disabled="true">${NOTE}<span>${soon}</span></span>`;

window.dibujarVolumenes=function(el,lang,base,resaltar){
 const t=L[lang];
 el.innerHTML=window.VOLUMENES.map((v,i)=>{
  const tit=lang==='es'?v.es:v.en, alt=lang==='es'?v.en:v.es;
  const url=v.publicado?(lang==='es'?v.escuchar_es:v.escuchar_en):null;
  const songs=v.canciones.map(([es,en])=>{const a=lang==='es'?es:en,b=lang==='es'?en:es;
    const hl=resaltar&&es===resaltar?' class="hl"':'';return `<li${hl}>${a}<small>${b}</small></li>`}).join('');
  return `<article class="vol" id="vol-${v.vol}">
   <img src="${base}portadas/vol${i+1}-${lang}.webp" alt="${t.vol} ${v.vol}: ${tit}" width="600" height="600" loading="lazy">
   <div class="b"><div class="n">${t.vol} ${v.vol}</div><h3>${tit}</h3><p class="alt">${alt}</p>
   <div class="meta"><span>${v.canciones.length} ${t.songs}</span><span class="tag${url?'':' soon'}">${url?t.pub:t.soon}</span></div>
   ${boton(url,t.listen,t.soon)}
   <details><summary>${t.list}</summary><ol>${songs}</ol></details></div></article>`}).join('');
};

/* Lista numerada de las canciones del libro: cada una lleva id="N" (#1, #2...) */
window.dibujarLibro=function(el,lang,base){
 const t=L[lang],V=window.VOLUMENES;
 el.innerHTML=(window.LIBRO||[]).map((item,k)=>{
  const [ref,u1,u2]=Array.isArray(item)?item:[item];
  const m=/^([IVX]+)-(\d+)$/.exec(String(ref).trim());
  const vi=m?V.findIndex(v=>v.vol===m[1]):-1, v=V[vi], c=v&&v.canciones[+m[2]-1], n=k+1;
  if(!c)return `<li class="song" id="${n}"><span class="num">${n}</span><div class="info"><h3>${esc(ref)}</h3></div></li>`;
  const tit=lang==='es'?c[0]:c[1],alt=lang==='es'?c[1]:c[0];
  const ues=u1||(v.publicado&&v.escuchar_es), uen=u2||(v.publicado&&v.escuchar_en);
  const pill=(u,txt)=>u?boton(u,txt):`<span class="tag soon">${txt}: ${t.soon.toLowerCase()}</span>`;
  return `<li class="song" id="${n}">
   <span class="num">${n}</span>
   <img src="${base}portadas/vol${vi+1}-${lang}.webp" alt="" width="600" height="600" loading="lazy">
   <div class="info"><h3>${tit}</h3><p class="alt">${alt} · ${t.vol} ${v.vol}, ${t.song} ${+m[2]}</p>
   <div class="cta">${pill(ues,t.sp)} ${pill(uen,t.en)}</div></div></li>`}).join('');
};

window.idioma=function(onChange){
 const nodes=[...document.querySelectorAll('[data-en]')];
 nodes.forEach(n=>{if(n.dataset.es===undefined)n.dataset.es=n.innerHTML});
 const btn=document.getElementById('lang');
 const set=l=>{document.documentElement.lang=l;nodes.forEach(n=>n.innerHTML=n.dataset[l]);btn.textContent=l==='es'?'EN':'ES';onChange(l);try{localStorage.setItem('lang',l)}catch(e){}};
 let cur='es';try{cur=localStorage.getItem('lang')||'es'}catch(e){}
 if(location.hash==='#en')cur='en';
 btn.addEventListener('click',()=>{cur=cur==='es'?'en':'es';set(cur)});set(cur);
};
window.NOTE_ICON=NOTE;
})();
