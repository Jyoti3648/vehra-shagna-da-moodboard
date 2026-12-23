/* ==========================================================================
   Vehra Shagna Da — WebGL Sandstone Shader, Intricate GSAP Crest & Scroll
   ========================================================================== */
(() => {
  // 0. Lightweight Ambient Sandstone / Parchment / Sindoor WebGL Shader
  const shaderCanvas = document.getElementById("vehra-shader");
  if (shaderCanvas) {
    const gl = shaderCanvas.getContext("webgl");
    if (gl) {
      const vs = `attribute vec2 a_pos; void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }`;
      const fs = `
        precision mediump float;
        uniform vec2 u_res;
        uniform float u_time;
        void main() {
          vec2 uv = gl_FragCoord.xy / u_res.xy;
          float w1 = sin(uv.x * 3.2 + u_time * 0.25) * cos(uv.y * 2.4 - u_time * 0.18);
          float w2 = sin((uv.x - uv.y) * 2.8 + u_time * 0.15);
          float m = (w1 + w2) * 0.25 + 0.5;
          vec3 parchment = vec3(0.965, 0.949, 0.918);
          vec3 sandstone = vec3(0.929, 0.898, 0.839);
          vec3 sindoor   = vec3(0.84, 0.72, 0.62);
          vec3 col = mix(parchment, sandstone, smoothstep(0.2, 0.8, m));
          col = mix(col, sindoor, smoothstep(0.65, 0.98, w1 * 0.5 + 0.5) * 0.22);
          gl_FragColor = vec4(col, 1.0);
        }
      `;
      const comp = (t, s) => {
        const sh = gl.createShader(t);
        gl.shaderSource(sh, s);
        gl.compileShader(sh);
        return sh;
      };
      const prog = gl.createProgram();
      gl.attachShader(prog, comp(gl.VERTEX_SHADER, vs));
      gl.attachShader(prog, comp(gl.FRAGMENT_SHADER, fs));
      gl.linkProgram(prog);
      gl.useProgram(prog);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, "a_pos");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      const uRes = gl.getUniformLocation(prog, "u_res");
      const uTime = gl.getUniformLocation(prog, "u_time");
      const resize = () => {
        shaderCanvas.width = shaderCanvas.clientWidth || window.innerWidth;
        shaderCanvas.height = shaderCanvas.clientHeight || 640;
        gl.viewport(0, 0, shaderCanvas.width, shaderCanvas.height);
      };
      resize();
      window.addEventListener("resize", resize, { passive: true });
      const start = performance.now();
      const tick = (now) => {
        gl.uniform2f(uRes, shaderCanvas.width, shaderCanvas.height);
        gl.uniform1f(uTime, (now - start) * 0.001);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          requestAnimationFrame(tick);
        }
      };
      requestAnimationFrame(tick);
    }
  }

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const loader = document.getElementById("vehra-loader");

  const finishLoaderInstant = () => {
    if (loader) {
      loader.style.display = "none";
      loader.setAttribute("aria-hidden", "true");
    }
    document.body.classList.add("is-ready");
  };

  if (prefersReduced || typeof window.gsap === "undefined") {
    finishLoaderInstant();
    return;
  }

  const { gsap } = window;
  if (window.ScrollTrigger) {
    gsap.registerPlugin(window.ScrollTrigger);
  }

  const isHome =
    window.location.pathname === "/" ||
    window.location.pathname.endsWith("/index.html");
  const seenLoader = sessionStorage.getItem("vehra_intro_seen") === "1";

  const runHeroEntrance = () => {
    const heroTargets = document.querySelectorAll(
      ".hero-copy h1, .hero-copy .lede, .hero-actions, .page-banner h1, .page-banner .lede"
    );
    if (heroTargets.length) {
      gsap.fromTo(
        heroTargets,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }
    const heroCouple = document.querySelector(".hero-oversize-media");
    if (heroCouple) {
      gsap.fromTo(
        heroCouple,
        { opacity: 0, x: 24, scale: 1.04 },
        { opacity: 1, x: 0, scale: 1, duration: 1.15, ease: "power2.out", clearProps: "transform" }
      );
    }
    const watermark = document.querySelector(".hero-watermark");
    if (watermark) {
      gsap.fromTo(
        watermark,
        { opacity: 0, letterSpacing: "0.22em" },
        { opacity: 1, letterSpacing: "0.14em", duration: 1.2, ease: "power2.out" }
      );
    }
  };

  // 1. Intricate 3-Layer Architectural Crest Loader
  if (loader && isHome && !seenLoader) {
    sessionStorage.setItem("vehra_intro_seen", "1");
    const tl = gsap.timeline({
      onComplete: () => {
        loader.style.display = "none";
        document.body.classList.add("is-ready");
        runHeroEntrance();
      },
    });

    tl.fromTo(
      "#crest-surya",
      { scale: 0, rotate: -90, transformOrigin: "50% 50%" },
      { scale: 1, rotate: 0, duration: 0.6, ease: "back.out(1.7)" }
    )
      .fromTo(
        "#crest-vehra",
        { scale: 1.18, opacity: 0, rotate: 12, transformOrigin: "50% 50%" },
        { scale: 1, opacity: 1, rotate: 0, duration: 0.6, ease: "power3.out" },
        "-=0.25"
      )
      .fromTo(
        ".loader-caption",
        { y: 8, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.35, ease: "power2.out" },
        "-=0.2"
      )
      .to(loader, {
        yPercent: -100,
        duration: 0.68,
        ease: "power4.inOut",
        delay: 0.2,
      });
  } else if (loader) {
    gsap.to(loader, {
      opacity: 0,
      duration: 0.28,
      ease: "power2.out",
      onComplete: () => {
        finishLoaderInstant();
        runHeroEntrance();
      },
    });
  } else {
    finishLoaderInstant();
    runHeroEntrance();
  }

  // 2. Smooth Internal Page Transition Curtain
  document.querySelectorAll('a[href$=".html"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || link.target === "_blank") return;
      const href = link.getAttribute("href");
      if (!href || !loader) return;
      e.preventDefault();
      loader.style.display = "grid";
      gsap.set(loader, { yPercent: 100, opacity: 1 });
      gsap.to(loader, {
        yPercent: 0,
        duration: 0.42,
        ease: "power3.inOut",
        onComplete: () => {
          window.location.href = href;
        },
      });
    });
  });

  // 3. Repeating Pattern Drift + ScrollTrigger Parallax & Reveals
  const pattern = document.querySelector(".vehra-pattern-layer");
  if (pattern) {
    gsap.to(pattern, {
      backgroundPosition: "96px 96px",
      duration: 24,
      repeat: -1,
      ease: "none",
    });
  }

  if (window.ScrollTrigger) {
    const couple = document.querySelector(".hero-oversize-media");
    if (couple) {
      gsap.to(couple, {
        y: 42,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-immersive",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }

    const groups = [
      ".concept-step",
      ".pillar-card",
      ".triptych-card",
      ".haveli-copy > *",
      ".haveli-grid .media-frame",
      ".footer-grid > *",
      ".footer-bottom",
      ".swatch",
    ];
    groups.forEach((selector) => {
      const els = document.querySelectorAll(selector);
      if (!els.length) return;
      gsap.fromTo(
        els,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.78,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: els[0].parentElement || els[0],
            start: "top 86%",
            once: true,
          },
        }
      );
    });

    // Subtle parallax depth on triptych & editorial frames
    document.querySelectorAll(".triptych-card img, .haveli-grid .media-frame img").forEach((img, idx) => {
      gsap.fromTo(
        img,
        { scale: 1.07, y: -10 },
        {
          scale: 1,
          y: idx % 2 === 0 ? 10 : 6,
          ease: "none",
          scrollTrigger: {
            trigger: img.closest("section") || img,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });
  }
  // 4. Playful Animated Footer Logo Mark (ambient Surya spin + hover spring)
  const footerLogo = document.querySelector(".footer-logo-interactive");
  const footerStar = document.querySelector(".footer-crest-star");
  const footerOuter = document.querySelector(".footer-crest-outer");
  if (footerStar) {
    gsap.to(footerStar, {
      rotation: 360,
      duration: 28,
      repeat: -1,
      ease: "none",
      transformOrigin: "50% 50%",
    });
  }
  if (footerLogo && footerOuter && footerStar) {
    footerLogo.addEventListener("mouseenter", () => {
      gsap.to(footerOuter, { scale: 1.08, rotation: -6, duration: 0.45, ease: "back.out(2)", transformOrigin: "50% 50%" });
      gsap.to(footerStar, { scale: 1.22, duration: 0.4, ease: "back.out(2.2)", transformOrigin: "50% 50%" });
    });
    footerLogo.addEventListener("mouseleave", () => {
      gsap.to(footerOuter, { scale: 1, rotation: 0, duration: 0.45, ease: "power2.out", transformOrigin: "50% 50%" });
      gsap.to(footerStar, { scale: 1, duration: 0.4, ease: "power2.out", transformOrigin: "50% 50%" });
    });
  }
})();
