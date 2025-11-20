function ejercicio16() {
  const ul = document.querySelector("ul");
  if (ul && ul.lastElementChild) {
    ul.insertBefore(ul.lastElementChild, ul.firstElementChild);
  }
}