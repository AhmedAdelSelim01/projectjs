
let user= JSON.parse(localStorage.getItem("userData"))
document.getElementById("username").innerHTML =user.fullname;






const Params = new URLSearchParams(window.location.search);
const productId = Params.get("id");


var currentProduct = null;
async function getProductById(){
    let response =await fetch(`https://fakestoreapi.com/products/${productId}`);
    let product = await response.json();
    currentProduct =product;
console.log(currentProduct);


    let img = document.getElementById("img");
    img.src = product.image;

    let productname = document.getElementById("productname");
    productname.innerHTML = product.title;
    

    let productprice = document.getElementById("productprice");
    productprice.innerHTML = product.price + "$";


    let productcat = document.getElementById("productcat");
    productcat.innerHTML = product.category;    
}

getProductById();

let add = document.getElementById("Add");

add.addEventListener("click",()=>{

    
    if(!currentProduct) return;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let item = {
        id: currentProduct.id,
        name: currentProduct.title,
        price: currentProduct.price,
        image: currentProduct.image,
        quantity: 1
    };

    let exist = cart.find(p => p.id === item.id);

    if(exist){
        exist.quantity += 1;
    } else {
        cart.push(item);
    }

    localStorage.setItem("cart", JSON.stringify(cart));

})
