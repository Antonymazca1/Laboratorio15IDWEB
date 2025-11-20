function ejercicio10() {
  const primerP = document.querySelector("p");
  if (primerP) {
    const h3 = document.createElement("h3");
    h3.textContent = "Título nuevo";
    primerP.parentNode.insertBefore(h3, primerP);
  }
}