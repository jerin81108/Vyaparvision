export function initSections(gsap, ScrollTrigger, reducedMotion) {
  const sectionHeadings = gsap.utils.toArray(".section-heading, .demo-intro, .vision-content");
  const cards = gsap.utils.toArray(".feature-card, .serve-card, .architecture-note, .business-card, .market-stat, .timeline-item");

  if (!reducedMotion) {
    gsap.from(".hero-copy .eyebrow", {
      y: 12,
      autoAlpha: 0,
      duration: 0.65,
      delay: 0.1,
      ease: "power2.out"
    });

    const title = document.querySelector(".hero h1");
    const titleText = title.textContent;
    title.replaceChildren(...Array.from(titleText, (letter) => {
      const span = document.createElement("span");
      span.textContent = letter === " " ? "\u00a0" : letter;
      return span;
    }));
    gsap.from(title.children, {
      yPercent: 115,
      autoAlpha: 0,
      duration: 0.8,
      stagger: 0.035,
      delay: 0.16,
      ease: "power3.out"
    });
    gsap.from(".hero-copy > p, .hero-copy > .button, .hero-note", {
      y: 18,
      autoAlpha: 0,
      duration: 0.75,
      stagger: 0.12,
      delay: 0.52,
      ease: "power2.out"
    });
    gsap.from(".hero-sticker", { scale: 0.7, rotation: 20, autoAlpha: 0, duration: 0.8, delay: 0.6, ease: "back.out(1.7)" });
    gsap.to(".scroll-cue .cue-dot", { y: 5, repeat: -1, yoyo: true, duration: 0.65, ease: "sine.inOut" });

    sectionHeadings.forEach((element) => {
      gsap.from(element.querySelectorAll(".eyebrow, h2, p"), {
        y: 24,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: { trigger: element, start: "top 78%", once: true }
      });
    });

    cards.forEach((card, index) => {
      gsap.from(card, {
        y: 28,
        autoAlpha: 0,
        duration: 0.65,
        delay: index % 3 * 0.04,
        ease: "power2.out",
        scrollTrigger: { trigger: card, start: "top 88%", once: true }
      });
    });

    gsap.from(".ledger-page", {
      rotation: -12,
      x: -18,
      autoAlpha: 0,
      duration: 0.9,
      ease: "power2.out",
      scrollTrigger: { trigger: "#problem", start: "top 72%", once: true }
    });
    gsap.from(".scan-light", {
      xPercent: -180,
      duration: 2.4,
      repeat: -1,
      repeatDelay: 0.45,
      ease: "power1.inOut"
    });
    const scanTimeline = gsap.timeline({
      scrollTrigger: { trigger: ".scan-stage", start: "top 78%", once: true }
    });
    scanTimeline.from(".scan-hand > span", { x: -12, autoAlpha: 0, duration: 0.4, stagger: 0.16, ease: "power2.out" });
    scanTimeline.from(".scan-json code > span", { x: 10, autoAlpha: 0, duration: 0.32, stagger: 0.12, ease: "power2.out" }, 0.38);

    const problemCards = gsap.utils.toArray(".problem-card");
    if (window.matchMedia("(min-width: 900px)").matches) {
      const problemTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".problem-layout",
          start: "top top+=100",
          end: "+=1100",
          scrub: 0.6,
          pin: true,
          pinSpacing: true,
          invalidateOnRefresh: true
        }
      });
      problemCards.forEach((card, index) => {
        problemTimeline.fromTo(card,
          { x: 45, autoAlpha: 0 },
          { x: 0, autoAlpha: 1, duration: 0.8, ease: "none" },
          index * 0.75
        );
        if (index > 0) {
          problemTimeline.to(problemCards[index - 1], {
            y: -24,
            autoAlpha: 0,
            duration: 0.4,
            ease: "none"
          }, index * 0.75 + 0.4);
        }
      });
    }

    const stepBars = gsap.utils.toArray(".step-fill");
    const counter = document.querySelector("#counter");
    const howTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: "#how",
        start: "top 78%",
        end: "bottom 35%",
        scrub: 0.7,
        onUpdate: (self) => {
          counter.textContent = String(Math.max(0, Math.ceil(60 * (1 - self.progress)))).padStart(2, "0");
        }
      }
    });
    stepBars.forEach((fill, index) => {
      howTimeline.to(fill, { scaleX: 1, duration: 1, ease: "none" }, index);
    });
    if (window.matchMedia("(min-width: 1000px) and (min-height: 760px)").matches) {
      ScrollTrigger.create({
        trigger: "#how",
        start: "top top+=78",
        end: "+=950",
        pin: true,
        pinSpacing: true,
        anticipatePin: 1
      });
    }

    gsap.utils.toArray(".serve-image").forEach((image, index) => {
      gsap.fromTo(image, { y: index ? 26 : -24 }, {
        y: index ? -26 : 24,
        ease: "none",
        scrollTrigger: { trigger: image, start: "top bottom", end: "bottom top", scrub: true }
      });
    });

    const layerCards = gsap.utils.toArray(".architecture-layer");
    gsap.from(layerCards, {
      x: (index) => index % 2 ? 70 : -70,
      autoAlpha: 0,
      duration: 0.7,
      stagger: 0.17,
      ease: "power2.out",
      scrollTrigger: { trigger: ".architecture-visual", start: "top 70%", once: true }
    });
    const paths = gsap.utils.toArray(".architecture-lines path");
    paths.forEach((path) => {
      const length = path.getTotalLength();
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 1.6,
        ease: "power1.inOut",
        scrollTrigger: { trigger: ".architecture-visual", start: "top 70%", once: true }
      });
    });

    gsap.utils.toArray("[data-count]").forEach((element) => {
      const target = Number(element.dataset.count);
      const value = { current: 0 };
      gsap.to(value, {
        current: target,
        duration: 1.8,
        snap: { current: 1 },
        ease: "power2.out",
        onUpdate: () => { element.textContent = String(Math.round(value.current)); },
        scrollTrigger: { trigger: element, start: "top 82%", once: true }
      });
    });

    gsap.to(".timeline-rail i", {
      height: "100%",
      ease: "none",
      scrollTrigger: { trigger: ".timeline", start: "top 66%", end: "bottom 65%", scrub: true }
    });
  }

  const progressBar = document.querySelector(".progress i");
  gsap.to(progressBar, {
    scaleX: 1,
    ease: "none",
    scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: true }
  });

  if (matchMedia("(pointer: fine)").matches && !reducedMotion) {
    gsap.utils.toArray(".business-card").forEach((card) => {
      const rotateX = gsap.quickTo(card, "rotateX", { duration: 0.25, ease: "power2.out" });
      const rotateY = gsap.quickTo(card, "rotateY", { duration: 0.25, ease: "power2.out" });
      card.addEventListener("pointermove", (event) => {
        const bounds = card.getBoundingClientRect();
        rotateX(-((event.clientY - bounds.top) / bounds.height - 0.5) * 5);
        rotateY(((event.clientX - bounds.left) / bounds.width - 0.5) * 7);
      });
      card.addEventListener("pointerleave", () => {
        rotateX(0);
        rotateY(0);
      });
    });
  }

  const preloader = document.querySelector(".preloader");
  if (reducedMotion) {
    preloader.remove();
  } else {
    gsap.to(".preloader i", { scaleX: 1, duration: 0.65, ease: "power2.inOut" });
    gsap.to(preloader, {
      yPercent: -100,
      duration: 0.7,
      delay: 0.42,
      ease: "power3.inOut",
      onComplete: () => preloader.remove()
    });
  }
}
