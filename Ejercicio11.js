function ejercicio11() {
  const ul = document.createElement("ul");

  for (let i = 1; i <= 5; i++) {
    const li = document.createElement("li");
    li.textContent = `Elemento ${i}`;
    ul.appendChild(li);
  }

  const section = document.getElementById("section-ej11");
  if (section) section.appendChild(ul);
}
