// Small, dependency-free interactions for rohjan.cc.cd
(function () {
  "use strict";

  // Update copyright year
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  // Smooth scroll for in-page anchors (fallback for older browsers)
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href").slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // Tiny typing effect on the hero headline (optional, graceful)
  const typed = document.querySelector("[data-typed]");
  if (typed) {
    const words = ["design", "code", "ideas", "experiments"];
    let i = 0, j = 0, deleting = false;
    const tick = () => {
      const word = words[i];
      typed.textContent = deleting ? word.slice(0, j--) : word.slice(0, j++);
      if (!deleting && j > word.length) { deleting = true; setTimeout(tick, 900); return; }
      if (deleting && j < 0) { deleting = false; i = (i + 1) % words.length; j = 0; setTimeout(tick, 300); return; }
      setTimeout(tick, deleting ? 60 : 110);
    };
    tick();
  }
})();
