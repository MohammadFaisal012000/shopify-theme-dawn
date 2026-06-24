document.addEventListener('DOMContentLoaded', () => {

  const drawer = document.getElementById('custom-cart-drawer');
  const overlay = document.getElementById('drawer-overlay');

  function openDrawer() {
    drawer.classList.add('active');
    overlay.classList.add('active');
    loadCart();
  }

  function closeDrawer() {
    drawer.classList.remove('active');
    overlay.classList.remove('active');
  }

  document.getElementById('close-cart-drawer')
    ?.addEventListener('click', closeDrawer);

  overlay?.addEventListener('click', closeDrawer);

  async function loadCart() {
    const response = await fetch('/cart.js');
    const cart = await response.json();

    let html = '';

    cart.items.forEach(item => {
  html += `
    <div class="drawer-item" style="margin-bottom:20px">

      <strong>${item.product_title}</strong>

      <div style="display:flex;align-items:center;gap:10px;margin-top:10px">

        <button class="drawer-minus" data-key="${item.key}">
          -
        </button>

        <input
          type="number"
          value="${item.quantity}"
          min="1"
          class="drawer-qty-input"
          data-key="${item.key}"
          style="width:60px;text-align:center"
        >

        <button class="drawer-plus" data-key="${item.key}">
          +
        </button>

      </div>

      <p>
        ₹${(item.final_line_price / 100).toFixed(2)}
      </p>

    </div>
  `;
});

    document.getElementById('cart-drawer-content').innerHTML = html;
  }

  document.addEventListener('submit', async (e) => {

    const form = e.target;

    if (!form.matches('[data-type="add-to-cart-form"]')) return;

    e.preventDefault();

    const formData = new FormData(form);

    await fetch('/cart/add.js', {
      method: 'POST',
      body: formData
    });

    openDrawer();
  });

});

async function updateCartItem(key, quantity){

  await fetch('/cart/change.js', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      id: key,
      quantity: quantity
    })
  });

  const response = await fetch('/cart.js');
  const cart = await response.json();

  let html = '';

  cart.items.forEach(item => {

    html += `
      <div class="drawer-item" style="margin-bottom:20px">

        <strong>${item.product_title}</strong>

        <div style="display:flex;align-items:center;gap:10px;margin-top:10px">

          <button class="drawer-minus" data-key="${item.key}">
            -
          </button>

          <input
            type="number"
            value="${item.quantity}"
            min="1"
            class="drawer-qty-input"
            data-key="${item.key}"
            style="width:60px;text-align:center"
          >

          <button class="drawer-plus" data-key="${item.key}">
            +
          </button>

        </div>

        <p>
          ₹${(item.final_line_price / 100).toFixed(2)}
        </p>

      </div>
    `;
  });

  document.getElementById('cart-drawer-content').innerHTML = html;
}

document.addEventListener('click', async (e) => {

  if(e.target.classList.contains('drawer-plus')){

    const key = e.target.dataset.key;

    const input = document.querySelector(
      `.drawer-qty-input[data-key="${key}"]`
    );

    await updateCartItem(
      key,
      parseInt(input.value) + 1
    );
  }

  if(e.target.classList.contains('drawer-minus')){

    const key = e.target.dataset.key;

    const input = document.querySelector(
      `.drawer-qty-input[data-key="${key}"]`
    );

    const qty = parseInt(input.value);

    if(qty > 1){
      await updateCartItem(
        key,
        qty - 1
      );
    }
  }

});