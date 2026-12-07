const products = [
    { name: "Samsung", price: 25000, stock: 5 },
    { name: "iphone", price: 80000, stock: 0 },
    { name: "Headphones", price: 2000, stock: 8 },
    { name: "Keyboard", price: 1500, stock: 0 },
    { name: "Mouse", price: 1000, stock: 10 }

];

//display all products using foreach() to display product name, price and stock

products.forEach((product) => {
    console.log(`${product.name} - ₹${product.price} - Stock: ${product.stock}`);
});

//filter products with stock greater than 0 and store in availableProducts
const availableProducts = products.filter((product) => {
    return product.stock > 0;
})
console.log("===== Available Products =====");
availableProducts.forEach((product) => {
    console.log(`${product.name} - ₹${product.price}`);
});

//give 10% discount on all available products
const discountedproducts = availableProducts.map((product) => {
    return { price: product.price - (product.price * 10 / 100) };
});

console.log("===== Discounted Products =====");
discountedproducts.forEach((product, index) => {
    console.log(`${availableProducts[index].name} - ₹${availableProducts[index].price} - discounted price: ₹${product.price}`);
});


const cartItems = [
    { name: "samsung:", price:25000, quantity: 2 },
    { name: "Headphones", price:2000, quantity: 1 },
    { name: "Mouse", price:1000, quantity: 3 }
]

let cartTotal = 0;
cartItems.forEach((item) => {
    cartTotal += item.price * item.quantity;
})
console.log(`Cart Total: ₹${cartTotal}`); 
//add each sub total to cartTotal
const cartTotalWithTax = cartTotal + (cartTotal * 18 / 100);
console.log(`Cart Total with Tax: ₹${cartTotalWithTax}`);

//print each items subtotal using template literals
cartItems.forEach((item) => {
    const subTotal = item.price * item.quantity;
    console.log(`${item.name} - ₹${item.price} x ${item.quantity} = ₹${subTotal}`);

})