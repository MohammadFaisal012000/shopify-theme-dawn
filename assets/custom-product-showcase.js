document.addEventListener("click", function (e) {
  const section = e.target.closest(".campfire-section");
  if (!section) return;

  const mainImage = section.querySelector(".campfire-main-image img");
  const priceEl = section.querySelector(".price");
  const variantInput = section.querySelector("input[name='id']");

  /* Thumbnail click */
  const thumb = e.target.closest(".thumb");
  if (thumb) {
    section.querySelectorAll(".thumb").forEach(t => t.classList.remove("active"));
    thumb.classList.add("active");
    mainImage.src = thumb.dataset.image;
  }

  /* Variant click */
  const variantBtn = e.target.closest(".variant-btn");
  if (variantBtn) {
    section.querySelectorAll(".variant-btn").forEach(v => v.classList.remove("active"));
    variantBtn.classList.add("active");

    mainImage.src = variantBtn.dataset.image;
    priceEl.innerText = variantBtn.dataset.price;
    variantInput.value = variantBtn.dataset.variantId;

    /* Sync thumbnail */
    section.querySelectorAll(".thumb").forEach(t => {
      t.classList.toggle("active", t.dataset.image === variantBtn.dataset.image);
    });
  }
});
