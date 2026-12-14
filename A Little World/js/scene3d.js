// 3D Warm Sunflower & Golden Particle Scene using Three.js
(function () {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.z = 28;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Warm Golden Particles
  const particleCount = 220;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 60;
    positions[i + 1] = (Math.random() - 0.5) * 45;
    positions[i + 2] = (Math.random() - 0.5) * 35;
  }
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const particleMat = new THREE.PointsMaterial({
    color: 0xf4c430,
    size: 0.35,
    transparent: true,
    opacity: 0.75
  });
  const particles = new THREE.Points(geometry, particleMat);
  scene.add(particles);

  // 3D Stylized Sunflower Group
  const sunflowerGroup = new THREE.Group();
  const centerGeo = new THREE.SphereGeometry(2.2, 24, 24);
  const centerMat = new THREE.MeshStandardMaterial({
    color: 0x3b2010,
    roughness: 0.7
  });
  const centerMesh = new THREE.Mesh(centerGeo, centerMat);
  centerMesh.scale.z = 0.45;
  sunflowerGroup.add(centerMesh);

  const petalGeo = new THREE.ConeGeometry(0.65, 3.2, 8);
  const petalMat = new THREE.MeshStandardMaterial({
    color: 0xf4c430,
    emissive: 0x5c3d00,
    roughness: 0.4
  });

  const petalCount = 18;
  for (let i = 0; i < petalCount; i++) {
    const angle = (i / petalCount) * Math.PI * 2;
    const petal = new THREE.Mesh(petalGeo, petalMat);
    petal.position.x = Math.cos(angle) * 3.4;
    petal.position.y = Math.sin(angle) * 3.4;
    petal.rotation.z = angle - Math.PI / 2;
    sunflowerGroup.add(petal);
  }

  sunflowerGroup.position.set(11, 4, -6);
  scene.add(sunflowerGroup);

  // Warm Lighting
  const ambientLight = new THREE.AmbientLight(0xffe6cc, 0.9);
  scene.add(ambientLight);

  const pointLight = new THREE.PointLight(0xffcf5c, 2, 60);
  pointLight.position.set(10, 12, 18);
  scene.add(pointLight);

  // Mouse / Touch Parallax
  let targetX = 0;
  let targetY = 0;
  window.addEventListener('mousemove', (e) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  function animate() {
    requestAnimationFrame(animate);
    particles.rotation.y += 0.0009;
    particles.rotation.x += 0.0004;

    sunflowerGroup.rotation.z += 0.003;
    sunflowerGroup.rotation.y = targetX * 0.35;
    sunflowerGroup.rotation.x = -targetY * 0.25;

    camera.position.x += (targetX * 1.5 - camera.position.x) * 0.04;
    camera.position.y += (-targetY * 1.2 - camera.position.y) * 0.04;

    renderer.render(scene, camera);
  }
  animate();

  // 3D Tilt effect on .card-3d elements
  document.querySelectorAll('.card-3d').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateY = ((x / rect.width) - 0.5) * 14;
      const rotateX = ((y / rect.height) - 0.5) * -14;
      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
})();
