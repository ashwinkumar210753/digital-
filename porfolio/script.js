// Sticky navbar background transition
window.addEventListener('scroll', ()=>{
  document.querySelector('header').classList.toggle('scrolled', window.scrollY > 50);
  document.querySelectorAll('.section').forEach(sec=>{
    if (sec.getBoundingClientRect().top < window.innerHeight - 100){
      sec.classList.add('visible');
    }
  });
});

// Typing animation for hero keywords
const terms = ["SEO", "Social Media", "PPC", "Branding", "Content"];
let idx = 0, charIdx = 0, forward = true, target = document.getElementById('typing');
function typeEffect(){
  const current = terms[idx];
  if (forward) {
    charIdx++;
    if (charIdx > current.length) { forward = false; setTimeout(typeEffect, 800); return; }
  } else {
    charIdx--;
    if (charIdx < 0) { forward = true; idx = (idx + 1) % terms.length; setTimeout(typeEffect, 200); return; }
  }
  target.textContent = current.slice(0, charIdx);
  setTimeout(typeEffect, forward ? 200 : 100);
}
typeEffect();

// Tabs functionality
document.querySelectorAll('.tab-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const tabID = btn.dataset.tab;
    document.querySelectorAll('.tab-content').forEach(c=>c.classList.remove('active'));
    document.getElementById(tabID).classList.add('active');
  });
});

// Mailto form handling alert
function onSubmitForm(e){
  e.preventDefault();
  alert("This will open your email client to send a message.");
  return true;
}

// Scroll-to-section highlight nav (optional)
document.querySelectorAll('.nav-link').forEach(link=>{
  link.addEventListener('click', ()=>{
    document.querySelectorAll('.nav-link').forEach(l=>l.classList.remove('active'));
    link.classList.add('active');
  });
});
// case-studies.js — basic modal + keyboard accessibility
document.addEventListener('DOMContentLoaded', ()=> {
  const modal = document.getElementById('caseModal');
  const modalImg = modal.querySelector('.case-modal-img');
  const closeBtn = modal.querySelector('.case-modal-close');
  const items = document.querySelectorAll('.case-studies .case');

  function openModal(src, alt){
    modalImg.src = src;
    modalImg.alt = alt || 'Case study image';
    modal.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }
  function closeModal(){
    modal.setAttribute('aria-hidden','true');
    modalImg.src = '';
    document.body.style.overflow = '';
  }

  items.forEach(item=>{
    const img = item.getAttribute('data-img');
    const thumb = item.querySelector('.case-thumb img');
    const alt = thumb ? thumb.alt : 'Case image';
    item.addEventListener('click', ()=> openModal(img, alt));
    // keyboard support
    item.addEventListener('keydown', e=>{
      if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(img, alt); }
    });
  });

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', e=>{
    if(e.target === modal) closeModal();
  });
  document.addEventListener('keydown', e=>{
    if(e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') closeModal();
  });
});
