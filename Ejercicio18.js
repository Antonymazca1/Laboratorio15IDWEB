function ejercicio18() {
  const sections = document.querySelectorAll("section");
  sections.forEach((sec, i) => sec.dataset.index = i);
}