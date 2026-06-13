import * as THREE from 'three';

// Core scene setup - production ready WebGL context
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x000011, 0.012);
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

// Lighting: key + fill for depth perception
const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
keyLight.position.set(20, 30, 20);
scene.add(keyLight);
const rimLight = new THREE.DirectionalLight(0x4488ff, 0.6);
rimLight.position.set(-30, -10, -20);
scene.add(rimLight);
scene.add(new THREE.AmbientLight(0x111122));

// Starfield background
const stars = new THREE.Group();
const starGeo = new THREE.BufferGeometry();
const starPos: number[] = [];
for (let i = 0; i < 800; i++) {
  starPos.push(Math.random() * 200 - 100, Math.random() * 200 - 100, Math.random() * -300 - 50);
}
starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3));
const starMat = new THREE.PointsMaterial({ color: 0xccdfff, size: 0.9, transparent: true, opacity: 0.95 });
stars.add(new THREE.Points(starGeo, starMat));
scene.add(stars);

// Distant nebula layer for depth
const nebula = new THREE.Mesh(
  new THREE.SphereGeometry(180, 32, 32),
  new THREE.MeshBasicMaterial({ color: 0x112244, transparent: true, opacity: 0.25, side: THREE.BackSide })
);
scene.add(nebula);

// Player ship
const playerGeometry = new THREE.ConeGeometry(1.5, 4, 4);
const playerMaterial = new THREE.MeshPhongMaterial({ color: 0x00ff88, emissive: 0x004422, shininess: 80 });
const player = new THREE.Mesh(playerGeometry, playerMaterial);
player.rotation.x = Math.PI / 2;
scene.add(player);

// Asteroid field
const asteroids: THREE.Mesh[] = [];
const asteroidGeometry = new THREE.DodecahedronGeometry(1.8, 0);
const asteroidMaterial = new THREE.MeshPhongMaterial({ color: 0x555555, flatShading: true });

function spawnAsteroid() {
  const a = new THREE.Mesh(asteroidGeometry, asteroidMaterial);
  a.position.set(Math.random() * 80 - 40, Math.random() * 60 - 30, -120);
  a.userData = { speed: 0.4 + Math.random() * 0.6, rotSpeed: Math.random() * 0.04 - 0.02 };
  scene.add(a);
  asteroids.push(a);
}
for (let i = 0; i < 18; i++) spawnAsteroid();

// Enemy ships with basic AI pursuit
const enemies: THREE.Mesh[] = [];
const enemyMat = new THREE.MeshPhongMaterial({ color: 0xff3366, emissive: 0x440022, shininess: 60 });

function spawnEnemy() {
  const e = new THREE.Mesh(new THREE.OctahedronGeometry(1.6, 0), enemyMat);
  e.position.set(Math.random() * 60 - 30, 25 + Math.random() * 15, -90);
  e.userData = { hp: 2, vx: 0 };
  scene.add(e);
  enemies.push(e);
}
for (let i = 0; i < 5; i++) spawnEnemy();

// Projectiles
const projectiles: THREE.Mesh[] = [];
const projGeo = new THREE.SphereGeometry(0.25, 8, 8);
const projMat = new THREE.MeshBasicMaterial({ color: 0x88ffcc });

// Power-ups
const powerUps: THREE.Mesh[] = [];
const puGeo = new THREE.TetrahedronGeometry(2.1, 0);
const puMat = new THREE.MeshPhongMaterial({ color: 0xffdd44, emissive: 0x664400, shininess: 90 });

// Explosions (simple particle system)
function createExplosion(pos: THREE.Vector3) {
  const count = 18;
  for (let i = 0; i < count; i++) {
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.3, 4, 4), new THREE.MeshBasicMaterial({ color: 0xffaa00 }));
    p.position.copy(pos);
    p.userData = {
      vx: (Math.random() - 0.5) * 1.8,
      vy: (Math.random() - 0.5) * 1.8,
      vz: Math.random() * 1.2 + 0.6,
      life: 28
    };
    scene.add(p);
    projectiles.push(p); // reuse array for simplicity
  }
}

// Input & controls
const keys: { [k: string]: boolean } = {};
let mouseX = 0;
let mouseY = 0;
window.addEventListener('keydown', e => keys[e.key] = true);
window.addEventListener('keyup', e => keys[e.key] = false);
window.addEventListener('mousemove', e => {
  mouseX = (e.clientX / window.innerWidth - 0.5) * 42;
  mouseY = (e.clientY / window.innerHeight - 0.5) * -28;
});

// Mobile touch controls + visual joystick
let joystickActive = false;
let joyCenterX = 0;
window.addEventListener('touchstart', e => {
  if (window.innerWidth < 900) {
    joystick.style.display = 'block';
    joyCenterX = e.touches[0].clientX;
    joystickActive = true;
  }
}, { passive: true });
window.addEventListener('touchmove', e => {
  if (joystickActive && e.touches.length > 0) {
    const dx = e.touches[0].clientX - joyCenterX;
    mouseX = Math.max(-42, Math.min(42, dx * 0.9));
    knob.style.transform = `translate(${dx * 0.35}px, -50%)`;
  } else if (e.touches.length > 0) {
    mouseX = (e.touches[0].clientX / window.innerWidth - 0.5) * 48;
    mouseY = (e.touches[0].clientY / window.innerHeight - 0.5) * -30;
  }
}, { passive: true });
window.addEventListener('touchend', () => {
  joystickActive = false;
  joystick.style.display = 'none';
  knob.style.transform = 'translate(-50%, -50%)';
  mouseX = 0;
});

// Gyroscope for mobile
if (window.DeviceOrientationEvent) {
  window.addEventListener('deviceorientation', e => {
    if (e.gamma !== null) mouseX = e.gamma * 0.8;
  }, true);
}

// Score & difficulty
let score = 0;
let level = 1;
let lastScoreUpdate = Date.now();
const scoreEl = document.createElement('div');
scoreEl.style.cssText = 'position:absolute;top:20px;left:20px;color:#0f0;font:700 28px monospace';
document.body.appendChild(scoreEl);
function updateHUD() {
  scoreEl.innerHTML = `SCORE: ${score} &nbsp;&nbsp; LEVEL: ${level}<br><span style="font-size:13px">Düşman=120 • Power-up=80 • Çarpışma=-25/-40</span><br><span style="font-size:12px;color:#ff0">Sarı üçgenleri topla!</span>`;
}
updateHUD();

// Main game loop
let lastShot = 0;

// Simple Web Audio for SFX
const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
function playShoot() {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.frequency.value = 880;
  gain.gain.value = 0.2;
  const filter = audioCtx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 1200;
  osc.connect(filter);
  filter.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  gain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.18);
  setTimeout(() => osc.stop(), 200);
}
function playExplosion() {
  const noise = audioCtx.createBufferSource();
  const buffer = audioCtx.createBuffer(1, audioCtx.sampleRate * 0.6, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  noise.buffer = buffer;
  const gain = audioCtx.createGain();
  gain.gain.value = 0.6;
  const filter = audioCtx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 800;
  noise.connect(filter);
  filter.connect(gain);
  gain.connect(audioCtx.destination);
  noise.start();
  gain.gain.linearRampToValueAtTime(0.001, audioCtx.currentTime + 0.55);
}
function animate() {
  requestAnimationFrame(animate);

  // Player movement
  const targetX = mouseX * 0.6 + (keys['a'] || keys['ArrowLeft'] ? -18 : 0) + (keys['d'] || keys['ArrowRight'] ? 18 : 0);
  const targetY = mouseY * 0.7 + (keys['w'] || keys['ArrowUp'] ? 12 : 0) + (keys['s'] || keys['ArrowDown'] ? -12 : 0);
  player.position.x += (targetX - player.position.x) * 0.12;
  player.position.y += (targetY - player.position.y) * 0.12;
  player.position.x = Math.max(-38, Math.min(38, player.position.x));
  player.position.y = Math.max(-22, Math.min(22, player.position.y));
  player.position.z = -5;

  // Shooting
  if ((keys[' '] || keys['w']) && Date.now() - lastShot > 140) {
    const p = new THREE.Mesh(projGeo, projMat);
    p.position.copy(player.position);
    p.position.z -= 3;
    p.userData = { speed: 2.8 };
    scene.add(p);
    projectiles.push(p);
    playShoot();
    lastShot = Date.now();
  }

  // Asteroids
  asteroids.forEach((a, i) => {
    a.position.z += a.userData.speed;
    a.rotation.x += a.userData.rotSpeed;
    a.rotation.y += a.userData.rotSpeed * 0.7;
    if (a.position.z > 12) {
      a.position.z = -120;
      a.position.x = Math.random() * 80 - 40;
    }
    // Collision with player
    if (a.position.distanceTo(player.position) < 3.2) {
      createExplosion(a.position);
      a.position.z = -120;
      score = Math.max(0, score - 25);
    }
  });

  // Enemies AI
  enemies.forEach((e, i) => {
    const dx = player.position.x - e.position.x;
    e.userData.vx = e.userData.vx * 0.88 + dx * 0.012;
    e.position.x += e.userData.vx;
    e.position.z += 0.55 + level * 0.08;
    e.rotation.z = Math.sin(Date.now() * 0.003) * 0.6;

    if (e.position.z > 15) {
      e.position.set(Math.random() * 60 - 30, 28, -95);
      e.userData.hp = 2;
    }

    // Simple collision
    if (e.position.distanceTo(player.position) < 4.5) {
      createExplosion(e.position);
      e.position.z = -95;
      score = Math.max(0, score - 40);
    }
  });

  // Projectiles & hits
  for (let i = projectiles.length - 1; i >= 0; i--) {
    const p = projectiles[i];
    if (p.userData.life !== undefined) { // explosion particle
      p.position.x += p.userData.vx;
      p.position.y += p.userData.vy;
      p.position.z += p.userData.vz;
      p.userData.life--;
      if (p.userData.life <= 0) {
        scene.remove(p);
        projectiles.splice(i, 1);
      }
      continue;
    }
    p.position.z -= p.userData.speed;

    // Hit enemies
    for (let j = enemies.length - 1; j >= 0; j--) {
      if (p.position.distanceTo(enemies[j].position) < 2.8) {
        enemies[j].userData.hp--;
        scene.remove(p);
        projectiles.splice(i, 1);
        if (enemies[j].userData.hp <= 0) {
          createExplosion(enemies[j].position);
          playExplosion();
          scene.remove(enemies[j]);
          enemies.splice(j, 1);
          score += 120;
          spawnEnemy();
        }
        break;
      }
    }
    if (p.position.z < -120) {
      scene.remove(p);
      projectiles.splice(i, 1);
    }
  }

  // Power-ups spawn & collect (daha sık)
  if (Math.random() < 0.018 + level * 0.004 && powerUps.length < 4) {
    const pu = new THREE.Mesh(puGeo, puMat);
    pu.position.set(Math.random() * 60 - 30, Math.random() * 20 - 10, -110);
    scene.add(pu);
    powerUps.push(pu);
  }
  powerUps.forEach((pu, i) => {
    pu.position.z += 0.9;
    pu.rotation.y += 0.05;
    if (pu.position.distanceTo(player.position) < 3.5) {
      score += 80;
      scene.remove(pu);
      powerUps.splice(i, 1);
    } else if (pu.position.z > 12) {
      scene.remove(pu);
      powerUps.splice(i, 1);
    }
  });

  // Progressive difficulty
  const now = Date.now();
  if (now - lastScoreUpdate > 14000) {
    level = Math.min(9, level + 1);
    lastScoreUpdate = now;
    for (let k = 0; k < 3; k++) spawnEnemy();
    for (let k = 0; k < 2; k++) spawnAsteroid();
  }

  // Persist high score
  const best = parseInt(localStorage.getItem('spaceDefenderBest') || '0');
  if (score > best) localStorage.setItem('spaceDefenderBest', score.toString());

  stars.rotation.y += 0.0003;
  nebula.rotation.y += 0.0001;
  updateHUD();
  renderer.render(scene, camera);
}
animate();

// Resize handling
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Simple UI overlay
const ui = document.createElement('div');
ui.style.cssText = 'position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);text-align:center;color:#0f0;font:700 42px monospace;display:none';
document.body.appendChild(ui);

// Visual joystick for mobile
const joystick = document.createElement('div');
joystick.style.cssText = 'position:absolute;bottom:40px;left:50%;transform:translateX(-50%);width:120px;height:120px;background:rgba(0,255,136,0.15);border:2px solid #0f0;border-radius:50%;display:none';
document.body.appendChild(joystick);
const knob = document.createElement('div');
knob.style.cssText = 'position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:48px;height:48px;background:#0f0;border-radius:50%';
joystick.appendChild(knob);

function showStart() {
  ui.innerHTML = 'SPACE DEFENDER<br><span style="font-size:18px">Click or Tap to Start</span>';
  ui.style.display = 'block';
  const start = () => {
    ui.style.display = 'none';
    audioCtx.resume();
    document.removeEventListener('click', start);
    document.removeEventListener('touchstart', start);
  };
  document.addEventListener('click', start, { once: true });
  document.addEventListener('touchstart', start, { once: true });
}
showStart();

function showGameOver() {
  ui.innerHTML = `GAME OVER<br>SCORE: ${score}<br><span style="font-size:18px">Click to Restart</span>`;
  ui.style.display = 'block';
  const restart = () => {
    location.reload();
  };
  document.addEventListener('click', restart, { once: true });
}
