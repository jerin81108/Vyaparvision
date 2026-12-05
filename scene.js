const SECTION_IDS = ["hero", "problem", "solution", "how", "serve", "architecture", "market", "business", "roadmap", "vision", "demo"];

const POSES = [
  { scatter: 0, dim: 0, order: 0, stream: 0, layers: 0, city: 0, vision: 0, page: 0, phone: 1, cameraX: 0, cameraY: 0, cameraRot: 0 },
  { scatter: 1, dim: 1, order: 0, stream: 0, layers: 0, city: 0, vision: 0, page: 1, phone: 0, cameraX: -0.5, cameraY: 0, cameraRot: -0.025 },
  { scatter: 0, dim: 0, order: 1, stream: 0, layers: 0, city: 0, vision: 0, page: 0.35, phone: 0, cameraX: 0, cameraY: 0, cameraRot: 0 },
  { scatter: 0, dim: 0, order: 0.35, stream: 1, layers: 0, city: 0, vision: 0, page: 0.8, phone: 0, cameraX: 0.5, cameraY: -0.4, cameraRot: 0.025 },
  { scatter: 0, dim: 0, order: 0.65, stream: 0, layers: 0, city: 0, vision: 0, page: 0, phone: 0, cameraX: 0, cameraY: 0, cameraRot: 0 },
  { scatter: 0, dim: 0, order: 0.2, stream: 0, layers: 1, city: 0, vision: 0, page: 0, phone: 0, cameraX: -0.3, cameraY: 0, cameraRot: -0.015 },
  { scatter: 0, dim: 0, order: 0.2, stream: 0, layers: 0, city: 1, vision: 0, page: 0, phone: 0, cameraX: 0, cameraY: 0, cameraRot: 0 },
  { scatter: 0, dim: 0, order: 0.35, stream: 0, layers: 0, city: 0.75, vision: 0, page: 0, phone: 0, cameraX: 0, cameraY: 0, cameraRot: 0 },
  { scatter: 0, dim: 0, order: 0.35, stream: 0, layers: 0, city: 0.45, vision: 0, page: 0, phone: 0, cameraX: 0, cameraY: 0, cameraRot: 0 },
  { scatter: 0, dim: 0, order: 0.15, stream: 0, layers: 0, city: 0.12, vision: 1, page: 0, phone: 0, cameraX: 0.2, cameraY: 0, cameraRot: 0.01 },
  { scatter: 0, dim: 0, order: 0.25, stream: 0, layers: 0, city: 0.25, vision: 0.55, page: 0, phone: 0, cameraX: 0, cameraY: 0, cameraRot: 0 }
];

export function initScene(gsap, ScrollTrigger, reducedMotion) {
  const canvas = document.querySelector("#world");
  if (reducedMotion || (navigator.hardwareConcurrency || 8) <= 4) {
    canvas.classList.add("static");
    document.body.classList.add("scene-static");
    return;
  }

  Promise.all([
    import("three"),
    import("three/addons/geometries/RoundedBoxGeometry.js")
  ]).then(([THREE, roundedBox]) => {
    if (!canvas.isConnected) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: "low-power"
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 20);
    scene.add(new THREE.AmbientLight(0xfff1e4, 1.65));
    const keyLight = new THREE.DirectionalLight(0xffd0a6, 2.2);
    keyLight.position.set(-5, 7, 11);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0xee7216, 28, 24);
    rimLight.position.set(7, 1, 7);
    scene.add(rimLight);

    const boxGeometry = new THREE.BoxGeometry(0.38, 0.48, 0.38);
    const boxMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.72,
      transparent: true,
      opacity: 0.72
    });
    const boxes = new THREE.InstancedMesh(boxGeometry, boxMaterial, 400);
    boxes.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    const dummy = new THREE.Object3D();
    const palette = [0x7a3509, 0xb8520e, 0xee7216, 0xd69567, 0xf0c9ae];
    const items = [];
    for (let i = 0; i < 400; i += 1) {
      items.push({
        x: (Math.random() - 0.5) * 22,
        y: (Math.random() - 0.5) * 15,
        z: (Math.random() - 0.5) * 9 - 1,
        phase: Math.random() * Math.PI * 2,
        scale: 0.55 + Math.random() * 0.65
      });
      boxes.setColorAt(i, new THREE.Color(palette[i % palette.length]));
    }
    scene.add(boxes);

    const phoneCanvas = document.createElement("canvas");
    phoneCanvas.width = 512;
    phoneCanvas.height = 960;
    const ctx = phoneCanvas.getContext("2d");
    ctx.fillStyle = "#fff8f0";
    ctx.fillRect(0, 0, phoneCanvas.width, phoneCanvas.height);
    ctx.fillStyle = "#7a3509";
    ctx.font = '600 29px "Noto Sans Tamil", sans-serif';
    ctx.fillText("செல்வம் மளிகை", 40, 100);
    ctx.fillStyle = "#88908a";
    ctx.font = "20px sans-serif";
    ctx.fillText("YOUR NEIGHBOURHOOD STORE", 40, 139);
    ctx.strokeStyle = "#eadfd3";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(40, 170);
    ctx.lineTo(472, 170);
    ctx.stroke();
    const products = [
      ["அரிசி · Ponni Rice", "₹140", "#e7d2af"],
      ["Fresh milk · 1 L", "₹64", "#e5ebd7"],
      ["Tea powder · 250 g", "₹95", "#cf9c64"]
    ];
    products.forEach((product, index) => {
      const top = 215 + index * 138;
      ctx.fillStyle = product[2];
      ctx.beginPath();
      ctx.roundRect(40, top, 86, 86, 18);
      ctx.fill();
      ctx.fillStyle = "#344143";
      ctx.font = "600 22px sans-serif";
      ctx.fillText(product[0], 150, top + 34);
      ctx.fillStyle = "#b8520e";
      ctx.font = "600 24px sans-serif";
      ctx.fillText(product[1], 150, top + 70);
      ctx.strokeStyle = "#eadfd3";
      ctx.beginPath();
      ctx.moveTo(40, top + 108);
      ctx.lineTo(472, top + 108);
      ctx.stroke();
    });
    ctx.fillStyle = "#237b55";
    ctx.beginPath();
    ctx.roundRect(40, 680, 432, 64, 18);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "600 23px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Order on WhatsApp  ↗", 256, 721);

    const phoneTexture = new THREE.CanvasTexture(phoneCanvas);
    phoneTexture.colorSpace = THREE.SRGBColorSpace;
    const RoundedBoxGeometry = roundedBox.RoundedBoxGeometry;
    const phone = new THREE.Group();
    const phoneFrame = new THREE.Mesh(
      new RoundedBoxGeometry(3.2, 5.85, 0.28, 5, 0.19),
      new THREE.MeshStandardMaterial({ color: 0x293638, roughness: 0.28, metalness: 0.16 })
    );
    const phoneScreen = new THREE.Mesh(
      new RoundedBoxGeometry(2.94, 5.54, 0.06, 5, 0.13),
      new THREE.MeshBasicMaterial({ map: phoneTexture })
    );
    phoneScreen.position.z = 0.16;
    phone.add(phoneFrame, phoneScreen);
    const speaker = new THREE.Mesh(
      new RoundedBoxGeometry(0.58, 0.055, 0.03, 3, 0.025),
      new THREE.MeshStandardMaterial({ color: 0x152326 })
    );
    speaker.position.set(0, 2.72, 0.21);
    phone.add(speaker);
    phone.position.set(5.1, 0.05, 4.2);
    phone.rotation.set(-0.035, -0.12, -0.035);
    phone.scale.setScalar(1.22);
    scene.add(phone);
    document.body.classList.add("scene-ready");

    const pageCanvas = document.createElement("canvas");
    pageCanvas.width = 900;
    pageCanvas.height = 620;
    const pageCtx = pageCanvas.getContext("2d");
    pageCtx.fillStyle = "#fff9ee";
    pageCtx.fillRect(0, 0, 900, 620);
    pageCtx.strokeStyle = "#e4d7c6";
    pageCtx.lineWidth = 2;
    for (let y = 110; y < 600; y += 52) {
      pageCtx.beginPath();
      pageCtx.moveTo(65, y);
      pageCtx.lineTo(850, y);
      pageCtx.stroke();
    }
    pageCtx.strokeStyle = "#d38d70";
    pageCtx.beginPath();
    pageCtx.moveTo(145, 0);
    pageCtx.lineTo(145, 620);
    pageCtx.stroke();
    pageCtx.fillStyle = "#9e5e3b";
    pageCtx.font = "28px serif";
    pageCtx.fillText("திங்கள் · BAHI KHATA", 180, 77);
    pageCtx.fillStyle = "#675648";
    pageCtx.font = "italic 31px serif";
    pageCtx.fillText("அரிசி    2 kg       140", 185, 164);
    pageCtx.fillText("பால்      1 L         64", 185, 216);
    pageCtx.fillText("சர்க்கரை  1 kg       48", 185, 268);
    pageCtx.fillText("தேநீர்    250 g       95", 185, 320);
    pageCtx.fillStyle = "#b8520e";
    pageCtx.font = "italic 35px serif";
    pageCtx.fillText("செல்வம் மளிகை", 190, 445);
    const pageTexture = new THREE.CanvasTexture(pageCanvas);
    pageTexture.colorSpace = THREE.SRGBColorSpace;
    const ledger = new THREE.Group();
    const cover = new THREE.Mesh(
      new THREE.BoxGeometry(4.2, 3.05, 0.16),
      new THREE.MeshStandardMaterial({ color: 0x9b5430, roughness: 0.85 })
    );
    const page = new THREE.Mesh(
      new THREE.PlaneGeometry(3.95, 2.82),
      new THREE.MeshStandardMaterial({ map: pageTexture, side: THREE.DoubleSide })
    );
    page.position.z = 0.095;
    ledger.add(cover, page);
    ledger.position.set(-5.3, -0.1, 2.2);
    ledger.rotation.set(-0.1, -0.28, -0.04);
    scene.add(ledger);

    const state = { ...POSES[0] };
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    const poseTimeline = gsap.timeline();

    function buildPoseTimeline() {
      poseTimeline.clear();
      poseTimeline.set(state, POSES[0], 0);
      const maxScroll = Math.max(1, ScrollTrigger.maxScroll(window));
      const positions = sections.map((section) => {
        const bounds = section.getBoundingClientRect();
        const center = bounds.top + window.scrollY + bounds.height * 0.5;
        return THREE.MathUtils.clamp((center - window.innerHeight * 0.5) / maxScroll, 0, 1);
      });

      for (let i = 1; i < Math.min(positions.length, POSES.length); i += 1) {
        const start = positions[i - 1];
        const end = Math.max(start + 0.0001, positions[i]);
        poseTimeline.to(state, {
          ...POSES[i],
          duration: end - start,
          ease: "none"
        }, start);
      }
      const lastIndex = Math.min(positions.length, POSES.length) - 1;
      if (lastIndex >= 0) {
        const start = positions[lastIndex];
        poseTimeline.to(state, {
          ...POSES[lastIndex],
          duration: Math.max(0.0001, 1 - start),
          ease: "none"
        }, start);
      }
    }

    buildPoseTimeline();
    const scrollTrigger = ScrollTrigger.create({
      animation: poseTimeline,
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.6,
      invalidateOnRefresh: true,
      onRefresh: buildPoseTimeline
    });

    const mouse = { x: 0, y: 0 };
    const phoneTiltX = gsap.quickTo(phone.rotation, "x", { duration: 0.35, ease: "power2.out" });
    const phoneTiltY = gsap.quickTo(phone.rotation, "y", { duration: 0.35, ease: "power2.out" });
    function onPointerMove(event) {
      if (event.pointerType === "touch") return;
      mouse.x = event.clientX / window.innerWidth * 2 - 1;
      mouse.y = event.clientY / window.innerHeight * 2 - 1;
      phoneTiltX(-0.035 + mouse.y * 0.1);
      phoneTiltY(-0.12 + mouse.x * 0.15);
    }
    function onPointerLeave() {
      phoneTiltX(-0.035);
      phoneTiltY(-0.12);
    }
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("blur", onPointerLeave);

    const onResize = () => {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      const mobile = window.innerWidth <= 640;
      phone.position.set(mobile ? 0.65 : 5.1, mobile ? -3.4 : 0.05, 4.2);
      phone.scale.setScalar(mobile ? 0.72 : window.innerWidth <= 900 ? 0.9 : 1.22);
      ledger.position.set(mobile ? -2.15 : -5.3, mobile ? -1.5 : -0.1, 2.2);
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", onResize, { passive: true });

    let frameId = 0;
    let visible = !document.hidden;
    function render(time) {
      if (!visible) return;
      const t = time * 0.001;
      for (let i = 0; i < items.length; i += 1) {
        const item = items[i];
        const column = i % 20;
        const row = Math.floor(i / 20);
        const shelfX = (column - 9.5) * 0.48;
        const shelfY = (row - 9.5) * 0.39;
        const layerIndex = i % 4;
        const layerItem = Math.floor(i / 4);
        const layerColumn = layerItem % 10;
        const layerRow = Math.floor(layerItem / 10);
        const layerX = (layerColumn - 4.5) * 0.56;
        const layerY = (layerRow - 4.5) * 0.34;
        const layerZ = (layerIndex - 1.5) * 0.42;
        const cityX = (column - 9.5) * 0.31;
        const cityY = (row - 9.5) * 0.27;
        const roof = row <= 4 && Math.abs(column - 9.5) <= row * 1.85 + 1;
        const facade = row > 4 && row < 19 && column >= 3 && column <= 16;
        const leftWindow = column >= 5 && column <= 7 && row >= 8 && row <= 11;
        const rightWindow = column >= 12 && column <= 14 && row >= 8 && row <= 11;
        const doorway = column >= 9 && column <= 10 && row >= 13;
        const silhouette = roof || (facade && !leftWindow && !rightWindow && !doorway);
        const visionScale = silhouette ? 0.18 : 0.0001;
        const orderedX = THREE.MathUtils.lerp(item.x, shelfX, state.order);
        const orderedY = THREE.MathUtils.lerp(item.y, shelfY, state.order);
        const layeredX = THREE.MathUtils.lerp(orderedX, layerX, state.layers);
        const layeredY = THREE.MathUtils.lerp(orderedY, layerY, state.layers);
        const layeredZ = THREE.MathUtils.lerp(item.z, layerZ, state.layers);
        const cityBaseX = THREE.MathUtils.lerp(layeredX, cityX, state.city);
        const cityBaseY = THREE.MathUtils.lerp(layeredY, cityY, state.city);
        const finalX = THREE.MathUtils.lerp(cityBaseX, (column - 9.5) * 0.31, state.vision);
        const finalY = THREE.MathUtils.lerp(cityBaseY, (9.5 - row) * 0.31 + 1, state.vision);
        const scatterX = item.x + Math.sin(item.phase + t * 0.22) * 1.7;
        const scatterY = item.y + Math.cos(item.phase + t * 0.2) * 1.2;
        const x = THREE.MathUtils.lerp(
          THREE.MathUtils.lerp(finalX, scatterX, state.scatter),
          4.5 + ((i % 8) - 3.5) * 0.11,
          state.stream
        );
        const y = THREE.MathUtils.lerp(
          THREE.MathUtils.lerp(finalY, scatterY, state.scatter),
          0.1 + ((row % 5) - 2) * 0.12,
          state.stream
        );
        const driftX = Math.sin(t * 0.3 + item.phase) * 0.1 * (1 - state.order);
        const driftY = Math.cos(t * 0.27 + item.phase) * 0.1 * (1 - state.order);
        dummy.position.set(x + driftX, y + driftY, layeredZ + item.z * (1 - state.layers));
        dummy.rotation.set(0.08 + Math.sin(t * 0.15 + item.phase) * 0.08, 0.25 + Math.cos(t * 0.14 + item.phase) * 0.12, state.stream * 0.08);
        const baseScale = item.scale * (1 - state.dim * 0.2);
        const size = THREE.MathUtils.lerp(baseScale, visionScale, state.vision);
        dummy.scale.setScalar(Math.max(0.0001, size));
        dummy.updateMatrix();
        boxes.setMatrixAt(i, dummy.matrix);
      }
      boxes.instanceMatrix.needsUpdate = true;
      boxMaterial.opacity = 0.38 - state.dim * 0.24;
      phone.visible = state.phone > 0.01 && window.innerWidth > 640;
      const basePhoneScale = window.innerWidth <= 640 ? 0.72 : window.innerWidth <= 900 ? 0.9 : 1.22;
      phone.scale.setScalar(basePhoneScale * state.phone);
      phone.rotation.z = -0.035 + mouse.x * 0.03;
      ledger.visible = state.page > 0.01;
      ledger.rotation.y = -0.28 + state.page * 0.98;
      camera.position.x = state.cameraX + mouse.x * 0.08;
      camera.position.y = state.cameraY - mouse.y * 0.05;
      camera.lookAt(state.cameraX * 0.18, state.cameraY * 0.15, 0);
      camera.rotateZ(state.cameraRot);
      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(render);
    }
    function onVisibilityChange() {
      visible = !document.hidden;
      if (visible && !frameId) frameId = window.requestAnimationFrame(render);
      if (!visible && frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
    }
    document.addEventListener("visibilitychange", onVisibilityChange);
    frameId = window.requestAnimationFrame(render);

    window.addEventListener("pagehide", () => {
      window.cancelAnimationFrame(frameId);
      scrollTrigger.kill();
      poseTimeline.kill();
      renderer.dispose();
      boxGeometry.dispose();
      boxMaterial.dispose();
      phoneTexture.dispose();
      pageTexture.dispose();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("blur", onPointerLeave);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    }, { once: true });
  }).catch((error) => {
    console.error("Unable to initialize the 3D scene.", error);
    canvas.classList.add("static");
    document.body.classList.add("scene-static");
  });
}
