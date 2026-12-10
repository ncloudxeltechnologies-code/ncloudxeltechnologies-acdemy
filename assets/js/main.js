document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  const search = document.querySelector("#courseSearch");
  const cards = [...document.querySelectorAll("[data-course-card]")];
  if (search && cards.length) search.addEventListener("input", () => {
    const q = search.value.trim().toLowerCase();
    cards.forEach(card => card.hidden = !card.textContent.toLowerCase().includes(q));
  });
});
