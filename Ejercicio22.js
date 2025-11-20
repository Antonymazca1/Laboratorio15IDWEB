function ejercicio22() {
  const section = document.getElementById("section-ej22");
  if (!section) return;

  // eliminando el h2 original
  const h2Original = section.querySelector("h2");
  if (h2Original) h2Original.remove();

  // nuevo h2
  const nuevoH2 = document.createElement("h2");
  nuevoH2.textContent = "Título nuevo";

  // nuevo párrafo
  const p = document.createElement("p");
  p.textContent = "Descripción generada";

  // nueva lista
  const ul = document.createElement("ul");
  for (let i = 1; i <= 3; i++) {
    const li = document.createElement("li");
    li.textContent = `Item ${i}`;
    ul.appendChild(li);
  }

  section.appendChild(nuevoH2);
  section.appendChild(p);
  section.appendChild(ul);
}