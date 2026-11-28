(() => {
  for (const viewer of document.querySelectorAll("[data-deck]")) {
    const slides = Array.from(viewer.querySelectorAll(".deck-slide"));
    const controls = viewer.querySelector(".deck-controls");
    const previous = viewer.querySelector("[data-deck-prev]");
    const next = viewer.querySelector("[data-deck-next]");
    const count = viewer.querySelector(".deck-count");
    if (slides.length < 2 || !controls || !previous || !next || !count) continue;

    let index = 0;
    function select(page) {
      if (page < 0 || page >= slides.length || page === index) return;
      slides[index].hidden = true;
      slides[page].loading = "eager";
      slides[page].hidden = false;
      index = page;
      count.textContent = `Página ${index + 1} de ${slides.length}`;
      previous.setAttribute("aria-disabled", String(index === 0));
      next.setAttribute("aria-disabled", String(index === slides.length - 1));
    }

    previous.addEventListener("click", () => select(index - 1));
    next.addEventListener("click", () => select(index + 1));
    viewer.addEventListener("keydown", (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      select(index + (event.key === "ArrowRight" ? 1 : -1));
    });
    viewer.setAttribute("role", "group");
    viewer.tabIndex = 0;
    controls.hidden = false;
  }
})();
