let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cartContiner = document.getElementById("cart");
cartContiner.classList.add("cartcon");
cartContiner.innerHTML = "";

if (cart.lenght == 0) {
  document.getElementById("shipped").style.display = "none";
}
cart.forEach((element, index) => {
  let item = document.createElement("div");
  item.classList.add("cart-item");

  // image
  let img = document.createElement("img");
  img.src = element.image;

  // name
  let name = document.createElement("h4");
  name.innerHTML = element.name;
  name.classList.add("product-name");

  // price
  let price = document.createElement("div");
  price.innerHTML = element.price + " $";
  price.classList.add("price");

  // quantity
  let quantity = document.createElement("span");
  quantity.innerHTML = element.quantity;
  quantity.classList.add("quantity");

  // increase
  let incBtn = document.createElement("button");
  incBtn.innerHTML = "+";
  incBtn.addEventListener("click", () => {
    element.quantity++;
    quantity.innerHTML = element.quantity;
    localStorage.setItem("cart", JSON.stringify(cart));
  });

  // decrease
  let decBtn = document.createElement("button");
  decBtn.innerHTML = "-";
  decBtn.addEventListener("click", () => {
    if (element.quantity > 1) {
      element.quantity--;
      quantity.innerHTML = element.quantity;
    } else {
      cart.splice(index, 1);
      item.remove();
    }
    localStorage.setItem("cart", JSON.stringify(cart));
  });

  // controls
  let controls = document.createElement("div");
  controls.classList.add("controls");
  controls.appendChild(decBtn);
  controls.appendChild(quantity);
  controls.appendChild(incBtn);

  // info container
  let info = document.createElement("div");
  info.classList.add("info");
  info.appendChild(name);
  info.appendChild(price);

  item.appendChild(img);
  item.appendChild(info);
  item.appendChild(controls);

  cartContiner.appendChild(item);
});

document.getElementById("shipped").addEventListener("click", (e) => {
  localStorage.removeItem("cart");
  cartContiner.innerHTML = "";
  e.target.style.display = "none";
  location.assign("/final/test.html");
});
