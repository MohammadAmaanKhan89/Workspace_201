
    (function () {
      var nav = document.querySelector('nav'), pb = document.getElementById('progress');
      var rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      function f() {
        var h = document.documentElement.scrollHeight - innerHeight, y = window.scrollY || 0;
        nav.classList.toggle('solid', y > 60);
        if (!rm && pb) pb.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
      }
      addEventListener('scroll', f, { passive: true }); addEventListener('resize', f); f();
    })();
  