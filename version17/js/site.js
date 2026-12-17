(function () {
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.menu-toggle');
  var links = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 24); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.querySelector('.label').textContent = open ? 'Close' : 'Menu';
  }
  toggle.addEventListener('click', function () { setMenu(!document.body.classList.contains('menu-open')); });
  links.forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  if ('IntersectionObserver' in window) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          links.forEach(function (a) { a.classList.remove('active'); });
          map[en.target.id].classList.add('active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
    var rev = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); rev.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { rev.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }
  document.querySelectorAll('[data-id]').forEach(function (v) {
    var id = v.getAttribute('data-id');
    v.style.backgroundImage = 'url(https://i.ytimg.com/vi/' + id + '/hqdefault.jpg)';
    function play() {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
      f.title = 'YouTube video'; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true;
      v.innerHTML = ''; v.appendChild(f); v.classList.add('playing'); v.removeAttribute('role'); v.removeAttribute('tabindex');
    }
    v.addEventListener('click', play, { once: true });
    v.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(); } });
  });
})();

(function(){
  var story=document.querySelector('.story'), stage=document.querySelector('.stage'), header=document.querySelector('.site-header');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function clamp(x){return x<0?0:x>1?1:x}
  function seg(p,a,b){return clamp((p-a)/(b-a))}
  function tick(){
    var r=story.getBoundingClientRect(), total=story.offsetHeight-window.innerHeight;
    var p=reduce?1:clamp(-r.top/total);
    var z=1-seg(p,.05,.85); z=z*z*(3-2*z);
    stage.style.setProperty('--z',(1+1.7*z).toFixed(4));
    stage.style.setProperty('--o1',(1-seg(p,.12,.3)).toFixed(3));
    stage.style.setProperty('--o2',(seg(p,.32,.45)*(1-seg(p,.66,.78))).toFixed(3));
    stage.style.setProperty('--o3',seg(p,.82,.95).toFixed(3));
    header.classList.toggle("light",r.bottom<70); document.querySelector(".b2").classList.toggle("on",p>.36&&p<.72);
  }
  if(reduce){story.classList.add('still');}
  window.addEventListener('scroll',tick,{passive:true}); window.addEventListener('resize',tick); tick();
})();
