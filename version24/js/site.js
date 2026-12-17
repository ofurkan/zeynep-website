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
  var st=document.querySelector('.stage'); if(!st) return;
  var secs=[document.querySelector('.hero')].concat(['about','research','performance','publications','videos','contact'].map(function(i){return document.getElementById(i)}));
  var names=['Introduction','About','Research','Performance','Publications','Videos','Contact'], rn=['','I','II','III','IV','V','VI'];
  var layers=st.querySelectorAll('.layer'), ring=st.querySelector('.stage-ring');
  function set(i){ st.setAttribute('data-a',i); layers.forEach(function(l){ l.classList.toggle('on', +l.getAttribute('data-i')===i); });
    ring.style.setProperty('--rot',(i*63.5)+'deg'); st.querySelector('.sn').textContent=rn[i]; st.querySelector('.st').textContent=names[i]; }
  set(0);
  if('IntersectionObserver' in window){ var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting) set(secs.indexOf(e.target)); }); },{rootMargin:'-45% 0px -50% 0px'}); secs.forEach(function(s){ if(s) io.observe(s); }); }
})();