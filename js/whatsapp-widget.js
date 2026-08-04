function initWhatsappWidget() {
  var floatBtn = document.querySelector("[data-whatsapp-float]");
  var hero = document.querySelector("#hero");
  if (!floatBtn || !hero) return;

  var observer = new IntersectionObserver(
    function (entries) {
      var entry = entries[0];
      floatBtn.classList.toggle("opacity-0", entry.isIntersecting);
      floatBtn.classList.toggle("translate-y-3", entry.isIntersecting);
    },
    { threshold: 0.15 }
  );

  observer.observe(hero);

  // FASE 2: aquí se podría disparar un evento de analítica (ej. gtag/Meta Pixel)
  // cada vez que un visitante hace clic en un CTA de WhatsApp, para medir conversión real.
}
