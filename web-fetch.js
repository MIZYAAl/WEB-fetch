// ── NAV SCROLL ──
window.addEventListener('scroll',()=>{
  document.getElementById('navbar').classList.toggle('scrolled',window.scrollY>40);
});

// ── MOBILE NAV ──
function toggleMobileNav(){
  document.getElementById('mobileNav').classList.toggle('open');
}

// ── PAGE ROUTING ──
function showHome(hash){
  document.getElementById('mainSite').style.display='block';
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  window.scrollTo({top:0,behavior:'instant'});
  if(hash){
    setTimeout(()=>{
      const el=document.querySelector(hash);
      if(el)el.scrollIntoView({behavior:'smooth'});
    },50);
  }
}

function showPage(id){
  document.getElementById('mainSite').style.display='none';
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  const page=document.getElementById('page-'+id);
  if(page){page.classList.add('active');}
  window.scrollTo({top:0,behavior:'instant'});
}

// ── SCROLL REVEAL ──
const observer=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible')}});
},{threshold:0.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

// ── RESEARCH TAG FILTER ──
document.querySelectorAll('.rtag').forEach(tag=>{
  tag.addEventListener('click',()=>{
    document.querySelectorAll('.rtag').forEach(t=>t.classList.remove('active'));
    tag.classList.add('active');
  });
});

// ── CONTACT FORM ──
function handleFormSubmit(){
  const name=document.getElementById('fname').value.trim();
  const email=document.getElementById('femail').value.trim();
  const msg=document.getElementById('fmsg').value.trim();
  if(!name||!email||!msg){showToast('Please fill in all fields.');return;}
  showToast('Message sent! We\'ll be in touch soon.');
  document.getElementById('fname').value='';
  document.getElementById('femail').value='';
  document.getElementById('fmsg').value='';
}

function showToast(msg){
  const t=document.getElementById('toast');
  t.textContent=msg;
  t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'),3200);
}
