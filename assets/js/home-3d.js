function initHome3DScene() {
  if (document.body.dataset.page !== "home") return;
  if (typeof THREE === "undefined") return;

  const canvasContainer = document.getElementById("hero-3d-canvas");
  if (!canvasContainer) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 1000);
  camera.position.set(0, 0.8, 5.2);

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
  renderer.setClearColor(0x000000, 0);
  canvasContainer.appendChild(renderer.domElement);

  const ambient = new THREE.AmbientLight(0xffffff, 0.7);
  scene.add(ambient);

  const pointLight = new THREE.PointLight(0x6ed5ff, 1.8, 28);
  pointLight.position.set(3.2, 4.2, 6);
  scene.add(pointLight);

  const rimLight = new THREE.PointLight(0xff6f8d, 1.5, 24);
  rimLight.position.set(-3.5, -1.2, 4.5);
  scene.add(rimLight);

  const globeGroup = new THREE.Group();
  scene.add(globeGroup);

  const globe = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.08, 4),
    new THREE.MeshPhysicalMaterial({
      color: 0x6bd4ff,
      roughness: 0.34,
      metalness: 0.14,
      transmission: 0.5,
      thickness: 0.7,
      transparent: true,
      opacity: 0.82
    })
  );
  globe.position.set(-0.2, 0.15, 0);
  globeGroup.add(globe);

  const wire = new THREE.LineSegments(
    new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.22, 1)),
    new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.25 })
  );
  wire.position.copy(globe.position);
  globeGroup.add(wire);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(1.7, 0.02, 16, 160),
    new THREE.MeshStandardMaterial({ color: 0xff5f79, emissive: 0x9b2030, emissiveIntensity: 0.5 })
  );
  ring.rotation.x = Math.PI * 0.5;
  ring.position.set(-0.2, 0.15, 0);
  globeGroup.add(ring);

  const starGeometry = new THREE.BufferGeometry();
  const starCount = 460;
  const starPositions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i += 1) {
    const i3 = i * 3;
    starPositions[i3] = (Math.random() - 0.5) * 16;
    starPositions[i3 + 1] = (Math.random() - 0.5) * 8;
    starPositions[i3 + 2] = (Math.random() - 0.5) * 10 - 1;
  }
  starGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
  const stars = new THREE.Points(
    starGeometry,
    new THREE.PointsMaterial({
      color: 0xd8f2ff,
      size: 0.042,
      transparent: true,
      opacity: 0.86
    })
  );
  scene.add(stars);

  function resize() {
    const width = canvasContainer.clientWidth;
    const height = canvasContainer.clientHeight;
    camera.aspect = width / Math.max(height, 1);
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  }
  resize();
  window.addEventListener("resize", resize);

  let mouseX = 0;
  let mouseY = 0;
  window.addEventListener("pointermove", (event) => {
    const x = event.clientX / window.innerWidth - 0.5;
    const y = event.clientY / window.innerHeight - 0.5;
    mouseX = x;
    mouseY = y;
  });

  const clock = new THREE.Clock();
  function animate() {
    const t = clock.getElapsedTime();
    globe.rotation.y += 0.003;
    globe.rotation.x += 0.001;
    wire.rotation.y -= 0.0018;
    ring.rotation.z += 0.0024;

    if (!reduceMotion) {
      globeGroup.position.y = Math.sin(t * 0.75) * 0.1;
      stars.rotation.y = t * 0.015;
      camera.position.x += ((mouseX * 0.35) - camera.position.x) * 0.035;
      camera.position.y += ((0.8 - mouseY * 0.4) - camera.position.y) * 0.035;
      camera.lookAt(0, 0.2, 0);
    }

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();
}

function initRevealAnimations() {
  if (document.body.dataset.page !== "home") return;
  if (typeof gsap === "undefined") return;

  const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
  heroTl
    .from(".hero-kicker", { y: 18, opacity: 0, duration: 0.55 })
    .from(".hero-title", { y: 30, opacity: 0, duration: 0.68 }, "-=0.2")
    .from(".hero-subtitle", { y: 16, opacity: 0, duration: 0.5 }, "-=0.35")
    .from(".hero-search", { y: 14, opacity: 0, duration: 0.5 }, "-=0.3")
    .from(".hero-badge", { y: 10, opacity: 0, stagger: 0.1, duration: 0.4 }, "-=0.2");

  const revealElements = document.querySelectorAll(".theme-tile, .metric-card, .package-card, .story-highlight, .story-list-item, .ai-banner");
  revealElements.forEach((el) => el.classList.add("reveal-up"));

  gsap.to(".reveal-up", {
    opacity: 1,
    y: 0,
    duration: 0.7,
    ease: "power2.out",
    stagger: 0.06,
    delay: 0.25
  });
}

function initTiltCards() {
  if (document.body.dataset.page !== "home") return;

  const cards = document.querySelectorAll(".fx-tilt");
  cards.forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * 8;
      const rotateX = (0.5 - y) * 8;
      card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-5px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)";
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initHome3DScene();
  initRevealAnimations();
  initTiltCards();
});
