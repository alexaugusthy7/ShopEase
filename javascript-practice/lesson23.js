const products = [
  { name: "Samsung", price: 25000, stock: 5 },
  { name: "Headphones", price: 1500, stock: 10 },
  { name: "Keyboard", price: 1200, stock: 0 },
  { name: "Mouse", price: 800, stock: 7 }
];

products.forEach(function(product) {
    console.log(product.name + " - ₹" + product.price + " - Stock: " + product.stock);
})

const availableProducts = products.filter((product) => {
  return product.stock > 0;
});

console.log("===== Available Products =====");

availableProducts.forEach((product) => {
  console.log(`${product.name} - ₹${product.price}`);
});

//give 10% discount on all available products
const discountedProducts = availableProducts.map((product) => {
  return {price: product.price - (product.price * 10/100)};
});

console.log("===== Discounted Products =====");
discountedProducts.forEach((product, index) => {
  console.log(`${availableProducts[index].name} - ₹${product.price}`);
});

const cartItems = [
  { name: "Headphones", price: 1350, quantity: 2 },
  { name: "Mouse", price: 720, quantity: 1 }
];
//Create a variable cartTotal starting at 0.
//Use forEach() to loop through cartItems.
//For each item, multiply price * quantity.
//Add that amount to cartTotal.
//Print each item's subtotal and the final cart total using template literals.

let cartTotal = 0;

cartItems.forEach((item) => {
  const subtotal = item.price * item.quantity;
  cartTotal += subtotal;
  console.log(`${item.name} - ₹${item.price} x ${item.quantity} = ₹${subtotal}`);
});

console.log(`Total Cart Value: ₹${cartTotal}`);
