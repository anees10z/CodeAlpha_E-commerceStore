
const detailContainer = document.getElementById(
  "order-detail-container"
);
const detailMessage = document.getElementById(
  "order-detail-message"
);

const detailCurrency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

function detailEscapeHTML(value = "") {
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

function detailDate(date) {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return parsedDate.toLocaleString("en-IN", {
    dateStyle: "long",
    timeStyle: "short",
  });
}

function detailStatusClass(status) {
  const classes = {
    Placed: "status-placed",
    Processing: "status-processing",
    Shipped: "status-shipped",
    Delivered: "status-delivered",
    Cancelled: "status-cancelled",
  };

  return classes[status] || "status-default";
}

function showDetailMessage(message, type = "error") {
  detailMessage.hidden = false;
  detailMessage.className = `orders-message ${type}`;
  detailMessage.textContent = message;
}

function renderOrderDetails(order) {
  const address = order.shippingAddress;

  const itemsHTML = order.items.map((item) => `
    <article class="detail-item">
      <img
        src="${detailEscapeHTML(item.image)}"
        alt="${detailEscapeHTML(item.name)}"
      >

      <div class="detail-item-info">
        <h3>${detailEscapeHTML(item.name)}</h3>
        <p>Quantity: ${Number(item.quantity)}</p>
        <p>${detailCurrency.format(item.price)} each</p>
      </div>

      <strong>${detailCurrency.format(item.itemTotal)}</strong>
    </article>
  `).join("");

  detailContainer.innerHTML = `
    <div class="order-detail-grid">
      <section class="order-detail-main">
        <div class="detail-section-heading">
          <div>
            <span class="order-label">ORDER ID</span>
            <h2>${detailEscapeHTML(order._id)}</h2>
            <p>Placed on ${detailDate(order.createdAt)}</p>
          </div>

          <span class="order-status ${detailStatusClass(order.orderStatus)}">
            ${detailEscapeHTML(order.orderStatus)}
          </span>
        </div>

        <div class="detail-panel">
          <h2>Items Ordered</h2>
          <div class="detail-items-list">
            ${itemsHTML}
          </div>
        </div>

        <div class="detail-panel">
          <h2>Delivery Address</h2>

          <div class="shipping-address">
            <strong>${detailEscapeHTML(address.fullName)}</strong>
            <p>${detailEscapeHTML(address.phone)}</p>
            <p>${detailEscapeHTML(address.addressLine)}</p>
            <p>
              ${detailEscapeHTML(address.city)},
              ${detailEscapeHTML(address.state)}
              - ${detailEscapeHTML(address.postalCode)}
            </p>
            <p>${detailEscapeHTML(address.country)}</p>
          </div>
        </div>
      </section>

      <aside class="detail-sidebar">
        <div class="detail-panel">
          <h2>Order Summary</h2>

          <div class="detail-summary-row">
            <span>Subtotal</span>
            <strong>${detailCurrency.format(order.subtotal)}</strong>
          </div>

          <div class="detail-summary-row">
            <span>Shipping</span>
            <strong>${detailCurrency.format(order.shippingFee)}</strong>
          </div>

          <div class="detail-summary-row detail-total">
            <span>Total</span>
            <strong>${detailCurrency.format(order.totalAmount)}</strong>
          </div>
        </div>

        <div class="detail-panel">
          <h2>Payment Information</h2>

          <div class="detail-summary-row">
            <span>Method</span>
            <strong>${detailEscapeHTML(order.paymentMethod)}</strong>
          </div>

          <div class="detail-summary-row">
            <span>Payment Status</span>
            <strong>${detailEscapeHTML(order.paymentStatus)}</strong>
          </div>

          <div class="detail-summary-row">
            <span>Order Status</span>
            <strong>${detailEscapeHTML(order.orderStatus)}</strong>
          </div>
        </div>

        <a href="order-history.html" class="btn details-back-button">
          Back to My Orders
        </a>
      </aside>
    </div>
  `;
}

async function loadOrderDetails() {
  if (!localStorage.getItem("token")) {
    window.location.href = "login.html";
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const orderId = params.get("id");

  if (!orderId) {
    detailContainer.innerHTML = "";
    showDetailMessage("Order ID is missing.");
    return;
  }

  try {
    const data = await apiRequest(
      `/orders/${encodeURIComponent(orderId)}`
    );

    renderOrderDetails(data.order);
  } catch (error) {
    if (error.status === 401) {
      window.location.href = "login.html";
      return;
    }

    detailContainer.innerHTML = "";
    showDetailMessage(error.message);
  }
}

document.addEventListener("DOMContentLoaded", loadOrderDetails);
