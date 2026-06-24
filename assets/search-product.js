document.addEventListener('DOMContentLoaded', function () {
  const searchInput = document.getElementById('product-search');

  if (!searchInput) return;

  searchInput.addEventListener('input', function () {
    const searchValue = this.value.toLowerCase();

    document.querySelectorAll('#product-grid .grid__item').forEach(item => {
      const title = item.querySelector('.card__heading');
      const productName = title ? title.textContent.toLowerCase() : '';

      item.style.display = productName.includes(searchValue) ? '' : 'none';
    });
  });
});