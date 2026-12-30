// ===============================import====================================
import { products } from "./arrays.js";
const wrapper = document.querySelector(".product-wrap");
const search = document.querySelector("#poisk");
const count = document.querySelector(".nmb");
const select = document.querySelector("select");
// ==============================asosiy funksiya barcha cardlar===========================================
function update(arr) {
  wrapper.innerHTML = [];
  if (!arr.length) {
    wrapper.innerHTML += "<h1>Maxsulot yo'q</h1>";
    return;
  }
  arr.forEach((prod) => {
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
}
update(products);
// ======================================select options====================================
let category = [];
for (const prod of products) {
  if (!category.includes(prod.category)) {
    category.push(prod.category);
  }
}
category.forEach((prod) => {
  select.innerHTML += `
  <option value="${prod}">${prod}</option>`;
});
select.addEventListener("change", (e) => {
  let selectval = e.target.value;
  if (e.target.value == "all") {
    return update(products);
  }
  let newproducts = products.filter((item) =>
    item.category.toLowerCase().includes(selectval.toLowerCase()),
  );
  update(newproducts);
});

// =====================================qidiruv===============================================
search.addEventListener("input", (e) => {
  let qidirilgan = e.target.value.toLowerCase();
  let royxat = products;

  if (select.value !== "all") {
    royxat = products.filter((item) => item.category === select.value);
  } // if shu yerda tugaydi

  // bu qism har doim ishlaydi
  let newproducts = royxat.filter((item) =>
    item.name.toLowerCase().includes(qidirilgan),
  );
  update(newproducts);
});
// ===========================buy count===============================================
const buy = document.querySelectorAll(".product-card__btn");
buy.forEach((btn) => {
  btn.addEventListener("click", () => {
    count.textContent++;
  });
});
