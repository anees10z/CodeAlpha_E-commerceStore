const detailsContainer = document.getElementById("product-details");

const productId = new URLSearchParams(
  window.location.search
).get("id");

const formatDetailPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

function escapeDetailHTML(value = "") {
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

async function loadProductDetails() {
  if (!productId) {
    detailsContainer.innerHTML = `
      <div class="empty-state">
        <h2>Product ID is missing.</h2>
        <a href="products.html" class="btn">Browse Products</a>
      </div>
    `;
    return;
  }

  try {
    const data = await apiRequest(
      `/products/${encodeURIComponent(productId)}`
    );

    const product = data.product;

    const outOfStock = product.stock < 1;

    detailsContainer.innerHTML = `
      <div class="details-image">
        <img
          src="${escapeDetailHTML(product.image)}"
          alt="${escapeDetailHTML(product.name)}"
        >
      </div>

      <div class="details-info">
        <span class="category">
          ${escapeDetailHTML(product.category)}
        </span>

        <h1>${escapeDetailHTML(product.name)}</h1>

        <p>${escapeDetailHTML(product.description)}</p>

        <h2 class="price">
          ${formatDetailPrice(product.price)}
        </h2>

        <p class="stock ${outOfStock ? "out-of-stock" : "in-stock"}">
          ${outOfStock
            ? "Currently out of stock"
            : `${product.stock} items available`}
        </p>

        <div class="details-actions">
          <button
            type="button"
            class="btn add-cart-btn details-add-btn"
            id="detailsAddButton"
            ${outOfStock ? "disabled" : ""}
          >
            ${outOfStock ? "Out of Stock" : "Add to Cart"}
          </button>

          <a href="products.html" class="details-back">
            ← Back to Products
          </a>
        </div>

        <div class="product-benefits">
          <div>✓ Secure shopping</div>
          <div>✓ Quality products</div>
          <div>✓ Easy cart management</div>
        </div>
      </div>
    `;

    const addButton = document.getElementById(
      "detailsAddButton"
    );

    if (addButton && !outOfStock) {
      addButton.addEventListener("click", async () => {
        if (!localStorage.getItem("token")) {
          const shouldLogin = confirm(
            "Please login to add products to your cart. Go to login page?"
          );

          if (shouldLogin) {
            window.location.href = "login.html";
          }

          return;
        }

        addButton.disabled = true;
        addButton.textContent = "Adding...";

        try {
          await window.addProductToCart(product._id);

          addButton.textContent = "Added to Cart ✓";

          setTimeout(() => {
            addButton.disabled = false;
            addButton.textContent = "Add to Cart";
          }, 1200);

        } catch (error) {
          alert(error.message);

          addButton.disabled = false;
          addButton.textContent = "Add to Cart";
        }
      });
    }

  } catch (error) {
    detailsContainer.innerHTML = `
      <div class="empty-state">
        <h2>Unable to load product</h2>
        <p>${escapeDetailHTML(error.message)}</p>
        <a href="products.html" class="btn">Browse Products</a>
      </div>
    `;
  }
}

loadProductDetails();