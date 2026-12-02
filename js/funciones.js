const menuBoton = document.getElementById("menuBoton");
const navegacion = document.getElementById("navegacion");
if (menuBoton && navegacion) {
  menuBoton.addEventListener("click", () => {
    const abierto = navegacion.classList.toggle("activo");
    menuBoton.setAttribute("aria-expanded", String(abierto));
  });
  navegacion.querySelectorAll("a").forEach(enlace => {
    enlace.addEventListener("click", () => {
      navegacion.classList.remove("activo");
      menuBoton.setAttribute("aria-expanded", "false");
    });
  });
}
