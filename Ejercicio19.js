function ejercicio19() {
  const divs = document.querySelectorAll("div").length;
  const p = document.createElement("p");
  p.textContent = `Hay ${divs} elementos <div> en el documento.`;
  document.body.appendChild(p);
}