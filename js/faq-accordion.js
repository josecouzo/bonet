function initFaqAccordion() {
  var items = document.querySelectorAll("[data-faq-item]");

  items.forEach(function (item) {
    var question = item.querySelector("[data-faq-question]");
    var answer = item.querySelector("[data-faq-answer]");
    var icon = item.querySelector("[data-faq-icon]");
    if (!question || !answer) return;

    question.addEventListener("click", function () {
      var isOpen = item.getAttribute("data-open") === "true";

      items.forEach(function (other) {
        other.setAttribute("data-open", "false");
        var otherAnswer = other.querySelector("[data-faq-answer]");
        var otherIcon = other.querySelector("[data-faq-icon]");
        if (otherAnswer) otherAnswer.classList.add("hidden");
        if (otherIcon) otherIcon.classList.remove("rotate-45");
      });

      if (!isOpen) {
        item.setAttribute("data-open", "true");
        answer.classList.remove("hidden");
        if (icon) icon.classList.add("rotate-45");
      }
    });
  });
}
