
const state = {
  products: PRODUCTS, // The list of all products from data.js
  cart: [], // The items currently in the shopping cart
};


const productListEl = document.getElementById('product-list');
const cartItemsEl = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total');



/**
 * Renders the list of products in the main content area.
 */
function renderProducts() {
  // Clear existing products to avoid duplication
  productListEl.innerHTML = '';
  
  state.products.forEach(product => {
    const productCard = document.createElement('div');
    productCard.className = 'product-card';
    productCard.innerHTML = `
      <img src="${product.image}" alt="${product.name}" class="product-image">
      <h3 class="product-name">${product.name}</h3>
      <p class="product-price">$${product.price.toFixed(2)}</p>
      <button class="add-to-cart-btn" data-product-id="${product.id}">Add to Cart</button>
    `;
    productListEl.appendChild(productCard);
  });
}

/**
 * Renders the shopping cart items and the total price.
 */
function renderCart() {
  // TODO 1: Clear the cart's innerHTML to start fresh.
cartItemsEl.innerHTML='';
  // TODO 2: Check if the cart is empty (`state.cart.length === 0`).
  // If it is, display a message like "Your cart is empty." inside `cartItemsEl`.
  // If not empty, proceed to render the items.
  if(state.cart.length === 0){
    cartItemsEl.innerHTML=`<p>Your cart is empty</p>`;
  }
else{
state.cart.forEach(item=>{
   cartItemsEl.innerHTML=`${item}`;
})
}
  // TODO 3: Loop through `state.cart` and for each item, create an `<li>` element.
  // Each `<li>` should have a class 'cart-item' and display the item's name, price,
  // a quantity input, and a remove button.
  // - The quantity input should have a `data-product-id` attribute.
  // - The remove button should have a `data-product-id` attribute.
  // Append each `<li>` to `cartItemsEl`.
state.cart.forEach(item=>{
//  cartItemsEl.innerHTML=`<li class="cart-item">${item.name}  ${item.price}  <input data-product-id=${item.id}> <button data-product-id=${item.id}>Remove</button></li> ` ;
const list = document.createElement('div');
  list.className = 'cart-item';
  list.innerHTML=`<li>${item.name}  ${item.price}  <input data-product-id=${item.id}> <button data-product-id=${item.id}>Remove</button></li> `;
  cartItemsEl.appendChild(list);
})
//so instead of appending, I changed the innerhtml of cartItemsEl

  // TODO 4: Calculate the total price of all items in the cart.
  // Use `reduce` on `state.cart` to sum up `item.price * item.quantity`.
  // Update the `textContent` of `cartTotalEl` with the formatted total.
 let total=0;
state.cart.forEach(item=>{
 total+=`${item.price * item.quantity}`;
 })
cartTotalEl.textContent=total;
}



// --- EVENT HANDLERS & LOGIC ---

/**
 * Handles adding a product to the cart.
 * @param {number} productId The ID of the product to add.
 */
function addToCart(productId) {
  // TODO 5: Find the product in the `state.products` array.
  let pro;
  state.products.forEach(item=>{
    if(item.id==productId){
pro=item;
// return;
    }
  })
  
  // TODO 6: Check if the product is already in the `state.cart`.
  // - If it is, increment its `quantity`.
  // - If it's not, add a new item object to the cart with `quantity: 1`.
  // A cart item object should look like: { id, name, price, quantity }
  state.cart.forEach(item=>{
   if( item.id==pro.id){
item.quantity+=1;
// return;
   }else{
    pro.quantity=1;
    delete pro.image;//deleting property value pair of image in the pro as its from data.js
    cart.appendChild(pro);//now pro has id name price quantity
   }
  })
  // After modifying the cart, re-render it.
  renderCart();
}

/**
 * Handles changing the quantity of a cart item.
 * @param {number} productId The ID of the product to update.
 * @param {number} newQuantity The new quantity value.
 */
function changeQuantity(productId, newQuantity) {
  // TODO 7: Find the item in `state.cart`.
  // If the `newQuantity` is 0 or less, remove the item from the cart.
  // Otherwise, update its `quantity`.
  
  // After modifying the cart, re-render it.
  renderCart();
}

/**
 * Handles removing an item from the cart.
 * @param {number} productId The ID of the product to remove.
 */
function removeFromCart(productId) {
  // TODO 8: Filter `state.cart` to remove the item with the matching `productId`.
  state.cart.filter(item=>{
    return item.id!=productId;
  })
  // After modifying the cart, re-render it.
  renderCart();
}

function setupEventListeners() {
  
  productListEl.addEventListener('click', (event) => {
    if (event.target.classList.contains('add-to-cart-btn')) {
      const productId = Number(event.target.dataset.productId);
      addToCart(productId);
    }
  });

  
  cartItemsEl.addEventListener('click', (event) => {
    if (event.target.classList.contains('remove-btn')) {
      const productId = Number(event.target.dataset.productId);
      removeFromCart(productId);
    }
  });

  cartItemsEl.addEventListener('input', (event) => {
    if (event.target.classList.contains('quantity-input')) {
      const productId = Number(event.target.dataset.productId);
      const newQuantity = Number(event.target.value);
      changeQuantity(productId, newQuantity);
    }
  });
}


function main() {
  renderProducts();
  renderCart();
  setupEventListeners();
}

main(); 