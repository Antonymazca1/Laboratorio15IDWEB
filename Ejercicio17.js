function ejercicio17() {
  const cont = document.getElementById("contenedor-parrafos");
  if (!cont) return;

  const arr = Array.from(cont.querySelectorAll("p"));
  arr.sort((a, b) => a.textContent.localeCompare(b.textContent, "es"));

  arr.forEach(p => cont.appendChild(p));
}