document.querySelectorAll('button[aria-controls^="recipe-"]').forEach(button => {
  const recipe = document.getElementById(button.getAttribute('aria-controls'));
  button.addEventListener('click', () => {
    recipe.showModal();
    recipe.scrollTop = 0;
  });
  recipe.addEventListener('click', event => {
    if (event.target !== recipe) return;
    const box = recipe.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) recipe.close();
  });
});
