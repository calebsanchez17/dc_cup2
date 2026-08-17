document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".stage-card:not(.locked)");
  cards.forEach((card, index) => {
    card.style.animation = `rise .7s ${index * .12}s both`;
  });

  const style = document.createElement("style");
  style.textContent = `
    @keyframes rise {
      from { opacity: 0; transform: translateY(24px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `;
  document.head.appendChild(style);
});
