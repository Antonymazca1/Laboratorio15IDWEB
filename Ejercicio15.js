function ejercicio15() {
  const article = document.querySelector("article");
  const main = document.querySelector("main");

  if (article && main) {
    const clon = article.cloneNode(true);
    main.appendChild(clon);
  }
}