/// username
let user = JSON.parse(localStorage.getItem("userData"));
document.getElementById("username").innerHTML = user.fullname;

//slider
const slideImg = document.getElementById("slideImg");

// Fetch products from Fake Store API
fetch("https://fakestoreapi.com/products")
  .then((res) => res.json())
  .then((products) => {
    let currentIndex = 0;

    // Function to show the current product image
    function showImage(index) {
      slideImg.src = products[index].image; // set image src
    }

    // Initially show the first image
    showImage(currentIndex);

    // Optional: Automatically slide every 3 seconds
    setInterval(() => {
      currentIndex++;
      if (currentIndex >= products.length) currentIndex = 0;
      showImage(currentIndex);
    }, 3000);
  })
  .catch((error) => console.error("Error fetching products:", error));
//////////////////////////////////////////////////
// get the productes
function printproducts(products) {
  let hProducts = document.getElementById("pro");
  hProducts.innerHTML = "";
  products.forEach((element) => {
    /////////////////////////////////////////
    let item = document.createElement("div");
    item.classList.add("itemview");
    ///////////////////////////////////////////
    let img = document.createElement("img");
    img.src = element.image;
    img.classList.add("pImg");
    //////////////////////////////////////
    let price = document.createElement("div");
    price.innerHTML = element.price + "$";
    ////////////////////////////////////////////
    let button = document.createElement("button");
    button.innerText = "details";

    ////////////////////////////////////////////////
    button.addEventListener("click", () => {
      location.assign(`/details/detailspage.html?id=${element.id}`);
    });

    //////////////////////////////////////////////
    item.innerHTML = element.title;

    item.appendChild(img);
    item.appendChild(price);
    item.appendChild(button);

    hProducts.appendChild(item);
  });
}
///////////////////////////////////////////////
async function getProducts() {
  let response = await fetch("https://fakestoreapi.com/products");
  let products = await response.json();
  printproducts(products);
}
getProducts();
////////////////////////////////////////////////////////
async function getfilter(category) {
  let response = await fetch(`https://fakestoreapi.com/products`);
  let products = await response.json();
  printproducts(products.filter((e) => e.category === category));
}
document.getElementById("all").addEventListener("click", getProducts);

document.getElementById("men's").addEventListener("click", () => {
  getfilter("men's clothing");
});

document.getElementById("women's").addEventListener("click", () => {
  getfilter("women's clothing");
});
document.getElementById("electronics").addEventListener("click", () => {
  getfilter("electronics");
});

document.getElementById("jewelery").addEventListener("click", () => {
  getfilter("jewelery");
});
/////////////////////////////////////
///footer
var div = document.getElementById("backToTop");
window.addEventListener("scroll", function () {
  if (this.scrollY >= 300) div.style.display = "block";
  else div.style.display = "none";
});

div.addEventListener("click", function () {
  scroll({ top: 0, left: 0, behavior: "smooth" });
});

document.getElementById("contact").addEventListener("click", () => {
  alert("🚧🚧🚧🚧🚧مغلق للصيانه برجاء المحاوله في وقت اخر 🚧🚧🚧🚧🚧");
});
