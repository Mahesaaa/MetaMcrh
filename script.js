const cards = document.querySelectorAll(".item-card");

cards.forEach(card => {

  card.addEventListener("mousemove", e => {

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.background = `
      radial-gradient(
        circle at ${x}px ${y}px,
        rgba(255,255,255,0.08),
        #0d0d0d 40%
      )
    `;

  });

  card.addEventListener("mouseleave", () => {

    card.style.background = "#0d0d0d";

  });

});