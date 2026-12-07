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