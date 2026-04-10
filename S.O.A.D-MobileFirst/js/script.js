const itens = document.querySelectorAll(".int-item");

itens.forEach((item) => {
  const botao = item.querySelector(".btn-bio");
  const bio = item.querySelector(".bio");

  botao.addEventListener("click", (e) => {
    e.stopPropagation();

    const aberto = item.classList.contains("aberto");

    // fechar outros
    itens.forEach((outro) => {
      const outraBio = outro.querySelector(".bio");

      if (outro.classList.contains("aberto")) {
        outraBio.style.height = outraBio.scrollHeight + "px";

        requestAnimationFrame(() => {
          outraBio.style.height = "0px";
          outraBio.style.opacity = "0";
          outraBio.style.transform = "translateY(10px)";
          outraBio.style.padding = "0 18px";
        });

        setTimeout(() => {
          outro.classList.remove("aberto");
        }, 450);
      }
    });

    // abrir
    if (!aberto) {
      item.classList.add("aberto");

      bio.style.height = "0px";

      requestAnimationFrame(() => {
        bio.style.height = bio.scrollHeight + "px";
        bio.style.opacity = "1";
        bio.style.transform = "translateY(0)";
        bio.style.padding = "18px";
      });

      setTimeout(() => {
        bio.style.height = "auto";
      }, 450);
    }
  });
});