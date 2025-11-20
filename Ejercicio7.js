function ejercicio7() {
  const ul = document.getElementById("lista-principal");
  if (ul) {
    for (const li of ul.children) {
      console.log("Ejercicio 7 - li:", li.textContent);
    }
  }
}