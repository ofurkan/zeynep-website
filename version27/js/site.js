(function () {
  var header = document.querySelector('.site-header');
  var toggle = header.querySelector('.menu-toggle');
  var links = Array.prototype.slice.call(header.querySelectorAll('.nav-list a'));

  // Solid header once the page is scrolled past the top of the hero
  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Phone menu
  function setOpen(open) {
    header.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.textContent = open ? 'Close' : 'Menu';
    document.body.style.overflow = open ? 'hidden' : '';
  }
  toggle.addEventListener('click', function () { setOpen(!header.classList.contains('menu-open')); });
  links.forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });

  // Highlight the section being read
  if ('IntersectionObserver' in window) {
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && byId[e.target.id]) {
          links.forEach(function (a) { a.classList.remove('active'); });
          byId[e.target.id].classList.add('active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(byId).forEach(function (id) { var el = document.getElementById(id); if (el) spy.observe(el); });

    var rev = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); rev.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { rev.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  // Videos load from YouTube only when clicked (faster page, no tracking before play)
  document.querySelectorAll('.video[data-id]').forEach(function (btn) {
    var id = btn.getAttribute('data-id');
    btn.style.backgroundImage = 'url(https://i.ytimg.com/vi/' + id + '/hqdefault.jpg)';
    function play() {
      if (btn.querySelector('iframe')) return;
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1';
      f.title = btn.getAttribute('aria-label') || 'Video';
      f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      f.allowFullscreen = true;
      btn.appendChild(f);
    }
    btn.addEventListener('click', play);
    btn.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(); } });
  });
})();

(function(){
  var d=document.querySelector('.udial'); if(!d) return;
  var ids=['about','research','performance','publications','videos','contact'], lab=d.querySelector('.ulab');
  var beats=[].slice.call(d.querySelectorAll('.beat'));
  function tick(){
    var h=document.documentElement.scrollHeight-innerHeight, p=h>0?scrollY/h:0;
    d.style.setProperty('--p',(p*100).toFixed(2)); d.classList.toggle('show',scrollY>innerHeight*.6);
    var cur=-1; ids.forEach(function(id,i){ var s=document.getElementById(id); if(s&&s.getBoundingClientRect().top<innerHeight*.5) cur=i; });
    beats.forEach(function(b,i){ b.classList.toggle('on',i<cur); b.classList.toggle('cur',i===cur); });
    lab.textContent=cur>=0?['I','II','III','IV','V','VI'][cur]:'';
  }
  addEventListener('scroll',tick,{passive:true}); addEventListener('resize',tick); tick();
})();