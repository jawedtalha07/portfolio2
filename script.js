
(() => {
  const q=(s,c=document)=>c.querySelector(s), qa=(s,c=document)=>[...c.querySelectorAll(s)];
  // Mobile menu
  const menuBtn=q('.menu-button'), menu=q('.mobile-menu');
  if(menuBtn&&menu){menuBtn.addEventListener('click',()=>{const open=menuBtn.classList.toggle('open');menu.classList.toggle('open',open);document.body.classList.toggle('menu-open',open);menuBtn.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-hidden',String(!open));});qa('.mobile-menu a').forEach(a=>a.addEventListener('click',()=>{menuBtn.classList.remove('open');menu.classList.remove('open');document.body.classList.remove('menu-open');}));}
  // Reveal
  const reveals=qa('.reveal'); reveals.forEach(el=>{if(el.dataset.delay)el.style.setProperty('--delay',`${el.dataset.delay}ms`)});
  if('IntersectionObserver' in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.1,rootMargin:'0px 0px -40px'});reveals.forEach(el=>io.observe(el));}else reveals.forEach(el=>el.classList.add('visible'));
  // Cursor aura
  const orb=q('.cursor-orb');
  if(orb&&matchMedia('(pointer:fine)').matches){let x=innerWidth/2,y=innerHeight/2,tx=x,ty=y;document.addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY;orb.classList.add('visible')});const loop=()=>{x+=(tx-x)*.14;y+=(ty-y)*.14;orb.style.transform=`translate(${x-215}px,${y-215}px)`;requestAnimationFrame(loop)};loop();document.addEventListener('mouseleave',()=>orb.classList.remove('visible'));}
  // Local light in cards
  qa('.card-light').forEach(card=>card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect();card.style.setProperty('--card-x',e.clientX-r.left);card.style.setProperty('--card-y',e.clientY-r.top)}));
  // Filters
  const filters=qa('.filter'), cards=qa('[data-category]');
  filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(b=>b.classList.remove('active'));btn.classList.add('active');const f=btn.dataset.filter;cards.forEach(c=>c.classList.toggle('hidden',f!=='all'&&c.dataset.category!==f));}));
  // Magnetic micro movement
  if(matchMedia('(pointer:fine)').matches){qa('.magnetic-button').forEach(btn=>{btn.addEventListener('pointermove',e=>{const r=btn.getBoundingClientRect();const x=(e.clientX-r.left-r.width/2)*.10,y=(e.clientY-r.top-r.height/2)*.12;btn.style.transform=`translate(${x}px,${y-2}px)`});btn.addEventListener('pointerleave',()=>btn.style.transform='');});}
  // Contact brief copy
  const form=q('#inquiry-form');
  if(form){form.addEventListener('submit',async e=>{e.preventDefault();const fd=new FormData(form);const brief=`PROJECT INQUIRY\n\nName: ${fd.get('name')}\nEmail: ${fd.get('email')}\nWebsite: ${fd.get('url')||'Not provided'}\nService: ${fd.get('service')}\nBudget: ${fd.get('budget')}\n\nProject details:\n${fd.get('message')}`;const status=q('.form-status',form);try{await navigator.clipboard.writeText(brief);status.textContent='Project brief copied. Paste it into Upwork, Fiverr or LinkedIn to send it.';status.classList.add('success');}catch(err){const ta=document.createElement('textarea');ta.value=brief;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();status.textContent='Project brief copied. Paste it into your preferred platform.';status.classList.add('success');}});}
})();
