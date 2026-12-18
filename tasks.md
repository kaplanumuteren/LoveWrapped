Yılın "İlk"leri Şeridi: İlk kahve, ilk kavga/barışma, ilk foto, ilk tatil — yatay kayan minik etiketler.
Story Kartını biraz geliştirelim "Çift Modu": Finaldeki 9:16 özette hem İstatistik Modu (gün, mesaj, şarkı) hem Fotoğraf Modu (tek kare + tarih) arasında geçiş. Ya da baska bisi story atmalık paylaş butonu olabilir basınca direlt seçili story kartını paylaşır , paylaşılacak hali önizlemeli olur sayfada vs 

​Tek Tıkla Kopyalanan "Müşteri Formu": Sipariş sonrası müşteriye atacağın kısa form görsel metinler şifre sohbet analizi vs
​URL + Şifre Sistemi: Her çift için ayrı repo yerine tek bir LoveWrapped şablonu + JSON/veri katmanı (veya URL parametresi/veritabanı ile PIN kontrolü).


Url sistemi de şöyle olabilir

lovewrapped.webiz.tr/umutbuket
lovewrapped.webiz.tr/umutbuket/config gibi

Ve 

<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Ghibli 3D Uçan Fenerler (Sky Lanterns)</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Quicksand:wght@400;500;600;700&display=swap');

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
      user-select: none;
    }

    body {
      overflow: hidden;
      background: #0d1326;
      font-family: 'Quicksand', sans-serif;
      color: #fff6e5;
    }

    #canvas-container {
      position: fixed;
      inset: 0;
      width: 100vw;
      height: 100vh;
      cursor: grab;
    }

    #canvas-container:active {
      cursor: grabbing;
    }

    /* Üst Başlık */
    .title-card {
      position: fixed;
      top: 20px;
      left: 24px;
      pointer-events: none;
      text-shadow: 0 2px 12px rgba(0, 0, 0, 0.55);
      z-index: 10;
    }

    .title-card h1 {
      font-size: 1.55rem;
      font-weight: 700;
      letter-spacing: 0.5px;
      color: #ffe8b6;
    }

    .title-card p {
      font-size: 0.85rem;
      color: rgba(255, 240, 210, 0.82);
      margin-top: 2px;
    }

    /* Sağ Üst Ayarlar Paneli */
    .settings-panel {
      position: fixed;
      top: 20px;
      right: 24px;
      width: 240px;
      background: rgba(18, 25, 48, 0.62);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 224, 150, 0.25);
      border-radius: 18px;
      padding: 16px;
      z-index: 20;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
      transition: transform 0.3s ease;
    }

    .settings-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
      font-weight: 700;
      font-size: 0.92rem;
      color: #ffd98a;
    }

    .control-group {
      margin-bottom: 12px;
    }

    .control-group:last-child {
      margin-bottom: 0;
    }

    .control-label {
      display: flex;
      justify-content: space-between;
      font-size: 0.78rem;
      margin-bottom: 5px;
      color: rgba(255, 245, 225, 0.9);
    }

    input[type="range"] {
      width: 100%;
      accent-color: #ffae42;
      cursor: pointer;
    }

    .toggle-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.8rem;
      margin-top: 8px;
    }

    .btn-small {
      background: rgba(255, 194, 88, 0.2);
      border: 1px solid rgba(255, 210, 120, 0.4);
      color: #ffe8b6;
      padding: 5px 10px;
      border-radius: 10px;
      font-size: 0.76rem;
      font-family: inherit;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .btn-small:hover {
      background: rgba(255, 194, 88, 0.38);
    }

    .btn-small.active {
      background: #ffae42;
      color: #1a150e;
      border-color: #ffcf70;
    }

    /* Alt Dilek Çubuğu */
    .wish-bar {
      position: fixed;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      gap: 10px;
      align-items: center;
      background: rgba(18, 25, 48, 0.68);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border: 1px solid rgba(255, 220, 145, 0.3);
      padding: 10px 14px;
      border-radius: 999px;
      box-shadow: 0 12px 35px rgba(0, 0, 0, 0.45);
      z-index: 20;
      width: min(92vw, 480px);
    }

    .wish-bar input {
      flex: 1;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 230, 175, 0.22);
      border-radius: 999px;
      padding: 10px 16px;
      color: #fff6e5;
      font-family: inherit;
      font-size: 0.9rem;
      outline: none;
      transition: border-color 0.2s ease;
    }

    .wish-bar input::placeholder {
      color: rgba(255, 235, 200, 0.55);
    }

    .wish-bar input:focus {
      border-color: #ffbe55;
    }

    .wish-bar button {
      background: linear-gradient(135deg, #ffba52, #ff7e33);
      border: none;
      border-radius: 999px;
      padding: 10px 20px;
      color: #241304;
      font-family: inherit;
      font-weight: 700;
      font-size: 0.88rem;
      cursor: pointer;
      white-space: nowrap;
      box-shadow: 0 4px 16px rgba(255, 140, 45, 0.45);
      transition: transform 0.15s ease, box-shadow 0.2s ease;
    }

    .wish-bar button:hover {
      transform: translateY(-1px);
      box-shadow: 0 6px 22px rgba(255, 140, 45, 0.65);
    }

    .wish-bar button:active {
      transform: scale(0.97);
    }

    /* Dilek Tooltip */
    #tooltip {
      position: fixed;
      pointer-events: none;
      background: rgba(20, 26, 48, 0.88);
      border: 1px solid rgba(255, 214, 128, 0.55);
      color: #fff4d9;
      padding: 8px 14px;
      border-radius: 12px;
      font-size: 0.84rem;
      max-width: 240px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
      opacity: 0;
      transform: translate(-50%, -125%);
      transition: opacity 0.2s ease;
      z-index: 30;
    }
  </style>
</head>
<body>

  <div id="canvas-container"></div>

  <div class="title-card">
    <h1>Gökyüzü Fenerleri</h1>
    <p>Gökyüzüne dokunarak veya aşağıdan dilek yazarak fener bırakın</p>
  </div>

  <div class="settings-panel">
    <div class="settings-header">
      <span>Sahne Ayarları</span>
    </div>

    <div class="control-group">
      <div class="control-label">
        <span>Rüzgar Hızı</span>
        <span id="windVal">1.0x</span>
      </div>
      <input type="range" id="windSlider" min="0" max="2.5" step="0.1" value="1.0" />
    </div>

    <div class="control-group">
      <div class="control-label">
        <span>Fener Sayısı</span>
        <span id="countVal">45</span>
      </div>
      <input type="range" id="countSlider" min="15" max="120" step="5" value="45" />
    </div>

    <div class="toggle-row">
      <span>Kamera Hareketi</span>
      <button id="orbitBtn" class="btn-small active">Açık</button>
    </div>

    <div class="toggle-row">
      <span>Gökyüzü Modu</span>
      <button id="skyBtn" class="btn-small">Alacakaranlık</button>
    </div>
  </div>

  <div class="wish-bar">
    <input type="text" id="wishInput" placeholder="Bir dilek tut..." maxlength="60" />
    <button id="releaseBtn">Fener Bırak</button>
  </div>

  <div id="tooltip"></div>

  <!-- Three.js CDN -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>

  <script>
    // --- Temel Değişkenler ---
    let scene, camera, renderer;
    let lanterns = [];
    let clouds = [];
    let starField, moonMesh, waterMesh;
    let ambientLight, moonLight;
    let clock = new THREE.Clock();

    const params = {
      windSpeed: 1.0,
      targetCount: 45,
      autoOrbit: true,
      nightMode: false
    };

    const defaultWishes = [
      "Huzur ve sağlık dolu günler",
      "Rüzgar hep iyilik getirsin",
      "Hayallerimiz gerçek olsun",
      "Sevdiklerimle nice anılara",
      "Gökyüzü kadar özgür bir kalp",
      "Yeni başlangıçlara merhaba",
      "Umut hiç sönmesin",
      "Sessiz bir gecede yıldızlar gibi"
    ];

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    const tooltip = document.getElementById('tooltip');

    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;
    let camAngle = 0;
    let camPitch = 0.14;
    let camDistance = 38;

    init();
    animate();

    function init() {
      const container = document.getElementById('canvas-container');

      scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x1f2544, 0.011);

      camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 300);
      updateCameraPosition();

      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      container.appendChild(renderer.domElement);

      // Işıklar
      ambientLight = new THREE.HemisphereLight(0x7c90d6, 0x2c2438, 0.9);
      scene.add(ambientLight);

      moonLight = new THREE.DirectionalLight(0xffefd1, 1.1);
      moonLight.position.set(-25, 35, -35);
      scene.add(moonLight);

      createSkyBackdrop();
      createStars();
      createMoon();
      createClouds();
      createHillsAndVillage();
      createLake();

      // Başlangıç fenerlerini oluştur
      for (let i = 0; i < params.targetCount; i++) {
        const wish = defaultWishes[i % defaultWishes.length];
        createLantern(
          (Math.random() - 0.5) * 60,
          Math.random() * 26 + 2,
          (Math.random() - 0.5) * 45 - 8,
          wish
        );
      }

      setupEvents();
    }

    // --- Ghibli Tarzı Gradyan Gökyüzü ---
    function createSkyBackdrop() {
      const skyGeo = new THREE.SphereGeometry(140, 32, 24);
      const canvas = document.createElement('canvas');
      canvas.width = 32;
      canvas.height = 512;
      const ctx = canvas.getContext('2d');

      const tex = new THREE.CanvasTexture(canvas);
      const skyMat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false });
      const skyMesh = new THREE.Mesh(skyGeo, skyMat);
      skyMesh.name = 'skyDome';
      scene.add(skyMesh);

      updateSkyGradient(false);
    }

    function updateSkyGradient(isNight) {
      const skyMesh = scene.getObjectByName('skyDome');
      const tex = skyMesh.material.map;
      const ctx = tex.image.getContext('2d');
      const grad = ctx.createLinearGradient(0, 0, 0, 512);

      if (isNight) {
        grad.addColorStop(0.0, '#070b1a');
        grad.addColorStop(0.45, '#101833');
        grad.addColorStop(0.75, '#1a2448');
        grad.addColorStop(1.0, '#0d1226');
        scene.fog.color.setHex(0x101833);
        ambientLight.intensity = 0.55;
      } else {
        grad.addColorStop(0.0, '#121836');
        grad.addColorStop(0.35, '#2b3263');
        grad.addColorStop(0.62, '#6a4f7d');
        grad.addColorStop(0.78, '#c97b6d');
        grad.addColorStop(0.92, '#282542');
        grad.addColorStop(1.0, '#14172b');
        scene.fog.color.setHex(0x2b294d);
        ambientLight.intensity = 0.95;
      }

      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 32, 512);
      tex.needsUpdate = true;
    }

    // --- Yıldızlar ---
    function createStars() {
      const count = 900;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const r = 90 + Math.random() * 40;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI * 0.48;
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.cos(phi) + 8;
        positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const mat = new THREE.PointsMaterial({
        color: 0xfff5d6,
        size: 0.65,
        transparent: true,
        opacity: 0.85,
        fog: false
      });
      starField = new THREE.Points(geo, mat);
      scene.add(starField);
    }

    // --- Hilal / Dolunay ---
    function createMoon() {
      const group = new THREE.Group();
      const moonGeo = new THREE.SphereGeometry(4.2, 32, 32);
      const moonMat = new THREE.MeshBasicMaterial({ color: 0xfff1c9, fog: false });
      const moon = new THREE.Mesh(moonGeo, moonMat);
      group.add(moon);

      // Yumuşak hale
      const glowCanvas = document.createElement('canvas');
      glowCanvas.width = 128;
      glowCanvas.height = 128;
      const ctx = glowCanvas.getContext('2d');
      const g = ctx.createRadialGradient(64, 64, 12, 64, 64, 64);
      g.addColorStop(0, 'rgba(255, 236, 180, 0.7)');
      g.addColorStop(0.5, 'rgba(255, 210, 140, 0.18)');
      g.addColorStop(1, 'rgba(255, 210, 140, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 128, 128);

      const spriteMat = new THREE.SpriteMaterial({
        map: new THREE.CanvasTexture(glowCanvas),
        transparent: true,
        fog: false,
        blending: THREE.AdditiveBlending
      });
      const halo = new THREE.Sprite(spriteMat);
      halo.scale.set(22, 22, 1);
      group.add(halo);

      group.position.set(-28, 28, -75);
      moonMesh = group;
      scene.add(group);
    }

    // --- Stilizasyonlu Ghibli Bulutları ---
    function createClouds() {
      const cloudMat = new THREE.MeshToonMaterial({
        color: 0xd9c2d8,
        emissive: 0x3b2c4d,
        emissiveIntensity: 0.35
      });

      for (let i = 0; i < 9; i++) {
        const group = new THREE.Group();
        const puffs = 4 + Math.floor(Math.random() * 3);
        for (let j = 0; j < puffs; j++) {
          const r = 2.4 + Math.random() * 2.2;
          const puff = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), cloudMat);
          puff.position.set((j - puffs / 2) * 3.1, Math.random() * 1.4, (Math.random() - 0.5) * 1.5);
          puff.scale.y = 0.65;
          group.add(puff);
        }
        group.position.set((Math.random() - 0.5) * 130, 16 + Math.random() * 16, -45 - Math.random() * 35);
        group.userData = { speed: 0.35 + Math.random() * 0.45 };
        clouds.push(group);
        scene.add(group);
      }
    }

    // --- Tepeler ve Köy Silueti ---
    function createHillsAndVillage() {
      const hillMat1 = new THREE.MeshToonMaterial({ color: 0x1e253e });
      const hillMat2 = new THREE.MeshToonMaterial({ color: 0x151b30 });

      const hillConfigs = [
        { x: -32, y: -6, z: -38, sx: 28, sy: 14, sz: 18, mat: hillMat1 },
        { x: 28, y: -5, z: -42, sx: 34, sy: 16, sz: 20, mat: hillMat1 },
        { x: 0, y: -7, z: -55, sx: 46, sy: 15, sz: 22, mat: hillMat2 },
        { x: -55, y: -6, z: -28, sx: 24, sy: 12, sz: 18, mat: hillMat2 },
        { x: 52, y: -6, z: -30, sx: 26, sy: 13, sz: 18, mat: hillMat2 }
      ];

      hillConfigs.forEach(c => {
        const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), c.mat);
        mesh.scale.set(c.sx, c.sy, c.sz);
        mesh.position.set(c.x, c.y, c.z);
        scene.add(mesh);
      });

      // Küçük köy evleri (sıcak pencereli)
      const houseMat = new THREE.MeshToonMaterial({ color: 0x262133 });
      const roofMat = new THREE.MeshToonMaterial({ color: 0x3b2c3a });
      const winMat = new THREE.MeshBasicMaterial({ color: 0xffc864 });

      const houses = [
        { x: -16, z: -25, s: 1.0 },
        { x: -12, z: -27, s: 0.85 },
        { x: 14, z: -26, s: 1.1 },
        { x: 18, z: -29, s: 0.9 }
      ];

      houses.forEach(h => {
        const g = new THREE.Group();
        const body = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.6, 2.0), houseMat);
        body.position.y = 0.8;
        g.add(body);

        const roof = new THREE.Mesh(new THREE.ConeGeometry(2.1, 1.3, 4), roofMat);
        roof.position.y = 2.25;
        roof.rotation.y = Math.PI / 4;
        g.add(roof);

        const win = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 0.55), winMat);
        win.position.set(0, 0.85, 1.02);
        g.add(win);

        g.scale.setScalar(h.s);
        g.position.set(h.x, -0.3, h.z);
        scene.add(g);
      });
    }

    // --- Yansımalı Göl ---
    function createLake() {
      const geo = new THREE.PlaneGeometry(220, 140, 32, 32);
      const mat = new THREE.MeshStandardMaterial({
        color: 0x182442,
        roughness: 0.18,
        metalness: 0.65
      });
      waterMesh = new THREE.Mesh(geo, mat);
      waterMesh.rotation.x = -Math.PI / 2;
      waterMesh.position.y = -0.5;
      scene.add(waterMesh);
    }

    // --- 3D Uçan Fener (Sky Lantern) Oluşturucu ---
    function createLantern(x, y, z, wishText = "Güzel bir dilek", isUserLantern = false) {
      const group = new THREE.Group();

      // Fener gövdesi (kağıt)
      const bodyGeo = new THREE.CylinderGeometry(0.58, 0.42, 1.25, 12, 1, false);
      const baseColor = isUserLantern ? 0xffd275 : (Math.random() > 0.35 ? 0xffae4a : 0xff8b47);
      const bodyMat = new THREE.MeshBasicMaterial({
        color: baseColor,
        transparent: true,
        opacity: 0.94
      });
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      body.userData.isLanternBody = true;
      group.add(body);

      // İç alev
      const flame = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xfff8d6 })
      );
      flame.position.y = -0.38;
      group.add(flame);

      // Üst ahşap kenar
      const rimMat = new THREE.MeshBasicMaterial({ color: 0x5c3317 });
      const topRim = new THREE.Mesh(new THREE.TorusGeometry(0.57, 0.03, 6, 16), rimMat);
      topRim.rotation.x = Math.PI / 2;
      topRim.position.y = 0.61;
      group.add(topRim);

      const botRim = new THREE.Mesh(new THREE.TorusGeometry(0.41, 0.035, 6, 16), rimMat);
      botRim.rotation.x = Math.PI / 2;
      botRim.position.y = -0.61;
      group.add(botRim);

      // Parlama (Glow Sprite)
      const glowCanvas = document.createElement('canvas');
      glowCanvas.width = 64;
      glowCanvas.height = 64;
      const ctx = glowCanvas.getContext('2d');
      const g = ctx.createRadialGradient(32, 32, 4, 32, 32, 32);
      g.addColorStop(0, isUserLantern ? 'rgba(255, 240, 175, 0.85)' : 'rgba(255, 190, 95, 0.7)');
      g.addColorStop(0.5, 'rgba(255, 130, 45, 0.25)');
      g.addColorStop(1, 'rgba(255, 100, 20, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 64, 64);

      const glowSprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: new THREE.CanvasTexture(glowCanvas),
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      glowSprite.scale.set(isUserLantern ? 4.4 : 3.2, isUserLantern ? 4.4 : 3.2, 1);
      group.add(glowSprite);

      group.position.set(x, y, z);
      group.userData = {
        wish: wishText,
        speedY: 0.45 + Math.random() * 0.55,
        swayOffset: Math.random() * Math.PI * 2,
        swayAmp: 0.4 + Math.random() * 0.5,
        rotSpeed: (Math.random() - 0.5) * 0.6,
        glow: glowSprite,
        baseScale: isUserLantern ? 1.25 : 0.85 + Math.random() * 0.35
      };
      group.scale.setScalar(group.userData.baseScale);

      // Raycast için referans
      body.userData.parentGroup = group;

      scene.add(group);
      lanterns.push(group);
      return group;
    }

    // --- Kamera Konumu ---
    function updateCameraPosition() {
      camera.position.x = Math.sin(camAngle) * Math.cos(camPitch) * camDistance;
      camera.position.y = Math.sin(camPitch) * camDistance + 4.5;
      camera.position.z = Math.cos(camAngle) * Math.cos(camPitch) * camDistance;
      camera.lookAt(0, 7, -12);
    }

    // --- Olay Dinleyicileri ---
    function setupEvents() {
      const container = document.getElementById('canvas-container');

      window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      });

      // Kamera sürükleme & tıklayıp fener bırakma
      container.addEventListener('pointerdown', (e) => {
        isDragging = true;
        prevMouseX = e.clientX;
        prevMouseY = e.clientY;
      });

      window.addEventListener('pointermove', (e) => {
        mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;

        if (isDragging) {
          const dx = e.clientX - prevMouseX;
          const dy = e.clientY - prevMouseY;
          camAngle -= dx * 0.005;
          camPitch = Math.max(-0.08, Math.min(0.6, camPitch + dy * 0.004));
          prevMouseX = e.clientX;
          prevMouseY = e.clientY;
          updateCameraPosition();
        } else {
          checkHover(e.clientX, e.clientY);
        }
      });

      window.addEventListener('pointerup', () => {
        isDragging = false;
      });

      // UI Kontrolleri
      document.getElementById('windSlider').addEventListener('input', (e) => {
        params.windSpeed = parseFloat(e.target.value);
        document.getElementById('windVal').textContent = params.windSpeed.toFixed(1) + 'x';
      });

      document.getElementById('countSlider').addEventListener('input', (e) => {
        params.targetCount = parseInt(e.target.value, 10);
        document.getElementById('countVal').textContent = params.targetCount;
        syncLanternCount();
      });

      const orbitBtn = document.getElementById('orbitBtn');
      orbitBtn.addEventListener('click', () => {
        params.autoOrbit = !params.autoOrbit;
        orbitBtn.textContent = params.autoOrbit ? 'Açık' : 'Kapalı';
        orbitBtn.classList.toggle('active', params.autoOrbit);
      });

      const skyBtn = document.getElementById('skyBtn');
      skyBtn.addEventListener('click', () => {
        params.nightMode = !params.nightMode;
        skyBtn.textContent = params.nightMode ? 'Derin Gece' : 'Alacakaranlık';
        updateSkyGradient(params.nightMode);
      });

      // Dilek Feneri Bırakma
      const wishInput = document.getElementById('wishInput');
      const releaseBtn = document.getElementById('releaseBtn');

      function launchUserWish() {
        const text = wishInput.value.trim() || "Sessiz bir dilek...";
        createLantern(
          (Math.random() - 0.5) * 6,
          0.5,
          10 + Math.random() * 4,
          text,
          true
        );
        wishInput.value = '';
      }

      releaseBtn.addEventListener('click', launchUserWish);
      wishInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') launchUserWish();
      });

      // Çift tıklayarak gökyüzüne fener ekleme
      container.addEventListener('dblclick', () => {
        const randWish = defaultWishes[Math.floor(Math.random() * defaultWishes.length)];
        createLantern((Math.random() - 0.5) * 20, 1.0, (Math.random() - 0.5) * 14, randWish, true);
      });
    }

    function syncLanternCount() {
      while (lanterns.length < params.targetCount) {
        const wish = defaultWishes[Math.floor(Math.random() * defaultWishes.length)];
        createLantern(
          (Math.random() - 0.5) * 60,
          Math.random() * 24 + 1,
          (Math.random() - 0.5) * 45 - 8,
          wish
        );
      }
      while (lanterns.length > params.targetCount) {
        const old = lanterns.pop();
        scene.remove(old);
      }
    }

    function checkHover(clientX, clientY) {
      raycaster.setFromCamera(mouse, camera);
      const bodies = lanterns.map(l => l.children[0]);
      const hits = raycaster.intersectObjects(bodies, false);

      if (hits.length > 0) {
        const group = hits[0].object.userData.parentGroup;
        tooltip.textContent = `"${group.userData.wish}"`;
        tooltip.style.left = clientX + 'px';
        tooltip.style.top = clientY + 'px';
        tooltip.style.opacity = '1';
        document.body.style.cursor = 'pointer';
      } else {
        tooltip.style.opacity = '0';
        document.body.style.cursor = 'default';
      }
    }

    // --- Animasyon Döngüsü ---
    function animate() {
      requestAnimationFrame(animate);

      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (params.autoOrbit && !isDragging) {
        camAngle += dt * 0.045;
        updateCameraPosition();
      }

      // Fenerleri yükselt ve rüzgarla salla
      for (const l of lanterns) {
        const d = l.userData;
        l.position.y += d.speedY * dt;
        l.position.x += Math.sin(elapsed * 0.8 + d.swayOffset) * d.swayAmp * dt * (0.4 + params.windSpeed);
        l.position.z += Math.cos(elapsed * 0.6 + d.swayOffset) * 0.15 * dt * params.windSpeed;
        l.rotation.y += d.rotSpeed * dt;

        // Titreşen sıcak ışık efekti
        const flicker = 1 + Math.sin(elapsed * 7 + d.swayOffset) * 0.08;
        d.glow.scale.setScalar((d.baseScale > 1.2 ? 4.4 : 3.2) * flicker);

        // Gökyüzünde çok yükselince tekrar aşağıdan doğsun
        if (l.position.y > 42) {
          l.position.y = -0.5;
          l.position.x = (Math.random() - 0.5) * 60;
          l.position.z = (Math.random() - 0.5) * 45 - 8;
        }
      }

      // Bulut hareketi
      for (const c of clouds) {
        c.position.x += c.userData.speed * (0.3 + params.windSpeed * 0.6) * dt;
        if (c.position.x > 75) c.position.x = -75;
      }

      // Gölün hafif dalgalanması
      waterMesh.position.y = -0.5 + Math.sin(elapsed * 1.2) * 0.03;

      renderer.render(scene, camera);
    }
  </script>
</body>
</html>


Fener kısmı bunun gibi olsun ghibli tarzında yani fenerler , tabi buradaki kadar detaya gerek yok ayara vs