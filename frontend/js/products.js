const productList = document.getElementById("product-list");

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

function escapeHTML(value = "") {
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

function createProductCard(product) {
  const outOfStock = product.stock < 1;

  return `
    <article class="product-card">
      <a href="product-details.html?id=${encodeURIComponent(product._id)}">
        <div class="product-image">
          <img
            src="${escapeHTML(product.image)}"
            alt="${escapeHTML(product.name)}"
            loading="lazy"
          >
          ${outOfStock
            ? '<span class="stock-badge out">Out of Stock</span>'
            : '<span class="stock-badge">In Stock</span>'}
        </div>
      </a>

      <div class="product-info">
        <span class="category">${escapeHTML(product.category)}</span>

        <h3>${escapeHTML(product.name)}</h3>

        <p class="product-description">
          ${escapeHTML(product.description)}
        </p>

        <div class="product-bottom">
          <span class="price">${formatPrice(product.price)}</span>

          <a
            class="small-btn"
            href="product-details.html?id=${encodeURIComponent(product._id)}"
          >
            View
          </a>
        </div>

        <button
          class="add-cart-btn"
          data-add-cart="${escapeHTML(product._id)}"
          ${outOfStock ? "disabled" : ""}
        >
          ${outOfStock ? "Out of Stock" : "Add to Cart"}
        </button>
      </div>
    </article>
  `;
}

async function loadProducts() {
  if (!productList) return;

  try {
    const data = await apiRequest("/products");

    if (!data.products || !data.products.length) {
      productList.innerHTML = `
        <div class="empty-state">
          <h3>No products available</h3>
          <p>Please check again later.</p>
        </div>
      `;
      return;
    }

    const isHomePage =
      window.location.pathname.endsWith("/index.html") ||
      window.location.pathname.endsWith("/");

    const products = isHomePage
      ? data.products.slice(0, 4)
      : data.products;

    productList.innerHTML = products
      .map(createProductCard)
      .join("");

  } catch (error) {
    productList.innerHTML = `
      <p class="error-message">
        ${escapeHTML(error.message)}. Please try again later.
      </p>
    `;
  }
}

// Handle Add to Cart buttons.
if (productList) {
  productList.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-add-cart]");

    if (!button) return;

    const productId = button.dataset.addCart;

    if (!localStorage.getItem("token")) {
      const shouldLogin = confirm(
        "Please login to add products to your cart. Go to login page?"
      );

      if (shouldLogin) {
        window.location.href = "login.html";
      }

      return;
    }

    button.disabled = true;
    button.textContent = "Adding...";

    try {
      await window.addProductToCart(productId);

      button.textContent = "Added ✓";

      setTimeout(() => {
        button.disabled = false;
        button.textContent = "Add to Cart";
      }, 1200);

    } catch (error) {
      alert(error.message);

      button.disabled = false;
      button.textContent = "Add to Cart";
    }
  });
}

loadProducts();