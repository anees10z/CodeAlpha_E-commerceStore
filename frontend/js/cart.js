
const formatCartPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(price) || 0);

function escapeCartHTML(value = "") {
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

const cartContainer = document.getElementById("cart-container");

let currentCart = null;
let cartActionInProgress = false;

function updateCartBadge(itemCount = 0) {
  const cartLink = document.querySelector('nav a[href="cart.html"]');

  if (!cartLink) return;

  let badge = cartLink.querySelector(".cart-count");

  if (!badge) {
    badge = document.createElement("span");
    badge.className = "cart-count";
    cartLink.appendChild(badge);
  }

  const count = Math.max(0, Number(itemCount) || 0);

  badge.textContent = String(count);
  badge.style.display = count > 0 ? "inline-flex" : "none";
}

function showCartMessage(title, message, actionHTML = "") {
  if (!cartContainer) return;

  cartContainer.innerHTML = `
    <div class="cart-empty">
      <h2>${escapeCartHTML(title)}</h2>
      <p>${escapeCartHTML(message)}</p>
      ${actionHTML}
    </div>
  `;
}

async function addProductToCart(productId) {
  if (!localStorage.getItem("token")) {
    window.location.href = "login.html";
    throw new Error("Please login to add products to your cart.");
  }

  const data = await apiRequest("/cart", {
    method: "POST",
    body: JSON.stringify({
      productId,
      quantity: 1,
    }),
  });

  if (data.cart) {
    updateCartBadge(data.cart.itemCount);

    if (cartContainer) {
      currentCart = data.cart;
      renderCart(currentCart);
    }
  }

  return data;
}

window.addProductToCart = addProductToCart;
window.updateCartBadge = updateCartBadge;

async function loadCart() {
  if (!cartContainer) return;

  if (!localStorage.getItem("token")) {
    currentCart = null;
    updateCartBadge(0);

    showCartMessage(
      "Login Required",
      "Please login to view your shopping cart.",
      '<a href="login.html" class="btn">Login Now</a>'
    );

    return;
  }

  cartContainer.innerHTML = `
    <div class="cart-loading">
      <div class="loader"></div>
      <p>Loading your cart...</p>
    </div>
  `;

  try {
    const data = await apiRequest("/cart");

    currentCart = data.cart;
    updateCartBadge(currentCart.itemCount);
    renderCart(currentCart);
  } catch (error) {
    if (error.status === 401) {
      currentCart = null;
      updateCartBadge(0);

      showCartMessage(
        "Session Expired",
        "Please login again to view your cart.",
        '<a href="login.html" class="btn">Login Now</a>'
      );

      return;
    }

    showCartMessage(
      "Unable to load cart",
      error.message,
      '<button class="btn" type="button" data-action="retry">Try Again</button>'
    );
  }
}

function renderCart(cart) {
  if (!cartContainer || !cart) return;

  updateCartBadge(cart.itemCount);

  if (!cart.items || cart.items.length === 0) {
    cartContainer.innerHTML = `
      <div class="cart-empty">
        <div class="empty-icon">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything yet.</p>
        <a href="products.html" class="btn">Explore Products</a>
      </div>
    `;
    return;
  }

  const cartItemsHTML = cart.items.map((item) => {
    const product = item.product;

    return `
      <article class="cart-item">
        <a
          href="product-details.html?id=${encodeURIComponent(product._id)}"
          class="cart-item-image"
        >
          <img
            src="${escapeCartHTML(product.image)}"
            alt="${escapeCartHTML(product.name)}"
          >
        </a>

        <div class="cart-item-info">
          <span class="category">
            ${escapeCartHTML(product.category)}
          </span>

          <h3>${escapeCartHTML(product.name)}</h3>

          <p class="cart-unit-price">
            ${formatCartPrice(product.price)} each
          </p>

          <p class="cart-stock">
            ${Number(product.stock)} available
          </p>

          <div class="quantity-control">
            <button
              type="button"
              data-action="decrease"
              data-product-id="${product._id}"
              ${item.quantity <= 1 ? "disabled" : ""}
              aria-label="Decrease quantity"
            >−</button>

            <span>${Number(item.quantity)}</span>

            <button
              type="button"
              data-action="increase"
              data-product-id="${product._id}"
              ${item.quantity >= product.stock ? "disabled" : ""}
              aria-label="Increase quantity"
            >+</button>
          </div>
        </div>

        <div class="cart-item-right">
          <strong>${formatCartPrice(item.itemTotal)}</strong>

          <button
            type="button"
            class="remove-btn"
            data-action="remove"
            data-product-id="${product._id}"
          >
            Remove
          </button>
        </div>
      </article>
    `;
  }).join("");

  cartContainer.innerHTML = `
    <div class="cart-layout">
      <section class="cart-products">
        <div class="cart-section-heading">
          <div>
            <h2>Shopping Cart</h2>
            <p>${Number(cart.itemCount)} item(s) in your cart</p>
          </div>

          <a href="products.html" class="continue-shopping">
            Continue Shopping →
          </a>
        </div>

        <div class="cart-items-list">
          ${cartItemsHTML}
        </div>
      </section>

      <aside class="cart-summary">
        <h2>Order Summary</h2>

        <div class="summary-row">
          <span>Items (${Number(cart.itemCount)})</span>
          <span>${formatCartPrice(cart.subtotal)}</span>
        </div>

        <div class="summary-row">
          <span>Shipping</span>
          <span class="free-shipping">Free</span>
        </div>

        <div class="summary-divider"></div>

        <div class="summary-row summary-total">
          <strong>Total</strong>
          <strong>${formatCartPrice(cart.total)}</strong>
        </div>

        <button
          type="button"
          class="checkout-placeholder"
          disabled
        >
          Checkout – Coming in Next Phase
        </button>

        <p class="secure-note">
          Your cart is saved securely to your account.
        </p>
      </aside>
    </div>
  `;
}

if (cartContainer) {
  cartContainer.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-action]");

    if (!button || cartActionInProgress) return;

    const action = button.dataset.action;

    if (action === "retry") {
      await loadCart();
      return;
    }

    const productId = button.dataset.productId;

    if (!productId || !currentCart) return;

    const item = currentCart.items.find(
      (entry) => entry.product._id === productId
    );

    if (!item && action !== "retry") return;

    let newQuantity = item?.quantity;

    if (action === "increase") {
      newQuantity += 1;
    } else if (action === "decrease") {
      newQuantity -= 1;
    }

    if (
      (action === "increase" || action === "decrease") &&
      (newQuantity < 1 || newQuantity > item.product.stock)
    ) {
      return;
    }

    if (action !== "increase" && action !== "decrease" && action !== "remove") {
      return;
    }

    if (
      action === "remove" &&
      !window.confirm("Are you sure you want to remove this product?")
    ) {
      return;
    }

    cartActionInProgress = true;
    button.disabled = true;

    try {
      let data;

      if (action === "increase" || action === "decrease") {
        data = await apiRequest(
          `/cart/${encodeURIComponent(productId)}`,
          {
            method: "PATCH",
            body: JSON.stringify({ quantity: newQuantity }),
          }
        );
      } else {
        data = await apiRequest(
          `/cart/${encodeURIComponent(productId)}`,
          {
            method: "DELETE",
          }
        );
      }

      currentCart = data.cart;
      renderCart(currentCart);
    } catch (error) {
      alert(error.message);

      // Refresh only after a failed mutation, so UI can recover
      // if the server state changed independently.
      await loadCart();
    } finally {
      cartActionInProgress = false;
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  if (cartContainer) {
    // Cart page: exactly one initial cart request.
    loadCart();
  } else if (localStorage.getItem("token")) {
    // Other pages: one request to populate the badge.
    apiRequest("/cart")
      .then((data) => updateCartBadge(data.cart.itemCount))
      .catch((error) => {
        if (error.status === 401) {
          updateCartBadge(0);
        }
      });
  } else {
    updateCartBadge(0);
  }
});

window.loadCart = loadCart;
