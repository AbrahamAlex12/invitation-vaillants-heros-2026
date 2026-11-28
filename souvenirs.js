
(() => {
 const gallery=document.getElementById('gallery'), grid=document.getElementById('memories');
 if(!gallery||!grid||!grid.children.length)return;
 const intro=document.createElement('p');intro.className='gallery-intro';intro.textContent='Des instants simples. Des liens précieux. Une année à célébrer ensemble.';
 grid.before(intro);
 const shortcut=document.createElement('a');shortcut.className='souvenir-link';shortcut.href='#gallery';shortcut.textContent='Retrouver nos souvenirs ↓';document.querySelector('.details').append(shortcut);
 const dlg=document.createElement('dialog');dlg.className='photo-viewer';dlg.setAttribute('aria-label','Nos souvenirs en grand');
 dlg.innerHTML='<div class="viewer-top"><span>Vaillants Héros · Nos souvenirs</span><button type="button" class="viewer-close" aria-label="Fermer la photo">✕</button></div><img class="viewer-image" alt=""><div class="viewer-nav"><button type="button" class="viewer-prev">← Précédente</button><span class="viewer-count" aria-live="polite"></span><button type="button" class="viewer-next">Suivante →</button></div>';
 document.body.append(dlg);
 const photos=Array.from(grid.querySelectorAll('img'));let current=0;
 const display=i=>{current=(i+photos.length)%photos.length;const im=dlg.querySelector('img');im.src=photos[current].src;im.alt=photos[current].alt;dlg.querySelector('.viewer-count').textContent=(current+1)+' / '+photos.length;};
 const noMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const observer=!noMotion&&'IntersectionObserver'in window?new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('photo-visible');observer.unobserve(entry.target);}});},{threshold:.08}):null;
 photos.forEach((im,i)=>{
  const figure=im.closest('figure'),button=document.createElement('button');button.className='memory-open';button.type='button';button.setAttribute('aria-label','Agrandir le souvenir '+(i+1)+' sur '+photos.length);
  im.before(button);button.append(im);im.decoding='async';
  button.addEventListener('click',()=>{display(i);dlg.showModal();});
  if(observer){figure.classList.add('photo-wait');figure.style.setProperty('--delay',(i%3)*90+'ms');observer.observe(figure);}
 });
 dlg.querySelector('.viewer-close').onclick=()=>dlg.close();
 dlg.querySelector('.viewer-prev').onclick=()=>display(current-1);
 dlg.querySelector('.viewer-next').onclick=()=>display(current+1);
 dlg.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();display(current-1);}if(e.key==='ArrowRight'){e.preventDefault();display(current+1);}});
 dlg.addEventListener('click',e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close();}});
})();
