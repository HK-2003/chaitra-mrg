/* =========================================================
   3D stage — golden lotus mandala, falling marigold & rose
   petals, twinkling gold dust and rising diya lanterns.
   ========================================================= */
import * as THREE from "three";

export function createStage(canvas) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const small = Math.min(window.innerWidth, window.innerHeight) < 700;
  const Q = reduced ? 0.4 : small ? 0.6 : 1; // quality factor

  // petals & dust are soft shapes: render at 1x and skip MSAA — big win while scrolling
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "default" });
  renderer.setPixelRatio(1);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0xf8f0e3, 0.032);

  const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 14);
  const lookTarget = new THREE.Vector3(0, 0, -4);

  /* ---------- warm environment for metallic gold ---------- */
  {
    const env = new THREE.Scene();
    const room = new THREE.Mesh(new THREE.SphereGeometry(10, 24, 16), new THREE.MeshBasicMaterial({ color: 0xf3e4c9, side: THREE.BackSide }));
    env.add(room);
    const panel = (color, x, y, z, w, h) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }));
      m.position.set(x, y, z);
      m.lookAt(0, 0, 0);
      env.add(m);
    };
    panel(0xffffff, 0, 6, 4, 9, 3);     // bright daylight key
    panel(0xffc27a, -7, 0, 3, 3, 6);    // marigold side
    panel(0xfff0c8, 7, 1, 2, 3, 5);     // champagne side
    panel(0xe9a1a8, 0, -6, 2, 8, 3);    // blush floor bounce
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(env, 0.04).texture;
    pmrem.dispose();
  }

  scene.add(new THREE.AmbientLight(0xfff1d6, 0.7));
  const key = new THREE.PointLight(0xffc46b, 60, 40, 1.6);
  key.position.set(3, 4, 6);
  scene.add(key);
  const rim = new THREE.PointLight(0xff5a2a, 30, 30, 1.6);
  rim.position.set(-5, -3, 2);
  scene.add(rim);

  /* ---------- shared textures ---------- */
  const glowTex = (() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d");
    const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, "rgba(255,246,214,1)");
    grd.addColorStop(0.25, "rgba(255,200,110,0.65)");
    grd.addColorStop(0.6, "rgba(240,130,40,0.15)");
    grd.addColorStop(1, "rgba(240,130,40,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();

  /* ---------- petal shape ---------- */
  const petalShape = new THREE.Shape();
  petalShape.moveTo(0, 0);
  petalShape.bezierCurveTo(0.38, 0.28, 0.34, 0.92, 0, 1.3);
  petalShape.bezierCurveTo(-0.34, 0.92, -0.38, 0.28, 0, 0);

  /* =========================================================
     LOTUS MANDALA
     ========================================================= */
  const mandala = new THREE.Group();
  mandala.position.set(0, 0.4, -4);
  scene.add(mandala);

  const gold = new THREE.MeshStandardMaterial({ color: 0xdcae58, metalness: 1, roughness: 0.26, envMapIntensity: 1.25 });
  const paleGold = new THREE.MeshStandardMaterial({ color: 0xf3d898, metalness: 1, roughness: 0.2, envMapIntensity: 1.3 });
  const enamel = new THREE.MeshStandardMaterial({ color: 0xa3172b, metalness: 0.35, roughness: 0.35, envMapIntensity: 0.9 });
  const marigoldEnamel = new THREE.MeshStandardMaterial({ color: 0xe5821f, metalness: 0.4, roughness: 0.35, envMapIntensity: 0.9 });

  const petalGeo = new THREE.ExtrudeGeometry(petalShape, {
    depth: 0.03, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.035, bevelSegments: 2, curveSegments: 18,
  });
  petalGeo.translate(0, 0, -0.015);

  const layers = [
    { n: 8, r: 0.25, s: 0.62, tilt: 1.0, z: 0.45, mat: paleGold, off: 0 },
    { n: 8, r: 0.5, s: 0.78, tilt: 0.72, z: 0.3, mat: enamel, off: 0.5 },
    { n: 16, r: 1.05, s: 0.82, tilt: 0.45, z: 0.12, mat: gold, off: 0 },
    { n: 16, r: 1.45, s: 0.7, tilt: 0.3, z: 0.02, mat: marigoldEnamel, off: 0.5 },
    { n: 24, r: 2.25, s: 0.78, tilt: 0.16, z: -0.08, mat: gold, off: 0 },
    { n: 36, r: 3.25, s: 0.56, tilt: 0.05, z: -0.16, mat: paleGold, off: 0.5 },
  ];
  const dummy = new THREE.Object3D();
  const layerMeshes = [];
  layers.forEach((L, li) => {
    const mesh = new THREE.InstancedMesh(petalGeo, L.mat, L.n);
    for (let i = 0; i < L.n; i++) {
      const a = ((i + L.off) / L.n) * Math.PI * 2;
      dummy.position.set(Math.cos(a) * L.r, Math.sin(a) * L.r, L.z);
      dummy.rotation.set(0, 0, 0);
      dummy.rotateZ(a - Math.PI / 2);
      dummy.rotateX(L.tilt);
      dummy.scale.setScalar(L.s);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.userData.dir = li % 2 ? -1 : 1;
    mesh.userData.speed = 0.02 + li * 0.006;
    mandala.add(mesh);
    layerMeshes.push(mesh);
  });

  [1.0, 1.95, 3.05, 4.25].forEach((r, i) => {
    const t = new THREE.Mesh(new THREE.TorusGeometry(r, i === 3 ? 0.04 : 0.022, 10, 220), i % 2 ? paleGold : gold);
    t.position.z = -0.1 - i * 0.04;
    mandala.add(t);
  });

  const beadCount = 96;
  const beads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.055, 12, 10), paleGold, beadCount);
  for (let i = 0; i < beadCount; i++) {
    const a = (i / beadCount) * Math.PI * 2;
    dummy.position.set(Math.cos(a) * 4.55, Math.sin(a) * 4.55, -0.2);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.setScalar(i % 4 === 0 ? 1.6 : 1);
    dummy.updateMatrix();
    beads.setMatrixAt(i, dummy.matrix);
  }
  mandala.add(beads);

  const bindu = new THREE.Mesh(new THREE.SphereGeometry(0.22, 32, 24), new THREE.MeshStandardMaterial({ color: 0xffd27a, emissive: 0xff9a2a, emissiveIntensity: 1.4, metalness: 0.4, roughness: 0.3 }));
  bindu.position.z = 0.55;
  mandala.add(bindu);

  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffd58a, transparent: true, opacity: 0.55, depthWrite: false }));
  halo.scale.set(5.5, 5.5, 1);
  halo.position.z = 0.4;
  mandala.add(halo);

  const backGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffe6bf, transparent: true, opacity: 0.55, depthWrite: false }));
  backGlow.scale.set(16, 16, 1);
  backGlow.position.z = -1.2;
  mandala.add(backGlow);

  mandala.scale.setScalar(small ? 0.62 : 0.85);
  mandala.visible = false; // kept out of the way so nothing busy sits behind text

  /* =========================================================
     FALLING PETALS (marigold, haldi, rose)
     ========================================================= */
  const PETALS = Math.round(120 * Q);
  const flatPetal = new THREE.ShapeGeometry(petalShape, 8);
  flatPetal.translate(0, -0.65, 0);
  flatPetal.scale(0.2, 0.2, 0.2);
  // slight cup
  {
    const p = flatPetal.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.pow(p.getX(i) * 6, 2) * 0.03);
    flatPetal.computeVertexNormals();
  }
  const petalMat = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.55, metalness: 0.0, envMapIntensity: 0.5 });
  const petals = new THREE.InstancedMesh(flatPetal, petalMat, PETALS);
  petals.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const palette = [0xf0952a, 0xf6c445, 0xe0661b, 0xe24b7a, 0xc2185b, 0xffb347, 0xfff1d8, 0xb0182e].map((c) => new THREE.Color(c));
  const P = [];
  const BOUND = { x: 13, yTop: 10, yBot: -10, zMin: -9, zMax: 7 };
  for (let i = 0; i < PETALS; i++) {
    P.push({
      x: THREE.MathUtils.randFloatSpread(BOUND.x * 2),
      y: THREE.MathUtils.randFloat(BOUND.yBot, BOUND.yTop),
      z: THREE.MathUtils.randFloat(BOUND.zMin, BOUND.zMax),
      fall: THREE.MathUtils.randFloat(0.35, 0.9),
      sway: THREE.MathUtils.randFloat(0.4, 1.2),
      phase: Math.random() * Math.PI * 2,
      rx: Math.random() * 6, ry: Math.random() * 6, rz: Math.random() * 6,
      sx: THREE.MathUtils.randFloat(0.4, 1.6), sy: THREE.MathUtils.randFloat(0.4, 1.4), sz: THREE.MathUtils.randFloat(0.2, 1),
      scale: THREE.MathUtils.randFloat(0.7, 1.35),
      vx: 0, vy: 0, vz: 0,
    });
    petals.setColorAt(i, palette[i % palette.length]);
  }
  petals.instanceColor.needsUpdate = true;
  scene.add(petals);

  /* =========================================================
     GOLD DUST (twinkling points)
     ========================================================= */
  const DUST = Math.round(260 * Q);
  const dustGeo = new THREE.BufferGeometry();
  const dPos = new Float32Array(DUST * 3);
  const dPhase = new Float32Array(DUST);
  const dSize = new Float32Array(DUST);
  for (let i = 0; i < DUST; i++) {
    dPos[i * 3] = THREE.MathUtils.randFloatSpread(30);
    dPos[i * 3 + 1] = THREE.MathUtils.randFloatSpread(22);
    dPos[i * 3 + 2] = THREE.MathUtils.randFloat(-12, 8);
    dPhase[i] = Math.random() * 100;
    dSize[i] = THREE.MathUtils.randFloat(0.6, 2.2);
  }
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dPos, 3));
  dustGeo.setAttribute("aPhase", new THREE.BufferAttribute(dPhase, 1));
  dustGeo.setAttribute("aSize", new THREE.BufferAttribute(dSize, 1));
  const dustMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uTime: { value: 0 }, uPx: { value: renderer.getPixelRatio() }, uRise: { value: 0 } },
    vertexShader: /* glsl */ `
      attribute float aPhase; attribute float aSize;
      uniform float uTime; uniform float uPx; uniform float uRise;
      varying float vTw;
      void main() {
        vec3 p = position;
        p.y = mod(p.y + uRise * (0.3 + fract(aPhase) * 0.7) + 11.0, 22.0) - 11.0;
        p.x += sin(uTime * 0.3 + aPhase) * 0.25;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vTw = 0.45 + 0.55 * sin(uTime * (1.2 + fract(aPhase * 3.1) * 2.0) + aPhase);
        gl_PointSize = aSize * uPx * (34.0 / -mv.z) * (0.6 + 0.4 * vTw);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      varying float vTw;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.0, d);
        vec3 col = mix(vec3(0.70, 0.46, 0.14), vec3(0.96, 0.80, 0.45), a);
        gl_FragColor = vec4(col, a * vTw * 0.75);
      }`,
  });
  const dust = new THREE.Points(dustGeo, dustMat);
  scene.add(dust);

  /* =========================================================
     RISING DIYA LANTERNS
     ========================================================= */
  const LANTERNS = 0; // no large glows over text
  const lanterns = [];
  for (let i = 0; i < LANTERNS; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: [0xf2c46a, 0xf4a3b0, 0xffd89a][i % 3], transparent: true, depthWrite: false, opacity: 0.32 }));
    const L = {
      s,
      x: THREE.MathUtils.randFloatSpread(22),
      y: THREE.MathUtils.randFloat(-12, 10),
      z: THREE.MathUtils.randFloat(-10, -2),
      speed: THREE.MathUtils.randFloat(0.25, 0.6),
      size: THREE.MathUtils.randFloat(1.2, 2.6),
      ph: Math.random() * 10,
    };
    lanterns.push(L);
    scene.add(s);
  }

  /* =========================================================
     LOOP
     ========================================================= */
  const clock = new THREE.Clock();
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let scroll = 0, scrollVel = 0, burstT = 0, intro = 0, running = true, raf = 0;
  const smooth = (a, b, t) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };

  function frame() {
    raf = requestAnimationFrame(frame);
    if (!running) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    const speed = reduced ? 0.35 : 1;

    // camera drift + pointer parallax
    pointer.x += (pointer.tx - pointer.x) * 0.04;
    pointer.y += (pointer.ty - pointer.y) * 0.04;
    intro += (1 - intro) * 0.02 * (burstT > 0 ? 3 : 1);
    camera.position.x = pointer.x * 1.2;
    camera.position.y = -pointer.y * 0.8 + Math.sin(t * 0.2) * 0.15;
    camera.position.z = 14 - burstT * 2.5;
    camera.lookAt(lookTarget);

    // mandala: hero focal point, drifts away mid-page, returns at the finale
    const away = smooth(0.0, 0.16, scroll) - smooth(0.86, 1.0, scroll);
    mandala.position.y = 0.4 + away * 10;
    mandala.position.z = -4 - away * 6;
    mandala.rotation.z += dt * 0.05 * speed * (1 + Math.min(Math.abs(scrollVel) / 1500, 3));
    mandala.rotation.x = pointer.y * 0.15 + Math.sin(t * 0.3) * 0.04;
    mandala.rotation.y = pointer.x * 0.2;
    layerMeshes.forEach((m) => (m.rotation.z += dt * m.userData.speed * m.userData.dir * speed));
    const pulse = 1 + Math.sin(t * 1.4) * 0.06 + burstT * 0.6;
    halo.scale.set(5.5 * pulse, 5.5 * pulse, 1);
    bindu.material.emissiveIntensity = 1.2 + Math.sin(t * 2) * 0.3 + burstT * 2;
    key.intensity = 60 + burstT * 120;

    // petals
    const wind = 0.4 + Math.sin(t * 0.13) * 0.3;
    const fallBoost = 1 + Math.min(Math.abs(scrollVel) / 2500, 1.5);
    for (let i = 0; i < PETALS; i++) {
      const p = P[i];
      p.vx *= 0.975; p.vy *= 0.975; p.vz *= 0.975;
      p.y += (p.vy - p.fall * fallBoost * speed) * dt;
      p.x += (Math.sin(t * p.sway + p.phase) * 0.5 + wind * 0.3) * dt * speed + p.vx * dt;
      p.z += p.vz * dt;
      p.rx += p.sx * dt * speed; p.ry += p.sy * dt * speed; p.rz += p.sz * dt * speed;
      if (p.y < BOUND.yBot || p.x > BOUND.x + 2 || p.x < -BOUND.x - 2 || p.z > 12) {
        p.y = BOUND.yTop + Math.random() * 2;
        p.x = THREE.MathUtils.randFloatSpread(BOUND.x * 2);
        p.z = THREE.MathUtils.randFloat(BOUND.zMin, BOUND.zMax);
        p.vx = p.vy = p.vz = 0;
      }
      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(p.rx, p.ry, p.rz);
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      petals.setMatrixAt(i, dummy.matrix);
    }
    petals.instanceMatrix.needsUpdate = true;

    // dust
    dustMat.uniforms.uTime.value = t;
    dustMat.uniforms.uRise.value += dt * 0.35 * speed;
    dust.rotation.y = pointer.x * 0.05;

    // lanterns
    for (const L of lanterns) {
      L.y += L.speed * dt * speed;
      if (L.y > 12) { L.y = -12; L.x = THREE.MathUtils.randFloatSpread(22); }
      const fl = 1 + Math.sin(t * 9 + L.ph) * 0.06 + Math.sin(t * 3.3 + L.ph) * 0.08;
      L.s.position.set(L.x + Math.sin(t * 0.4 + L.ph) * 0.6, L.y, L.z);
      L.s.scale.set(L.size * fl, L.size * 1.25 * fl, 1);
    }

    burstT *= 0.985;
    if (burstT < 0.001) burstT = 0;
    scrollVel *= 0.9;

    renderer.render(scene, camera);
  }
  frame();

  /* ---------- events ---------- */
  function onResize() {
    const w = window.innerWidth, h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    dustMat.uniforms.uPx.value = renderer.getPixelRatio();
  }
  window.addEventListener("resize", onResize);
  document.addEventListener("visibilitychange", () => {
    running = !document.hidden;
    if (running) clock.getDelta();
  });
  window.addEventListener("pointermove", (e) => {
    pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });

  return {
    /** Petal shower bursting out of the mandala towards the viewer */
    burst() {
      burstT = 1;
      for (let i = 0; i < PETALS; i++) {
        if (i % 2) continue;
        const p = P[i];
        const a = Math.random() * Math.PI * 2;
        const r = Math.random() * 1.5;
        p.x = Math.cos(a) * r;
        p.y = 0.4 + Math.sin(a) * r;
        p.z = -3 + Math.random();
        const f = THREE.MathUtils.randFloat(3, 9);
        p.vx = Math.cos(a) * f;
        p.vy = Math.sin(a) * f * 0.5;
        p.vz = THREE.MathUtils.randFloat(3, 8);
      }
    },
    setScroll(progress, velocity = 0) {
      scroll = progress;
      scrollVel = velocity;
    },
  };
}
