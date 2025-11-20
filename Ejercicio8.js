function ejercicio8() {
  const colores = ["#f8d7da", "#d4edda", "#d1ecf1", "#fff3cd"];
  const divs = document.querySelectorAll("div");
  divs.forEach((div, i) => {
    div.style.backgroundColor = colores[i % colores.length];
  });
}