document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll("[data-offer-card]");

  cards.forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest("a")) return;

      const wasActive = card.classList.contains("is-active");
      cards.forEach((other) => other.classList.remove("is-active"));
      if (!wasActive) card.classList.add("is-active");
    });
  });
});
