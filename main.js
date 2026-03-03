// Simple "floaty" reveal on load + scroll
(function () {
  const FLOAT_SELECTOR = ".float-soft, .float-soft-delayed";
  const FILTER_BUTTON_SELECTOR = ".category-pill";
  const CARD_SELECTOR = ".grid-cards .card";

  function revealOnLoad() {
    document.querySelectorAll(".site-header, .hero").forEach((el) => {
      el.classList.add("is-visible");
    });
  }

  function setupObserver() {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(FLOAT_SELECTOR).forEach((el) =>
        el.classList.add("is-visible")
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document
      .querySelectorAll(FLOAT_SELECTOR)
      .forEach((el) => observer.observe(el));
  }

  function setupFilters() {
    const buttons = Array.from(
      document.querySelectorAll(FILTER_BUTTON_SELECTOR)
    );
    const cards = Array.from(document.querySelectorAll(CARD_SELECTOR));

    if (!buttons.length || !cards.length) return;

    function applyFilter(filter) {
      cards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const shouldShow = filter === "all" || category === filter;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    }

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter") || "all";

        buttons.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");

        applyFilter(filter);
      });
    });
  }

  window.addEventListener("load", () => {
    revealOnLoad();
    setupObserver();
    setupFilters();
  });
})();

