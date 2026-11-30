
    (function () {
      var rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      /* room explorer */
      var btns = [].slice.call(document.querySelectorAll('#rooms button')), v1 = document.getElementById('v1'), v2 = document.getElementById('v2'), vn = document.getElementById('vn'), cap = document.getElementById('cap'), flip = 0;
      v1.src = IMG(btns[0].dataset.img);
      function show(b) {
        btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b) });
        cap.textContent = b.dataset.cap;
        if (b.dataset.noimg) { v1.classList.remove('on'); v2.classList.remove('on'); vn.classList.remove('on'); return }
        if (b.dataset.num) { v1.classList.remove('on'); v2.classList.remove('on'); vn.innerHTML = b.dataset.num + '<span>seats</span>'; vn.classList.add('on'); return }
        vn.classList.remove('on');
        var a = flip ? v2 : v1, o = flip ? v1 : v2; flip = !flip; a.src = IMG(b.dataset.img); a.classList.add('on'); o.classList.remove('on');
      }
      btns.forEach(function (b) { b.addEventListener('click', function () { show(b) }); b.addEventListener('mouseenter', function () { if (matchMedia('(hover:hover)').matches) show(b) }); b.addEventListener('focus', function () { show(b) }) });
      /* facility hover image + cursor */
      var fl = document.getElementById('fl'), fo = document.getElementById('float'), cur = document.querySelector('.cur');
      var fx = gsap.quickTo(fo, 'x', { duration: .5, ease: 'power3' }), fy = gsap.quickTo(fo, 'y', { duration: .5, ease: 'power3' });
      var cx = gsap.quickTo(cur, 'x', { duration: .15 }), cy = gsap.quickTo(cur, 'y', { duration: .15 });
      addEventListener('mousemove', function (e) { cur.style.opacity = 1; cx(e.clientX - 7); cy(e.clientY - 7); fx(e.clientX + 30); fy(e.clientY - 120) });
      fl.querySelectorAll('li').forEach(function (li) {
        li.addEventListener('mouseenter', function () { if (li.dataset.img) { fo.src = IMG(li.dataset.img); fo.style.transform = ''; fo.classList.add('on'); fo.style.scale = 1 } else fo.classList.remove('on') });
        li.addEventListener('mouseleave', function () { fo.classList.remove('on') });
      });
      document.querySelectorAll('a,button').forEach(function (el) { el.addEventListener('mouseenter', function () { cur.classList.add('h') }); el.addEventListener('mouseleave', function () { cur.classList.remove('h') }) });
      if (rm) return;
      gsap.registerPlugin(ScrollTrigger);
      gsap.from('.stats div', { y: 30, opacity: 0, duration: .8, stagger: .1, scrollTrigger: { trigger: '.stats', start: 'top 90%' } });
      gsap.from('.loc .card', { y: 30, opacity: 0, duration: .8, stagger: .1, scrollTrigger: { trigger: '.loc .cards', start: 'top 90%' } });
      /* single orchestrated hero moment */
      var tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.from('.hero .bg', { clipPath: 'inset(18% 18% 18% 18%)', duration: 1.6, ease: 'power3.inOut' })
        .from('.hero h1 .ln>span', { yPercent: 110, duration: 1.1, stagger: .12 }, '-=.7')
        .from('.fade', { opacity: 0, y: 20, duration: .8, stagger: .1 }, '-=.5');
      gsap.to('.hero .bg img', { yPercent: -8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      /* intro headline + masked image */
      gsap.from('.intro h2 .ln>span', { yPercent: 110, duration: 1, stagger: .1, ease: 'power4.out', scrollTrigger: { trigger: '.intro h2', start: 'top 80%' } });
      gsap.from('.intro .pic', { clipPath: 'inset(0 100% 0 0)', duration: 1.4, ease: 'power3.inOut', scrollTrigger: { trigger: '.intro .pic', start: 'top 80%' } });
      gsap.to('.intro .pic img', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '.intro .pic', scrub: true } });
      /* play parallax */
      gsap.to('.play .bg img', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.play', scrub: true } });
      gsap.from('.play h2', { y: 60, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.play h2', start: 'top 80%' } });
      /* pricing cards rise from different depths */
      gsap.from('.pl .a', { y: 80, opacity: 0, duration: 1, scrollTrigger: { trigger: '.pl', start: 'top 80%' } });
      gsap.from('.pl .b', { y: 140, opacity: 0, duration: 1.1, delay: .15, scrollTrigger: { trigger: '.pl', start: 'top 80%' } });
      /* location rings */
      gsap.to('.loc svg', { rotate: 90, ease: 'none', scrollTrigger: { trigger: '.loc', scrub: true } });
    })();
  