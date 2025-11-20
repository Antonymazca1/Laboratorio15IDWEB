function ejercicio13() {
  const parrafos = document.querySelectorAll("p");
  if (parrafos.length > 0) {
    parrafos[parrafos.length - 1].remove();
  }
}