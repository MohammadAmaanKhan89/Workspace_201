
    (function () {
      var root = document.getElementById('map'); if (!root) return;
      var LAT = 24.8728329, LNG = 67.0605729, Z = 17;
      var tabs = [].slice.call(root.querySelectorAll('[data-m]'));
      var leaf = document.getElementById('lmap'), gm = document.getElementById('gmap');
      var coord = document.getElementById('mcoord'), zoomEl = document.getElementById('mzoom'), hint = root.querySelector('.mapx-hint');
      var map = null, layers = {};
      function press(m) { tabs.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-m') === m)); }); }
      function showGoogle() {
        if (!gm.getAttribute('src')) gm.setAttribute('src', gm.getAttribute('data-src'));
        gm.hidden = false; leaf.hidden = true; if (hint) hint.style.display = 'none'; press('google');
      }
      function init() {
        if (map) return true;
        if (!window.L) return false;
        try {
          var mob = L.Browser.mobile;
          map = L.map(leaf, { center: [LAT, LNG], zoom: Z, scrollWheelZoom: false, dragging: !mob, tap: false });
          layers.street = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', { maxZoom: 19, attribution: 'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, OpenStreetMap contributors' });
          layers.sat = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { maxZoom: 19, attribution: 'Tiles &copy; Esri &mdash; Esri, Maxar, Earthstar Geographics' });
          layers.dark = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', { maxZoom: 19, className: 'mapx-darktiles', attribution: 'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, OpenStreetMap contributors' });
          layers.street.addTo(map);
          var icon = L.divIcon({ className: 'mapx-pin', html: '<span></span>', iconSize: [22, 22], iconAnchor: [11, 11], popupAnchor: [0, -14] });
          L.marker([LAT, LNG], { icon: icon, title: 'WorkSpace 201' }).addTo(map)
            .bindPopup('<div class="mapx-pop"><b>WorkSpace 201</b><span>Al Tariq Rd, Block 2, P.E.C.H.S.<br>Karachi 76400, Pakistan</span><code>24.87283, 67.06057</code></div>').openPopup();
          map.on('click', function () { map.scrollWheelZoom.enable(); });
          map.on('mouseout', function () { map.scrollWheelZoom.disable(); });
          map.on('zoomend', function () { zoomEl.textContent = 'Zoom: ' + map.getZoom(); });
          map.on('moveend', function () { var c = map.getCenter(); coord.textContent = c.lat.toFixed(5) + '°, ' + c.lng.toFixed(5) + '°'; });
          if (mob) {
            /* one finger scrolls the page; two fingers move / zoom the map */
            var cont = map.getContainer(), view = cont.parentNode, ht;
            var hideHint = function () { view.className = view.className.replace(' touchhint', ''); if (hint) hint.className = hint.className.replace(' show', ''); };
            cont.addEventListener('touchstart', function (e) {
              if (e.touches.length === 1) {
                if (view.className.indexOf('touchhint') < 0) view.className += ' touchhint';
                if (hint && hint.className.indexOf('show') < 0) hint.className += ' show';
                clearTimeout(ht); ht = setTimeout(hideHint, 1500);
              } else { clearTimeout(ht); hideHint(); }
            }, { passive: true });
          }
          return true;
        } catch (e) { map = null; return false; }
      }
      function setMode(m) {
        if (m === 'google') { showGoogle(); return; }
        gm.hidden = true; leaf.hidden = false;
        if (!init()) { showGoogle(); return; }
        Object.keys(layers).forEach(function (k) { if (map.hasLayer(layers[k])) map.removeLayer(layers[k]); });
        layers[m].addTo(map); press(m);
        setTimeout(function () { map.invalidateSize(); }, 60);
        if (hint) hint.style.display = '';
      }
      tabs.forEach(function (b) { b.addEventListener('click', function () { setMode(b.getAttribute('data-m')); }); });
      setMode('street');
    })();
  