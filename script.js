/* ATELIER BARBER - STYLE FILTERS */
(() => {
  const filterButtons = document.querySelectorAll('.style-filter');
  const cards = document.querySelectorAll('.gallery-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      filterButtons.forEach(item => item.classList.remove('active'));
      button.classList.add('active');

      cards.forEach(card => {
        const category = card.dataset.category;
        card.classList.toggle('hidden', filter !== 'all' && category !== filter);
      });
    });
  });
})();
