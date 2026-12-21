/* Dibuja las tarjetas de los volúmenes y la lista del libro.
   No hace falta editar este archivo: los datos están en js/musica.js */
(function(){
const SP='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.6 14.4a.6.6 0 0 1-.9.2c-2.4-1.5-5.4-1.8-8.9-1a.6.6 0 1 1-.3-1.2c3.9-.9 7.2-.5 9.9 1.1.3.2.4.6.2.9Zm1.2-2.7a.8.8 0 0 1-1 .3c-2.7-1.7-6.9-2.2-10.2-1.2a.8.8 0 0 1-.5-1.5c3.7-1.1 8.3-.6 11.4 1.4.4.2.5.7.3 1Zm.1-2.8C14.6 9 9.2 8.8 6.1 9.7a.9.9 0 1 1-.5-1.8c3.6-1.1 9.5-.9 13.2 1.3a.9.9 0 0 1-.9 1.7Z"/></svg>';
const NOTE='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3v10.6A4 4 0 1 0 14 17V7h4V3Z"/></svg>';
const L={es:{vol:'Volumen',songs:'canciones',pub:'Disponible',soon:'Próximamente',listen:'Escuchar',spl:'Escuchar en Spotify',list:'Ver las canciones',song:'canción',sp:'Versión en español',en:'Versión en inglés'},
         en:{vol:'Volume',songs:'songs',pub:'Available',soon:'Coming soon',listen:'Listen',spl:'Listen on Spotify',list:'See the songs',song:'song',sp:'Spanish version',en:'English version'}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const boton=(url,txt,soon)=>url
  ?`<a class="btn gold" href="${esc(url)}" target="_blank" rel="noopener">${/spotify\.com/.test(url)?SP:NOTE}<span>${txt}</span></a>`
  :`<span class="btn ghost" aria-disabled="true">${NOTE}<span>${soon}</span></span>`;

/* Enlace de escucha: el del álbum si existe; si no, la página de artista en Spotify */
const enlace=(v,lang)=>v.publicado?((lang==='es'?(v.escuchar_es||v.spotify_es):(v.escuchar_en||v.spotify_en))||(window.ARTISTA||{}).spotify||null):null;
const rotulo=(url,t,txt)=>/spotify\.com/.test(url||'')?t.spl:txt;

/* Plataformas por volumen y versión (js/tiendas.js) */
const PLAT=[['spotify','Spotify'],['apple','Apple Music'],['amazon','Amazon Music'],['youtube','YouTube Music']];
const tiendas=(v,lang)=>{const x=((window.TIENDAS||{})[v.vol]||{})[lang];return x&&PLAT.some(([k])=>x[k])?x:null};
const chips=x=>PLAT.filter(([k])=>x[k]).map(([k,n])=>`<a class="chip" href="${esc(x[k])}" target="_blank" rel="noopener">${k==='spotify'?SP:NOTE}<span>${n}</span></a>`).join('');

window.dibujarVolumenes=function(el,lang,base,resaltar){
 const t=L[lang];
 el.innerHTML=window.VOLUMENES.map((v,i)=>{
  const tit=lang==='es'?v.es:v.en, alt=lang==='es'?v.en:v.es;
  const tx=tiendas(v,lang), url=tx?(tx.spotify||tx.apple||tx.amazon||tx.youtube):enlace(v,lang);
  const songs=v.canciones.map(([es,en])=>{const a=lang==='es'?es:en,b=lang==='es'?en:es;
    const hl=resaltar&&es===resaltar?' class="hl"':'';return `<li${hl}>${a}<small>${b}</small></li>`}).join('');
  return `<article class="vol" id="vol-${v.vol}">
   <img src="${base}portadas/vol${i+1}-${lang}.webp" alt="${t.vol} ${v.vol}: ${tit}" width="600" height="600" loading="lazy">
   <div class="b"><div class="n">${t.vol} ${v.vol}</div><h3>${tit}</h3><p class="alt">${alt}</p>
   <div class="meta"><span>${v.canciones.length} ${t.songs}</span><span class="tag${url?'':' soon'}">${url?t.pub:t.soon}</span></div>
   ${tx?`<div class="chips">${chips(tx)}</div>`:boton(url,rotulo(url,t,t.listen),t.soon)}
   <details><summary>${t.list}</summary><ol>${songs}</ol></details></div></article>`}).join('');
};

/* Canciones del libro, una por capítulo: cada una lleva id="N" (#1...), #prologo o #epilogo */
const slug=c=>String(c).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
window.dibujarLibro=function(el,lang,base){
 const t=L[lang],V=window.VOLUMENES,EN={'prologo':'Prologue','epilogo':'Epilogue'};
 el.innerHTML=(window.LIBRO||[]).map(item=>{
  const [cap,ref,u1,u2]=item, id=slug(cap), num=/^\d+$/.test(id);
  const capTxt=num?(lang==='es'?'Capítulo ':'Chapter ')+cap:(lang==='es'?cap:EN[id]||cap);
  const m=/^([IVX]+)-(\d+)$/.exec(String(ref).trim());
  const vi=m?V.findIndex(v=>v.vol===m[1]):-1, v=V[vi], c=v&&v.canciones[+m[2]-1];
  const big=`<span class="num${num?'':' txt'}">${num?cap:capTxt}</span>`;
  if(!c)return `<li class="song" id="${id}">${big}<div class="info"><h3>${esc(ref)}</h3></div></li>`;
  const tit=lang==='es'?c[0]:c[1],alt=lang==='es'?c[1]:c[0];
  const pill=(u,txt,lg)=>{const x=!u||u===enlace(v,lg)?tiendas(v,lg):null;
    if(x)return `<div class="ver"><span class="vl">${txt}</span><div class="chips">${chips(x)}</div></div>`;
    return u?boton(u,txt):`<span class="tag soon">${txt}: ${t.soon.toLowerCase()}</span>`};
  return `<li class="song" id="${id}">
   ${big}
   <img src="${base}portadas/vol${vi+1}-${lang}.webp" alt="" width="600" height="600" loading="lazy">
   <div class="info"><div class="cap">${capTxt}</div><h3>${tit}</h3><p class="alt">${alt} · ${t.vol} ${v.vol}, ${t.song} ${+m[2]}</p>
   <div class="cta">${pill(u1||enlace(v,'es'),t.sp,'es')} ${pill(u2||enlace(v,'en'),t.en,'en')}</div></div></li>`}).join('');
};

window.idioma=function(onChange){
 const nodes=[...document.querySelectorAll('[data-en]')];
 nodes.forEach(n=>{if(n.dataset.es===undefined)n.dataset.es=n.innerHTML});
 const btn=document.getElementById('lang');
 const set=l=>{document.documentElement.lang=l;nodes.forEach(n=>n.innerHTML=n.dataset[l]);btn.textContent=l==='es'?'EN':'ES';onChange(l);try{localStorage.setItem('lang',l)}catch(e){}};
 let cur='es';try{cur=localStorage.getItem('lang')||'es'}catch(e){}
 if(location.hash==='#en')cur='en';
 try{const q=new URLSearchParams(location.search).get('lang');if(q==='en'||q==='es')cur=q}catch(e){}
 btn.addEventListener('click',()=>{cur=cur==='es'?'en':'es';set(cur)});set(cur);
};
window.NOTE_ICON=NOTE;window.SPOTIFY_ICON=SP;
})();
