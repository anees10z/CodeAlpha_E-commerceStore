
const productList = document.getElementById("product-list");

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

function createProductCard(product) {
  return `
    <article class="product-card">
      <a href="product-details.html?id=${product._id}">
        <div class="product-image">
          <img
            src="${product.image}"
            alt="${product.name}"
            loading="lazy"
          >
        </div>
      </a>

      <div class="product-info">
        <span class="category">${product.category}</span>
        <h3>${product.name}</h3>
        <p class="product-description">${product.description}</p>

        <div class="product-bottom">
          <span class="price">${formatPrice(product.price)}</span>
          <a
            class="small-btn"
            href="product-details.html?id=${product._id}"
          >
            View
          </a>
        </div>
      </div>
    </article>
  `;
}

async function loadProducts() {
  try {
    const data = await apiRequest("/products");

    if (!data.products.length) {
      productList.innerHTML = "<p>No products available.</p>";
      return;
    }

    // Homepage displays first 4 products.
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
        ${error.message}. Please try again later.
      </p>
    `;
  }
}

loadProducts();
