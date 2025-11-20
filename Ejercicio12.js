function ejercicio12() {
  const section = document.getElementById("section-ej11");
  if (!section) return;

  const p = section.querySelector("p");
  if (p) {
    const div = document.createElement("div");
    div.textContent = "Párrafo reemplazado";
    p.replaceWith(div);
  }
}