
const ordersContainer = document.getElementById("orders-container");
const ordersMessage = document.getElementById("orders-message");

const ordersCurrency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

function ordersEscapeHTML(value = "") {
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

function formatOrderDate(date) {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return parsedDate.toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function getStatusClass(status) {
  const classes = {
    Placed: "status-placed",
    Processing: "status-processing",
    Shipped: "status-shipped",
    Delivered: "status-delivered",
    Cancelled: "status-cancelled",
  };

  return classes[status] || "status-default";
}

function showOrdersMessage(message, type = "error") {
  ordersMessage.hidden = false;
  ordersMessage.className = `orders-message ${type}`;
  ordersMessage.textContent = message;
}

function renderOrders(orders) {
  if (!orders.length) {
    ordersContainer.innerHTML = `
      <div class="orders-empty">
        <div class="orders-empty-icon">📦</div>
        <h2>No orders yet</h2>
        <p>Your placed orders will appear here.</p>
        <a href="products.html" class="btn">Explore Products</a>
      </div>
    `;
    return;
  }

  ordersContainer.innerHTML = `
    <div class="orders-list">
      ${orders.map((order) => {
        const previewItems = order.items
          .slice(0, 3)
          .map((item) => `
            <div class="order-preview-item">
              <img
                src="${ordersEscapeHTML(item.image)}"
                alt="${ordersEscapeHTML(item.name)}"
              >
              <div>
                <strong>${ordersEscapeHTML(item.name)}</strong>
                <span>Qty: ${Number(item.quantity)}</span>
              </div>
            </div>
          `)
          .join("");

        const remaining = order.items.length - 3;

        return `
          <article class="order-card">
            <div class="order-card-top">
              <div>
                <span class="order-label">ORDER ID</span>
                <strong class="order-id">
                  ${ordersEscapeHTML(order._id)}
                </strong>
              </div>

              <span class="order-status ${getStatusClass(order.orderStatus)}">
                ${ordersEscapeHTML(order.orderStatus)}
              </span>
            </div>

            <div class="order-card-meta">
              <span>Placed: ${formatOrderDate(order.createdAt)}</span>
              <span>${Number(order.items.length)} product(s)</span>
              <strong>${ordersCurrency.format(order.totalAmount)}</strong>
            </div>

            <div class="order-preview">
              ${previewItems}
              ${remaining > 0
                ? `<p class="remaining-items">+ ${remaining} more item(s)</p>`
                : ""}
            </div>

            <div class="order-card-bottom">
              <span>
                ${ordersEscapeHTML(order.paymentMethod)} ·
                ${ordersEscapeHTML(order.paymentStatus)}
              </span>

              <a
                class="order-details-link"
                href="order-details.html?id=${encodeURIComponent(order._id)}"
              >
                View Details →
              </a>
            </div>
          </article>
        `;
      }).join("")}
    </div>
  `;
}

async function loadMyOrders() {
  if (!localStorage.getItem("token")) {
    window.location.href = "login.html";
    return;
  }

  try {
    const data = await apiRequest("/orders/my-orders");
    renderOrders(data.orders || []);
  } catch (error) {
    if (error.status === 401) {
      window.location.href = "login.html";
      return;
    }

    ordersContainer.innerHTML = `
      <div class="orders-empty">
        <h2>Unable to load orders</h2>
        <p>${ordersEscapeHTML(error.message)}</p>
        <button class="btn" id="retry-orders" type="button">
          Try Again
        </button>
      </div>
    `;

    document.getElementById("retry-orders")?.addEventListener(
      "click",
      loadMyOrders
    );
  }
}

document.addEventListener("DOMContentLoaded", loadMyOrders);
