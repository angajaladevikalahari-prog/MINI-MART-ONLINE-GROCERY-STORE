const cart = [];
const cartBtn = document.getElementById("cart-btn");
const cartCount = document.getElementById("cart-count");
const cartSection = document.getElementById("cart-section");
const cartList = document.getElementById("cart-list");
const cartTotal = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");

// Add items to cart
document.querySelectorAll(".add-btn").forEach(button => {
  button.addEventListener("click", () => {
    const product = button.parentElement;
    const name = product.getAttribute("data-name");
    const price = parseFloat(product.getAttribute("data-price"));

    const existing = cart.find(item => item.name === name);
    if (existing) {
      existing.quantity++;
    } else {
      cart.push({ name, price, quantity: 1 });
    }

    updateCart();
  });
});

// Show/Hide Cart Section
cartBtn.addEventListener("click", () => {
  cartSection.classList.toggle("hidden");
});

// Update Cart Display
function updateCart() {
  cartList.innerHTML = "";
  let total = 0;
  let count = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;
    count += item.quantity;

    const li = document.createElement("li");
    li.innerHTML = `
      ${item.name} (x${item.quantity}) - $${(item.price * item.quantity).toFixed(2)}
      <button class="remove-btn">❌</button>
    `;

    li.querySelector(".remove-btn").addEventListener("click", () => {
      const index = cart.indexOf(item);
      cart.splice(index, 1);
      updateCart();
    });

    cartList.appendChild(li);
  });

  cartTotal.textContent = total.toFixed(2);
  cartCount.textContent = count;
}

// Checkout button
checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
  } else {
    alert("Thank you for shopping with MiniMart!");
    cart.length = 0;
    updateCart();
  }
});



