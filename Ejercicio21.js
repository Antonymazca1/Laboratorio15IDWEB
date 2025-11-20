function ejercicio21() {
  const cont = document.getElementById("contenedor");
  if (!cont) return;


  for (let i = 1; i <= 3; i++) {
    const p = document.createElement("p");
    p.textContent = `Párrafo ${i} dentro de #contenedor`;
    cont.appendChild(p);
  }

  //eliminando el segundo
  const listaP = cont.querySelectorAll("p");
  if (listaP[1]) listaP[1].remove();
}