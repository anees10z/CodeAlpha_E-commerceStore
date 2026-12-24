
const checkoutCurrency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

function checkoutEscapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
}

const checkoutForm = document.getElementById("checkout-form");
const checkoutMessage = document.getElementById("checkout-message");
const checkoutItems = document.getElementById("checkout-items");
const checkoutLayout = document.getElementById("checkout-layout");
const placeOrderButton = document.getElementById("place-order-btn");

let checkoutCart = null;
let checkoutSubmitting = false;

function showCheckoutMessage(message, type = "error") {
  checkoutMessage.hidden = false;
  checkoutMessage.className = `checkout-message ${type}`;
  checkoutMessage.textContent = message;
}

function renderCheckoutCart(cart) {
  checkoutCart = cart;

  if (!cart || !cart.items || cart.items.length === 0) {
    checkoutItems.innerHTML = `
      <p>Your cart is empty.</p>
      <a href="products.html">Explore products</a>
    `;

    document.getElementById("checkout-subtotal").textContent =
      checkoutCurrency.format(0);

    document.getElementById("checkout-total").textContent =
      checkoutCurrency.format(0);

    placeOrderButton.disabled = true;
    return;
  }

  checkoutItems.innerHTML = cart.items.map((item) => `
    <div class="checkout-item">
      <div>
        <strong>${checkoutEscapeHTML(item.product.name)}</strong>
        <span>Qty: ${Number(item.quantity)}</span>
      </div>
      <strong>${checkoutCurrency.format(item.itemTotal)}</strong>
    </div>
  `).join("");

  document.getElementById("checkout-subtotal").textContent =
    checkoutCurrency.format(cart.subtotal);

  document.getElementById("checkout-total").textContent =
    checkoutCurrency.format(cart.total);

  placeOrderButton.disabled = false;
}

async function loadCheckoutCart() {
  if (!localStorage.getItem("token")) {
    window.location.href = "login.html";
    return;
  }

  try {
    const data = await apiRequest("/cart");
    renderCheckoutCart(data.cart);
  } catch (error) {
    showCheckoutMessage(error.message);

    if (error.status === 401) {
      window.location.href = "login.html";
    }
  }
}

checkoutForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (checkoutSubmitting) return;

  if (!localStorage.getItem("token")) {
    window.location.href = "login.html";
    return;
  }

  if (!checkoutCart || !checkoutCart.items?.length) {
    showCheckoutMessage("Your cart is empty. Add products before checkout.");
    return;
  }

  if (!checkoutForm.reportValidity()) return;

  const formData = new FormData(checkoutForm);

  const shippingAddress = {
    fullName: String(formData.get("fullName") || "").trim(),
    phone: String(formData.get("phone") || "").trim(),
    addressLine: String(formData.get("addressLine") || "").trim(),
    city: String(formData.get("city") || "").trim(),
    state: String(formData.get("state") || "").trim(),
    postalCode: String(formData.get("postalCode") || "").trim(),
    country: String(formData.get("country") || "").trim(),
  };

  checkoutSubmitting = true;
  placeOrderButton.disabled = true;
  placeOrderButton.textContent = "Placing Order...";
  checkoutMessage.hidden = true;

  try {
    const data = await apiRequest("/orders/checkout", {
      method: "POST",
      body: JSON.stringify({ shippingAddress }),
    });

    checkoutForm.reset();
    document.getElementById("country").value = "India";

    checkoutLayout.innerHTML = `
      <section class="order-success">
        <div class="success-icon">✓</div>
        <p class="eyebrow">ORDER CONFIRMED</p>
        <h2>Thank you for your order!</h2>
        <p>${checkoutEscapeHTML(data.message)}</p>
        <div class="success-details">
          <p><strong>Order ID:</strong> ${checkoutEscapeHTML(data.order._id)}</p>
          <p><strong>Total:</strong> ${checkoutCurrency.format(data.order.totalAmount)}</p>
          <p><strong>Payment:</strong> Cash on Delivery</p>
          <p><strong>Status:</strong> ${checkoutEscapeHTML(data.order.orderStatus)}</p>
        </div>
        <a href="products.html" class="btn">Continue Shopping</a>
        <a href="cart.html" class="back-to-cart">View Cart</a>
      </section>
    `;

    window.updateCartBadge?.(0);
  } catch (error) {
    showCheckoutMessage(error.message);

    if (error.status === 401) {
      window.location.href = "login.html";
      return;
    }

    // Reload the cart so the user sees the latest stock and quantities.
    await loadCheckoutCart();
  } finally {
    checkoutSubmitting = false;

    if (placeOrderButton.isConnected) {
      placeOrderButton.disabled = false;
      placeOrderButton.textContent = "Place Order";
    }
  }
});

document.addEventListener("DOMContentLoaded", loadCheckoutCart);
