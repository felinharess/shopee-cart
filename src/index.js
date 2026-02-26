import createItem from "./services/item.js";
import * as cartService from './services/cart.js';
const myCart = [];

console.log("Welcome to your Shopee Cart!");

const item1 = await createItem('hotwheels ferrari', 20.99, 3);
const item2 = await createItem('Hotwheels lamburghini', 30, 2);

await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);

await cartService.displayCart(myCart);

await cartService.removeItem(myCart, item1);

await cartService.displayCart(myCart);

/* await cartService.deleteItem(myCart, item1.name);
await cartService.deleteItem(myCart, item2.name); */


//await cartService.calculateTotal(myCart); 
//console.log(item1.subtotal());
//console.log(item2.subtotal());