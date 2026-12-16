/* KhedmaPro — GSAP motion layer.
   Guarded everywhere: if GSAP/ScrollTrigger fail to load, or the user
   prefers reduced motion, the CSS/IntersectionObserver fallbacks in
   script.js take over and all content remains visible. */
(function(){
  if(window.__kpGsapInit) return;
  window.__kpGsapInit = true;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = typeof window.gsap !== 'undefined';
  const hasST = hasGsap && typeof window.ScrollTrigger !== 'undefined';

  /* ---- Job card entrances (re-render safe; no ScrollTrigger per card) ---- */
  var cardIO = null;
  if('IntersectionObserver' in window){
    cardIO = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(!en.isIntersecting) return;
        var el = en.target;
        cardIO.unobserve(el);
        if(hasGsap && !reducedMotion){
          gsap.fromTo(el,{opacity:0,y:14},{opacity:1,y:0,duration:.45,delay:parseFloat(el.dataset.kpDelay||0),ease:'power2.out',clearProps:'transform,opacity'});
        }
      });
    },{threshold:.08, rootMargin:'0px 0px -4% 0px'});
  }
  window.kpObserveJobCards = function(){
    if(!cardIO) return;
    document.querySelectorAll('#grid .card').forEach(function(c,idx){
      if(!c.dataset.kpObserved){ c.dataset.kpObserved='1'; c.dataset.kpDelay=String(Math.min(idx*0.05,0.3)); cardIO.observe(c); }
    });
  };
  window.kpObserveJobCards();

  /* ---- Job card hover (image zoom, arrow nudge, gentle lift) ---- */
  if(hasGsap && !reducedMotion){
    document.addEventListener('mouseover', function(e){
      var card = e.target.closest ? e.target.closest('.card') : null;
      if(!card || card.dataset.kpHover) return;
      if(e.relatedTarget && card.contains(e.relatedTarget)) return;
      card.dataset.kpHover = '1';
      var img = card.querySelector('.card-media img');
      if(img) gsap.to(img,{scale:1.06,duration:.7,ease:'power2.out'});
      var ar = card.querySelector('.view-arrow svg');
      if(ar) gsap.to(ar,{x:2,y:-2,duration:.4,ease:'power2.out'});
      gsap.to(card,{y:-4,duration:.35,ease:'power2.out'});
    });
    document.addEventListener('mouseout', function(e){
      var card = e.target.closest ? e.target.closest('.card') : null;
      if(!card || !card.dataset.kpHover) return;
      if(e.relatedTarget && card.contains(e.relatedTarget)) return;
      delete card.dataset.kpHover;
      var img = card.querySelector('.card-media img');
      if(img) gsap.to(img,{scale:1,duration:.6,ease:'power2.out'});
      var ar = card.querySelector('.view-arrow svg');
      if(ar) gsap.to(ar,{x:0,y:0,duration:.3});
      gsap.to(card,{y:0,duration:.3,ease:'power2.out',clearProps:'transform'});
    });
  }

  /* ---- Glass button hover: sweep the sheen + raise the glow ---- */
  if(hasGsap && !reducedMotion){
    var btnSel = '.btn, .view-btn, .saved-btn';
    document.addEventListener('mouseover', function(e){
      var b = e.target.closest ? e.target.closest(btnSel) : null;
      if(!b || b.dataset.kpBtnHover) return;
      if(e.relatedTarget && b.contains(e.relatedTarget)) return;
      b.dataset.kpBtnHover = '1';
      gsap.fromTo(b, {'--glow':0, '--sheen':'-130%'}, {'--glow':1, '--sheen':'130%', duration:.65, ease:'power2.out', clearProps:'--sheen'});
      gsap.to(b, {'--glow':1, duration:.35, ease:'power2.out', overwrite:'auto'});
    });
    document.addEventListener('mouseout', function(e){
      var b = e.target.closest ? e.target.closest(btnSel) : null;
      if(!b || !b.dataset.kpBtnHover) return;
      if(e.relatedTarget && b.contains(e.relatedTarget)) return;
      delete b.dataset.kpBtnHover;
      gsap.to(b, {'--glow':0, duration:.35, ease:'power2.out', overwrite:'auto'});
    });
  }

  /* ---- Modal entrance (enhances the CSS fallback animation) ---- */
  if(hasGsap && !reducedMotion && 'MutationObserver' in window){
    document.querySelectorAll('.modal').forEach(function(m){
      new MutationObserver(function(){
        if(m.classList.contains('open')){
          var p = m.querySelector('.modal-panel');
          if(p) gsap.fromTo(p,{opacity:0,y:14},{opacity:1,y:0,duration:.28,ease:'power2.out',clearProps:'transform'});
        }
      }).observe(m,{attributes:true,attributeFilter:['class']});
    });
  }

  /* ---- Mobile filter panel expansion ---- */
  var filterBtn = document.getElementById('filterToggleBtn');
  if(filterBtn && hasGsap && !reducedMotion){
    filterBtn.addEventListener('click', function(){
      var panel = document.getElementById('filtersPanel');
      if(panel && panel.classList.contains('open')){
        gsap.fromTo(panel,{opacity:0,y:-8},{opacity:1,y:0,duration:.3,ease:'power2.out',clearProps:'transform,opacity'});
      }
    });
  }

  if(!hasGsap || reducedMotion) return;

  /* ---- Navbar entrance ---- */
  gsap.from('.site-header',{y:-14,opacity:0,duration:.55,ease:'power2.out',clearProps:'transform,opacity'});

  /* ---- Hero background reveal: cinematic zoom-out (cover stays gap-free) ---- */
  var heroImg = document.getElementById('heroBgImg');
  if(heroImg){
    gsap.fromTo(heroImg,{scale:1.08},{scale:1,duration:1.6,ease:'power2.out',clearProps:'scale'});
  }

  /* ---- Hero staggered entrance ---- */
  var heroEls = Array.prototype.slice.call(document.querySelectorAll('#home .hero-pill, #home h1, #home .hero-lead, #home .hero-ctas'));
  if(heroEls.length){
    gsap.fromTo(heroEls,{opacity:0,y:26},{opacity:1,y:0,duration:.75,ease:'power3.out',stagger:.09,delay:.05,clearProps:'transform'});
  }

  if(!hasST) return;
  gsap.registerPlugin(window.ScrollTrigger);

  /* ---- Navbar: transparent over the hero, solid beyond it ---- */
  var heroEl = document.querySelector('.hero');
  if(heroEl){
    window.__kpNavGsap = true;
    window.ScrollTrigger.create({
      trigger: heroEl, start: 'bottom 108px',
      toggleClass: {targets: '.site-header', className: 'scrolled'},
      once: false
    });
  }

  /* ---- Staggered groups (categories, steps, stats cells) ---- */
  [
    Array.prototype.slice.call(document.querySelectorAll('.cat-grid .cat-card')),
    Array.prototype.slice.call(document.querySelectorAll('.steps .step')),
    Array.prototype.slice.call(document.querySelectorAll('.stats-grid .stat'))
  ].forEach(function(group){
    if(!group.length) return;
    group.forEach(function(el){
      el.classList.add('in'); /* CSS fallback state = visible */
      gsap.set(el,{opacity:0});
    });
    window.ScrollTrigger.batch(group,{
      start:'top 90%', once:true,
      onEnter:function(els){
        gsap.fromTo(els,{opacity:0,y:22},{opacity:1,y:0,duration:.65,ease:'power3.out',stagger:.09,clearProps:'transform,opacity'});
      }
    });
  });

  /* ---- Generic section reveals ---- */
  document.querySelectorAll('.reveal:not(.in)').forEach(function(el){
    el.classList.add('in');
    gsap.fromTo(el,{opacity:0,y:24},{opacity:1,y:0,duration:.7,ease:'power3.out',clearProps:'transform,opacity',
      scrollTrigger:{trigger:el,start:'top 88%',once:true}});
  });

  /* ---- Statistics count-up (ScrollTrigger; script.js IO fallback when GSAP absent) ---- */
  window.ScrollTrigger.create({
    trigger:'#statsGrid', start:'top 88%', once:true,
    onEnter:function(){
      document.querySelectorAll('.stat-num').forEach(function(el){
        var target = Number(el.dataset.count || 0);
        var obj = {v:0};
        gsap.to(obj,{v:target,duration:1.05,ease:'power2.out',
          onUpdate:function(){ el.textContent = Math.round(obj.v); },
          onComplete:function(){ el.textContent = target; }});
      });
      window.__kpStatsDone = true;
    }
  });

  /* Safety net: if a tween is ever interrupted (throttled rAF, missed
     trigger), restore visibility instead of leaving content hidden.
     Triggers that fire later simply replay their entrance animation. */
  setTimeout(function(){
    document.querySelectorAll('.cat-grid .cat-card, .steps .step, .stats-grid .stat, .reveal').forEach(function(el){
      el.classList.add('in');
      el.style.opacity=''; el.style.transform='';
    });
    heroEls.forEach(function(el){ el.style.opacity=''; el.style.transform=''; });
    document.querySelectorAll('.stat-num').forEach(function(el){
      if(el.textContent==='0') el.textContent = el.dataset.count || '0';
    });
    if(document.querySelector('.stat-num')) window.__kpStatsDone = true;
  }, 2600);

  window.addEventListener('load', function(){ window.ScrollTrigger.refresh(); });
})();
