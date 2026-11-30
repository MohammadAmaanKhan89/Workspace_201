
    document.getElementById('f').addEventListener('submit', function (e) {
      e.preventDefault();
      var v = function (i) { return document.getElementById(i).value.trim() };
      var t = 'Hi WorkSpace 201, I am ' + v('n') + '.' + (v('p') ? ' My number: ' + v('p') + '.' : '') + ' I am interested in: ' + v('t') + '.' + (v('m') ? ' ' + v('m') : '');
      window.open('https://wa.me/923009283719?text=' + encodeURIComponent(t), '_blank', 'noopener');
    });
  