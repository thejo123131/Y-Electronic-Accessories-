// ==================== PRODUCTS ====================

const products = [

{
name:"25W Type-C Charger",
price:180,
image:"images/charger-25w-typec.jpg",
category:"charger",
description:"Fast Charging Adapter"
},

{
name:"45W Fast Charger",
price:250,
image:"images/charger-45w-fast.jpg",
category:"charger",
description:"Super Fast Charger"
},

{
name:"Oraimo 20W Charger",
price:270,
image:"images/charger-oraimo-20w.jpg",
category:"charger",
description:"Original Oraimo Charger"
},

{
name:"45W Display Charger",
price:370,
image:"images/charger-45w-display.jpg",
category:"charger",
description:"Digital Display Charger"
},

{
name:"Joyroom Cable",
price:140,
image:"images/cable-joyroom.jpg",
category:"cable",
description:"High Quality Cable"
},

{
name:"4 In 1 Cable 65W",
price:270,
image:"images/cable-4in1.jpg",
category:"cable",
description:"Fast Charging Cable"
},

{
name:"Power Bank Joyroom 10000mAh",
price:520,
image:"images/powerbank-joyroom.jpg",
category:"powerbank",
description:"Portable Fast Charging Power Bank"
},

{
name:"Power Bank WiWU 10000mAh",
price:410,
image:"images/powerbank-wiwu.jpg",
category:"powerbank",
description:"Portable Power Bank"
},

{
name:"Car Mobile Holder",
price:185,
image:"images/car-mobile-holder.jpg",
category:"holder",
description:"360 Degree Rotation Holder"
},

// ==================== FLASH DRIVES ====================

{
name:"USB Flash Drive 32GB",
price:220,
image:"images/flash-32gb.jpg",
category:"flash",
description:"High Speed USB Flash"
},

{
name:"USB Flash Drive 64GB",
price:320,
image:"images/flash-64gb.jpg",
category:"flash",
description:"Fast Data Transfer"
},

{
name:"USB Flash Drive 128GB",
price:520,
image:"images/flash-128gb.jpg",
category:"flash",
description:"Large Storage Capacity"
}

];

// ==================== CART ====================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ==================== RENDER PRODUCTS ====================

function renderProducts(items){

const container = document.getElementById("products");

if(!container) return;

container.innerHTML = "";

items.forEach(product=>{

container.innerHTML += `
<div class="product">

<img
src="${product.image}"
alt="${product.name}"
onerror="this.src='images/no-image.jpg'"
>

<div class="product-content">

<h3>${product.name}</h3>

<p>${product.description}</p>

<div class="price">
${product.price} EGP
</div>

<div class="buttons">

<button
class="add-btn"
onclick="addToCart('${product.name}')">
Add To Cart
</button>

<button
class="order-btn"
onclick="orderNow('${product.name}')">
Order Now
</button>

</div>

</div>

</div>
`;

});

}

// ==================== FILTER ====================

function filterProducts(category){

if(category === "all"){
renderProducts(products);
return;
}

const filtered = products.filter(
item => item.category === category
);

renderProducts(filtered);

}

// ==================== ADD TO CART ====================

function addToCart(productName){

const product = products.find(
item => item.name === productName
);

if(!product) return;

cart.push(product);

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

updateCart();

alert("Added To Cart");

}

// ==================== UPDATE CART ====================

function updateCart(){

const cartItems =
document.getElementById("cart-items");

const cartCount =
document.getElementById("cart-count");

const cartTotal =
document.getElementById("cart-total");

if(cartCount){
cartCount.textContent = cart.length;
}

if(!cartItems || !cartTotal){
return;
}

cartItems.innerHTML = "";

let total = 0;

cart.forEach(item=>{

total += item.price;

cartItems.innerHTML += `
<div class="cart-item">
${item.name} - ${item.price} EGP
</div>
`;

});

cartTotal.textContent = total;

}

// ==================== CART OPEN ====================

function openCart(){

document
.getElementById("cartSidebar")
.classList.add("active");

document
.getElementById("overlay")
.classList.add("active");

}

// ==================== CART CLOSE ====================

function closeCart(){

document
.getElementById("cartSidebar")
.classList.remove("active");

document
.getElementById("overlay")
.classList.remove("active");

const modal =
document.getElementById("orderModal");

if(modal){
modal.classList.remove("active");
}

}

// ==================== ORDER FORM ====================

function showOrderForm(){

document
.getElementById("orderModal")
.classList.add("active");

document
.getElementById("overlay")
.classList.add("active");

}

// ==================== ORDER NOW ====================

function orderNow(productName){

cart = [];

const product = products.find(
item => item.name === productName
);

if(product){
cart.push(product);
}

updateCart();

showOrderForm();

}

// ==================== SEND ORDER ====================

function sendOrder(){

const name =
document.getElementById("customerName")
.value.trim();

const phone =
document.getElementById("customerPhone")
.value.trim();

const address =
document.getElementById("customerAddress")
.value.trim();

const payment =
document.getElementById("paymentMethod")
.value;

if(!name || !phone || !address){

alert("Please fill all fields");

return;

}

let total = 0;
let orderText = "";

cart.forEach(item=>{

total += item.price;

orderText +=
`${item.name} - ${item.price} EGP\n`;

});

total += 50;

if(payment === "cash"){
total += 15;
}

const message =

`🛒 New Order

Name: ${name}

Phone: ${phone}

Address: ${address}

Payment Method: ${payment}

Products:
${orderText}

Total:
${total} EGP`;

const whatsappURL =
`https://wa.me/201013693032?text=${encodeURIComponent(message)}`;

window.open(
whatsappURL,
"_blank"
);

}

// ==================== THEMES ====================

function setTheme(theme){

localStorage.setItem(
"theme",
theme
);

document.body.classList.remove(
"rgb-mode"
);

if(theme === "white"){

document.body.style.background =
"#ffffff";

document.body.style.color =
"#000000";

}

else if(theme === "black"){

document.body.style.background =
"#111111";

document.body.style.color =
"#ffffff";

}

else if(theme === "rgb"){

document.body.classList.add(
"rgb-mode"
);

document.body.style.color =
"#ffffff";

}

}

// ==================== PAGE LOAD ====================

window.onload = function(){

const savedTheme =
localStorage.getItem("theme");

if(savedTheme){
setTheme(savedTheme);
}

renderProducts(products);

updateCart();

};

// ==================== OVERLAY ====================

document.addEventListener(
"DOMContentLoaded",
function(){

const overlay =
document.getElementById("overlay");

if(overlay){

overlay.addEventListener(
"click",
closeCart
);

}

}
);