// Fondo del hero: globo de puntos en Three.js (build clásico por CDN, sin bundler).
// Ver comentario junto al <script> en index.html sobre por qué no es un ES module.
//
// Nota: se evaluó usar la librería "cobe" para el look de mapamundi de puntos,
// pero cobe solo se distribuye como ES module (no tiene build UMD/clásico por
// CDN) — usarla rompería la carga por doble clic en index.html (file://), que
// es un requisito del proyecto. En su lugar, este globo en Three.js reutiliza
// únicamente el dato estático que cobe usa para dibujar los continentes (una
// imagen de 256×128 con la máscara de tierra/mar, MIT license, sin ejecutar
// ni depender de ningún código de esa librería) para generar los puntos del
// mapa nosotros mismos, y agrega marcadores + arcos de conexión Miami/Tampa ⇄
// La Habana.
function initHeroGlobe() {
  var canvas = document.getElementById("hero-globe");
  var visual = canvas ? canvas.closest(".hero__visual") : null;
  var labelEls = [];

  if (!canvas || !visual || typeof THREE === "undefined" || !window.WebGLRenderingContext) return;

  try {
    setup(canvas, visual);
  } catch (err) {
    canvas.remove();
    labelEls.forEach(function (el) { el.remove(); });
  }

  function setup(canvas, visual) {
    var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var turquoise = 0x2bb8ad;
    var turquoiseLight = 0x4fd1c5;
    var gold = 0xe4c874;
    var GLOBE_RADIUS = 1.35;

    // Miami, Tampa y La Habana están muy cerca entre sí geográficamente, así que
    // sus etiquetas se superpondrían en pantalla si se posicionaran exactamente
    // sobre cada marcador. offsetX/offsetY las abre en abanico para que se lean
    // por separado cuando las tres son visibles a la vez.
    var CITIES = {
      havana: { lat: 23.1136, lon: -82.3666, label: "La Habana, Cuba", color: gold, primary: true, offsetX: 0, offsetY: 30 },
      miami: { lat: 25.7617, lon: -80.1918, label: "Miami, EE. UU.", color: turquoiseLight, offsetX: -62, offsetY: -30 },
      tampa: { lat: 27.9506, lon: -82.4572, label: "Tampa, EE. UU.", color: turquoiseLight, offsetX: 58, offsetY: -46 },
    };

    var ROUTES = [
      { from: "miami", to: "havana" },
      { from: "tampa", to: "havana" },
    ];

    // Máscara de tierra/mar de 256×128 (dato estático de la librería MIT "cobe").
    var WORLD_MASK_URI =
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAACAAQAAAADMzoqnAAAAAXNSR0IArs4c6QAABA5JREFUeNrV179uHEUAx/Hf3JpbF+E2VASBsmVKTBcpKJs3SMEDcDwBiVJAAewYEBUivIHT0uUBIt0YCovKD0CRjUC4QfHYh8hYXu+P25vZ2Zm9c66gMd/GJ/tz82d3bk8GN4SrByYF2366FNTACIAkivVAAazQdnf3MvAlbNUQfOPAdQDvSAimMWhwy4I2g4SU+Kp04ISLpPBAKLxPyic3O/CCi+Y7rUJbiodcpDOFY7CgxCEXmdYD2EYK2s5lApOx5pEDDYCUwM1XdJUwBV11QQMg59kePSCaPAASQMEL2hwo6TJFgxpg+TgC2ymXPbuvc40awr3D1QCFfbH9kcoqAOkZozpQo0aqAGQRKCog/+tjkgbNFEtg2FffBvBGlSxHoAaAa1u6X4PBAwDiR8FFsrQgeUhfJTSALaB9jy5NCybJPn1SVFiWk7ywN+KzhH1aKAuydhGkbEF4lWohLXDXavlyFgHY7LBnLRdlAP6BS5Cc8RfVDXbkwN/oIvmY+6obbNeBP0JwTuMGu9gTzy1Q4RS/cWpfzszeYwd+CAFrtBW/Hur0gLbJGlD+/OjVwe/drfBxkbbg63dndEDfiEBlAd7ac0BPe1D6Jd8dfbLH+RI0OzseFB5s01/M+gMdAeluLOCAuaUA9Lezo/vSgXoCX9rtEiXnp7Q1W/CNyWcd8DXoS6jH/YZ5vAJEWY2dXFQe2TUgaFaNejCzJ98g6HnlVrsE58sDcYqg+9XY75fPqdoh/kRQWiXKg8MWlJQxUFMPjqnyujhFBE7UxIMjyszk0QwQlFsezImsyvUYYYVED2pk6m0Tg8T04Fwjk2kdAwSACqlM6gRRt3vQYAFGX0Ah7Ebx1H+MDRI5ui0QldH4j7FGcm90XdxD2Jg1AOEAVAKhEFXSn4cKUELurIAKwJ3MArypPscQaLhJFICJ0ohjDySAdH8AhDtCiTuMycH8CXzhH9jUACAO5uMhoAwA5i+T6WAKmmAqnLy80wxHqIPFYpqCwxGaYLt4Dyievg5kEoVEUAhs6pqKgFtDQYOuaXypaWKQfIuwwoGSZgfLsu/XAtI8cGN+h7Cc1A5oLOMhwlIPXuhu48AIvsSBkvtV9wsJRKCyYLfq5lTrQMFd1a262oqBck9K1V0YjQg0iEYYgpS1A9GlXQV5cykwm4A7BzVsxQqo7E+zCegO7Ma7yKgsuOcfKbMBwLC8wvVNYDsANYalEpOAa6zpWjTeMKGwEwC1CiQewJc5EKfgy7GmRAZA4vUVGwE2dPM/g0xuAInE/yG5aZ8ISxWGfYigUVbdyBElTHh2uCwGdfCkOLGgQVBh3Ewp+/QK4CDlR5Ws/Zf7yhCf8pH7vinWAvoVCQ6zz0NX5V/6GkAVV+2/5qsJ/gU8bsxpM8IeAQAAAABJRU5ErkJggg==";

    function latLonToVector3(lat, lon, radius) {
      var phi = ((90 - lat) * Math.PI) / 180;
      var theta = ((lon + 180) * Math.PI) / 180;
      return new THREE.Vector3(
        -radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta)
      );
    }

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(50, 1, 0.1, 10);
    camera.position.z = 3.4;

    var renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    var globe = new THREE.Group();
    scene.add(globe);

    // Esfera invisible que solo escribe profundidad: oculta puntos, marcadores
    // y arcos que quedan del lado opuesto del globo, sin necesidad de calcular
    // visibilidad a mano para cada punto del mapa.
    var occluder = new THREE.Mesh(
      new THREE.SphereGeometry(GLOBE_RADIUS * 0.995, 48, 48),
      new THREE.MeshBasicMaterial({ colorWrite: false })
    );
    globe.add(occluder);

    var innerGlow = new THREE.Mesh(
      new THREE.SphereGeometry(1.32, 32, 32),
      new THREE.MeshBasicMaterial({ color: turquoise, transparent: true, opacity: 0.06, depthWrite: false })
    );
    scene.add(innerGlow);

    function createDotTexture() {
      var size = 32;
      var c = document.createElement("canvas");
      c.width = c.height = size;
      var ctx = c.getContext("2d");
      var gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      gradient.addColorStop(0, "rgba(255,255,255,1)");
      gradient.addColorStop(0.7, "rgba(255,255,255,1)");
      gradient.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, size, size);
      return new THREE.CanvasTexture(c);
    }

    function buildDotMatrix(isLand) {
      var N = 9000;
      var goldenAngle = Math.PI * (3 - Math.sqrt(5));
      var positions = [];

      for (var i = 0; i < N; i++) {
        var y = 1 - (2 * (i + 0.5)) / N;
        var lat = (Math.asin(y) * 180) / Math.PI;
        var lonRad = (goldenAngle * i) % (2 * Math.PI);
        var lon = ((lonRad * 180) / Math.PI) % 360;
        if (lon > 180) lon -= 360;

        if (!isLand(lat, lon)) continue;

        var p = latLonToVector3(lat, lon, GLOBE_RADIUS);
        positions.push(p.x, p.y, p.z);
      }

      var geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));

      var material = new THREE.PointsMaterial({
        size: 0.045,
        map: createDotTexture(),
        color: turquoise,
        transparent: true,
        opacity: 0.85,
        sizeAttenuation: true,
        depthWrite: false,
      });

      globe.add(new THREE.Points(geometry, material));
    }

    // ---- Marcadores de ciudad ----
    var markers = [];

    Object.keys(CITIES).forEach(function (key) {
      var city = CITIES[key];
      var size = city.primary ? 0.03 : 0.024;
      var pos = latLonToVector3(city.lat, city.lon, GLOBE_RADIUS + 0.012);

      var dot = new THREE.Mesh(
        new THREE.SphereGeometry(size, 16, 16),
        new THREE.MeshBasicMaterial({ color: city.color })
      );
      dot.position.copy(pos);
      globe.add(dot);

      var halo = new THREE.Mesh(
        new THREE.SphereGeometry(size, 16, 16),
        new THREE.MeshBasicMaterial({ color: city.color, transparent: true, opacity: 0.35, depthWrite: false })
      );
      halo.position.copy(pos);
      globe.add(halo);

      var label = document.createElement("div");
      label.className = "hero-globe-label" + (city.primary ? "" : " hero-globe-label--secondary");
      label.textContent = city.label;
      label.setAttribute("aria-hidden", "true");
      visual.appendChild(label);
      labelEls.push(label);

      markers.push({
        dot: dot,
        halo: halo,
        label: label,
        offsetX: city.offsetX || 0,
        offsetY: city.offsetY || 0,
        worldPos: new THREE.Vector3(),
      });
    });

    // ---- Arcos de conexión Miami/Tampa ⇄ La Habana, con pulso viajero ----
    var arcPulses = [];

    ROUTES.forEach(function (route, index) {
      var from = CITIES[route.from];
      var to = CITIES[route.to];
      var start = latLonToVector3(from.lat, from.lon, GLOBE_RADIUS + 0.01);
      var end = latLonToVector3(to.lat, to.lon, GLOBE_RADIUS + 0.01);
      var mid = start
        .clone()
        .add(end)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(GLOBE_RADIUS + 0.32);

      var curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      var geometry = new THREE.BufferGeometry().setFromPoints(curve.getPoints(48));
      var line = new THREE.Line(geometry, new THREE.LineBasicMaterial({ color: gold, transparent: true, opacity: 0.45 }));
      globe.add(line);

      var pulse = new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 12), new THREE.MeshBasicMaterial({ color: gold }));
      globe.add(pulse);
      pulse.position.copy(curve.getPoint(0));

      arcPulses.push({ curve: curve, pulse: pulse, duration: 3200 + index * 900, offset: index * 1600 });
    });

    var cameraDirection = new THREE.Vector3();

    function updateMarkerLabels() {
      var width = visual.clientWidth;
      var height = visual.clientHeight;
      if (!width || !height) return;

      cameraDirection.copy(camera.position).normalize();

      markers.forEach(function (marker) {
        marker.dot.getWorldPosition(marker.worldPos);
        var facing = marker.worldPos.clone().normalize().dot(cameraDirection);
        var isFacingCamera = facing > 0.15;

        if (isFacingCamera) {
          var projected = marker.worldPos.clone().project(camera);
          var screenX = (projected.x * 0.5 + 0.5) * width + marker.offsetX;
          var screenY = (-(projected.y * 0.5) + 0.5) * height + marker.offsetY;
          marker.label.style.left = screenX + "px";
          marker.label.style.top = screenY + "px";
        }
        marker.label.classList.toggle("is-visible", isFacingCamera);
      });
    }

    function resize() {
      var width = visual.clientWidth;
      var height = visual.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }

    var isVisible = true;
    var isPageVisible = !document.hidden;

    function animate() {
      requestAnimationFrame(animate);
      if (!isVisible || !isPageVisible) return;

      if (!prefersReducedMotion) {
        globe.rotation.y += 0.0018;
        globe.rotation.x += 0.0006;

        // Halo tipo "radar" en cada marcador: crece y se desvanece en bucle.
        var haloT = (Date.now() % 1500) / 1500;
        markers.forEach(function (marker) {
          marker.halo.scale.setScalar(1 + haloT * 1.2);
          marker.halo.material.opacity = 0.4 * (1 - haloT);
        });

        // Pulso viajero a lo largo de cada arco de conexión.
        arcPulses.forEach(function (arc) {
          var t = ((Date.now() + arc.offset) % arc.duration) / arc.duration;
          arc.pulse.position.copy(arc.curve.getPoint(t));
        });
      }

      renderer.render(scene, camera);
      updateMarkerLabels();
    }

    function ready() {
      resize();
      window.addEventListener("resize", resize);

      var observer = new IntersectionObserver(
        function (entries) { isVisible = entries[0].isIntersecting; },
        { threshold: 0 }
      );
      observer.observe(visual);

      document.addEventListener("visibilitychange", function () {
        isPageVisible = !document.hidden;
      });

      animate();
      setTimeout(function () { canvas.style.opacity = "1"; });
    }

    var maskImage = new Image();
    maskImage.onload = function () {
      var maskCanvas = document.createElement("canvas");
      maskCanvas.width = maskImage.width;
      maskCanvas.height = maskImage.height;
      var maskCtx = maskCanvas.getContext("2d");
      maskCtx.drawImage(maskImage, 0, 0);
      var maskData = maskCtx.getImageData(0, 0, maskImage.width, maskImage.height).data;

      function isLand(lat, lon) {
        var px = Math.min(maskImage.width - 1, Math.max(0, Math.floor(((lon + 180) / 360) * maskImage.width)));
        var py = Math.min(maskImage.height - 1, Math.max(0, Math.floor(((90 - lat) / 180) * maskImage.height)));
        var idx = (py * maskImage.width + px) * 4;
        return maskData[idx] > 128;
      }

      buildDotMatrix(isLand);
      ready();
    };
    maskImage.onerror = function () {
      // Si por algún motivo el navegador no puede decodificar la imagen embebida,
      // igual mostramos el globo con marcadores y arcos, solo sin el mapamundi de puntos.
      ready();
    };
    maskImage.src = WORLD_MASK_URI;
  }
}

initHeroGlobe();
