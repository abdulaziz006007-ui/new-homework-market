import { products } from "./arrays.js";
const wrapper = document.querySelector(".product-wrap");

products.forEach((prod) => {
  wrapper.innerHTML += `
<article class="product-card" data-id="${prod.id}">
  <div class="product-card__media">
    <img
      class="product-card__image"
      src="${prod.image}"
      alt="${prod.name}"
      loading="lazy"/>
    <span class="product-card__badge">-${prod.discount}%</span>
  </div>
  <div class="product-card__body">
    <span class="product-card__category">${prod.category}</span>
    <h3 class="product-card__title">${prod.name}</h3>
    <div class="product-card__pricing">
      <strong class="product-card__price">${prod.price - (prod.price / 100) * prod.discount} so'm</strong>
      <del class="product-card__old-price">${prod.price} so'm</del>
    </div>
    <p class="product-card__stock">Qolgan: ${prod.stock} dona</p>
    <button class="product-card__btn" type="button">Savatga qo'shish</button>
  </div>
</article>
`;
});
