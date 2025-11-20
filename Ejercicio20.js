function ejercicio20() {
  const ul = document.createElement("ul");

  for (let i = 1; i <= 4; i++) {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = "Nivel interno";
    li.appendChild(span);
    ul.appendChild(li);
  }

  document.body.appendChild(ul);
}