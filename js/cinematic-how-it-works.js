(function () {
  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  ready(function () {
    var section = document.querySelector("[data-cinematic]");
    if (!section) return;

    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var gsapReady = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";

    // Sin GSAP/ScrollTrigger o con "reduce motion": la sección se queda como
    // el bloque estático normal definido en el CSS. No hay nada más que hacer.
    if (!gsapReady || reduceMotion) return;

    gsap.registerPlugin(ScrollTrigger);
    section.classList.add("is-cinematic");

    var card = section.querySelector(".cinematic__card");
    var rafId = null;

    card.addEventListener("mousemove", function (event) {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(function () {
        var rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", event.clientX - rect.left + "px");
        card.style.setProperty("--my", event.clientY - rect.top + "px");
      });
    });

    var mm = gsap.matchMedia();

    mm.add({ isMobile: "(max-width: 767px)", isDesktop: "(min-width: 768px)" }, function (context) {
      var isMobile = context.conditions.isMobile;

      return gsap.context(function () {
        gsap.set(".cinematic__intro", { autoAlpha: 0, y: 40, scale: 0.92, filter: "blur(14px)" });
        gsap.set(".cinematic__card", {
          y: "40vh",
          width: isMobile ? "92vw" : "70vw",
          height: isMobile ? "62vh" : "58vh",
          borderRadius: "28px",
        });
        gsap.set([".cinematic__brand", ".cinematic__phone-wrap", ".cinematic__badge", ".cinematic__steps"], {
          autoAlpha: 0,
        });
        gsap.set(".phone__bubble", { autoAlpha: 0, y: 16 });
        gsap.set(".cinematic__steps li", { autoAlpha: 0, x: -16 });
        gsap.set(".cinematic__cta", { autoAlpha: 0, scale: 0.88, filter: "blur(18px)" });

        var tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=3200",
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        });

        tl.to(".cinematic__intro", { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 1, ease: "power3.out" })
          .to(".cinematic__intro", { autoAlpha: 0, y: -30, duration: 0.5, ease: "power2.in" }, "+=0.3")
          .to(
            ".cinematic__card",
            {
              y: 0,
              width: isMobile ? "92vw" : "85vw",
              height: isMobile ? "80vh" : "82vh",
              borderRadius: isMobile ? "24px" : "40px",
              duration: 1.6,
              ease: "power3.inOut",
            },
            "<"
          )
          .fromTo(".cinematic__brand", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out" }, "-=0.6")
          .fromTo(
            ".cinematic__phone-wrap",
            { autoAlpha: 0, y: 30, scale: 0.92 },
            { autoAlpha: 1, y: 0, scale: 1, duration: 1, ease: "back.out(1.4)" },
            "-=0.7"
          )
          .to(".phone__bubble", { autoAlpha: 1, y: 0, stagger: 0.22, duration: 0.5, ease: "power2.out" }, "-=0.4")
          .fromTo(
            ".cinematic__badge",
            { autoAlpha: 0, y: 24, scale: 0.8 },
            { autoAlpha: 1, y: 0, scale: 1, stagger: 0.2, duration: 0.7, ease: "back.out(1.5)" },
            "-=0.6"
          )
          .fromTo(".cinematic__steps", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, "-=0.6")
          .to(".cinematic__steps li", { autoAlpha: 1, x: 0, stagger: 0.15, duration: 0.45, ease: "power2.out" }, "-=0.4")
          .to({}, { duration: 1 })
          .to(
            [".cinematic__brand", ".cinematic__phone-wrap", ".cinematic__badge", ".cinematic__steps"],
            { autoAlpha: 0, y: -16, duration: 0.5, stagger: 0.04, ease: "power2.in" }
          )
          .to(
            ".cinematic__card",
            {
              width: isMobile ? "92vw" : "60vw",
              height: isMobile ? "60vh" : "52vh",
              duration: 1,
              ease: "power3.inOut",
            },
            "<"
          )
          .to(".cinematic__cta", { autoAlpha: 1, scale: 1, filter: "blur(0px)", duration: 1, ease: "expo.out" }, "-=0.5")
          .to({}, { duration: 0.8 });
      }, section);
    });
  });
})();
