
# 🛒 E-Commerce Store

A full-stack E-Commerce Store web application built using HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB.

This project provides a simple online shopping experience where users can browse products, create accounts, log in securely, manage their shopping carts, place orders using Cash on Delivery (COD), and view their order history.

---

## 📌 Table of Contents

1. [Project Overview](#-project-overview)
2. [Project Objectives](#-project-objectives)
3. [Features](#-features)
4. [Technology Stack](#-technology-stack)
5. [Project Architecture](#-project-architecture)
6. [Project Folder Structure](#-project-folder-structure)
7. [Application Workflow](#-application-workflow)
8. [Database Models](#-database-models)
9. [API Documentation](#-api-documentation)
10. [Authentication and Security](#-authentication-and-security)
11. [Installation and Setup](#-installation-and-setup)
12. [Environment Variables](#-environment-variables)
13. [Running the Application](#-running-the-application)
14. [Testing](#-testing)
15. [Future Improvements](#-future-improvements)
16. [Learning Outcomes](#-learning-outcomes)
17. [Author](#-author)

---

## 📖 Project Overview

The E-Commerce Store is a full-stack web application designed to demonstrate the development of an online shopping platform.

Users can browse available products, view individual product details, register and log in, add products to their shopping cart, update quantities, and place orders.

The application also provides order history and individual order details so users can track their previous purchases.

The frontend communicates with a RESTful backend API, while MongoDB stores user, product, cart, and order information.

The project uses JWT-based authentication to protect user-specific operations.

---

## 🎯 Project Objectives

The main objectives of this project are:

- Build a functional e-commerce web application.
- Develop RESTful APIs using Node.js and Express.js.
- Understand frontend and backend integration.
- Perform database operations using MongoDB and Mongoose.
- Implement user registration and login.
- Secure protected routes using JWT authentication.
- Develop shopping cart functionality.
- Implement checkout and order processing.
- Manage product stock during order placement.
- Handle errors and validate user input.
- Build a responsive and user-friendly interface.

---

## ✨ Features

### 1. Product Management

- Display available products.
- View the complete product catalogue.
- View individual product details.
- Display product name, description, price, category, image, and stock.
- Show product availability.
- Display featured products on the home page.

### 2. User Authentication

- User registration.
- User login and logout.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected API routes.
- Retrieve the currently authenticated user's information.
- Authentication state management using browser localStorage.

### 3. Shopping Cart

- Add products to the shopping cart.
- View cart items.
- Increase or decrease product quantities.
- Remove products from the cart.
- Calculate item totals.
- Calculate cart subtotal.
- Display total item count.
- Validate product stock before updating cart quantities.

### 4. Checkout and Order Processing

- Enter shipping information.
- Validate customer details.
- Review cart items before placing an order.
- Cash on Delivery (COD) payment option.
- Create orders using MongoDB transactions.
- Verify product availability during checkout.
- Automatically decrease product stock after successful order placement.
- Clear the shopping cart after successful checkout.
- Display order confirmation.

### 5. Order History

- View previously placed orders.
- Display order ID.
- Display order date and total amount.
- View payment method and payment status.
- View current order status.
- Open individual order details.

### 6. Order Details

- View purchased products.
- View product quantities and prices.
- View shipping address.
- View order subtotal.
- View shipping fee.
- View final order total.
- View payment and order status.

### 7. User Interface

- Responsive design.
- Product cards and product details pages.
- Shopping cart interface.
- Checkout page.
- Order history and order details pages.
- Navigation links for Home, Products, Cart, and My Orders.
- Loading and error messages.
- Keyboard focus indicators.
- Reduced-motion accessibility support.

---

## 🛠️ Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| JavaScript | Frontend functionality |
| Fetch API | Backend API communication |
| LocalStorage | JWT and user information storage |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modelling |
| JWT | Authentication |
| bcryptjs | Password hashing |
| CORS | Cross-origin resource sharing |
| Helmet | HTTP security headers |
| express-rate-limit | API request rate limiting |
| dotenv | Environment variable management |

---

## 🏗️ Project Architecture

The application follows a frontend-backend architecture.

```text
                USER
                  |
                  v
          FRONTEND APPLICATION
          HTML + CSS + JavaScript
                  |
                  v
              Fetch API
                  |
                  v
             EXPRESS SERVER
                  |
          -------------------
          |        |        |
          v        v        v
        ROUTES  MIDDLEWARE CONTROLLERS
                            |
                            v
                         MONGOOSE
                            |
                            v
                       MONGODB ATLAS
```

### Backend Architecture

The backend follows a modular structure:

- **Routes:** Define API endpoints.
- **Middleware:** Handle authentication and request processing.
- **Controllers:** Handle incoming requests and responses.
- **Models:** Define MongoDB document structures using Mongoose.
- **Services:** Contain reusable business logic where required.
- **Config:** Contains database configuration.
- **Utils:** Contains reusable utility functions.

### Frontend Architecture

The frontend uses separate HTML, CSS, and JavaScript files.

- HTML provides individual application pages.
- CSS handles styling and responsive layouts.
- JavaScript manages user interactions.
- `api.js` handles communication with backend APIs.
- `auth.js` manages authentication-related functionality.
- Other JavaScript files handle products, cart, checkout, and orders.

---

## 📁 Project Folder Structure

```text
CodeAlpha_E-commerceStore/
│
├── backend/
│   │
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── cartController.js
│   │   ├── orderController.js
│   │   └── productController.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   ├── Cart.js
│   │   ├── Order.js
│   │   ├── Product.js
│   │   └── User.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── cartRoutes.js
│   │   ├── orderRoutes.js
│   │   └── productRoutes.js
│   │
│   ├── seeds/
│   │   └── seedProducts.js
│   │
│   ├── services/
│   │   └── orderService.js
│   │
│   ├── utils/
│   │   └── generateToken.js
│   │
│   ├── .env.example
│   ├── .gitignore
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   │
│   ├── css/
│   │   ├── auth.css
│   │   ├── cart.css
│   │   ├── checkout.css
│   │   ├── orders.css
│   │   ├── responsive.css
│   │   └── style.css
│   │
│   ├── js/
│   │   ├── api.js
│   │   ├── auth.js
│   │   ├── cart.js
│   │   ├── checkout.js
│   │   ├── order-details.js
│   │   ├── orders.js
│   │   ├── product-details.js
│   │   └── products.js
│   │
│   ├── index.html
│   ├── products.html
│   ├── product-details.html
│   ├── cart.html
│   ├── checkout.html
│   ├── login.html
│   ├── register.html
│   ├── order-history.html
│   ├── order-details.html
│   └── orders.html
│
└── README.md
```

---

## 🔄 Application Workflow

### 1. User Registration

1. User opens the registration page.
2. User enters name, email, and password.
3. Frontend sends registration details to the backend.
4. Backend validates the information.
5. Password is hashed using bcryptjs.
6. User information is stored in MongoDB.
7. Backend generates a JWT token.
8. Frontend stores the token and user information in localStorage.

### 2. User Login

1. User enters email and password.
2. Frontend sends login credentials to the backend.
3. Backend finds the user using the email address.
4. bcryptjs compares the submitted password with the stored password hash.
5. Backend generates a JWT token after successful authentication.
6. Frontend stores the token.

### 3. Product Browsing

1. Frontend requests products from the backend.
2. Backend retrieves product information from MongoDB.
3. Product information is returned as JSON.
4. Frontend dynamically displays product cards.
5. Users can open individual product details.

### 4. Shopping Cart

1. Authenticated user adds a product.
2. Frontend sends the product ID and quantity.
3. Backend verifies the JWT token.
4. Backend checks product availability and stock.
5. Cart information is created or updated in MongoDB.
6. Frontend displays updated cart information.

### 5. Checkout

1. User opens the checkout page.
2. Frontend loads cart information.
3. User enters shipping details.
4. Frontend sends checkout information to the backend.
5. Backend validates the shipping address.
6. Backend starts a MongoDB transaction.
7. Product stock is checked and updated.
8. An order is created.
9. Shopping cart is cleared.
10. Transaction is committed.
11. Frontend displays order confirmation.

### 6. Order History

1. Authenticated user opens My Orders.
2. Frontend requests the user's orders.
3. Backend retrieves orders belonging to that user.
4. Orders are displayed with their details.
5. User can open an individual order to view more information.

---

## 🗄️ Database Models

The application uses MongoDB with Mongoose.

### 1. User Model

Stores registered user information.

| Field | Description |
|---|---|
| name | User's name |
| email | Unique email address |
| password | Hashed password |
| createdAt | Account creation time |
| updatedAt | Last update time |

### 2. Product Model

Stores product information.

| Field | Description |
|---|---|
| name | Product name |
| description | Product description |
| price | Product price |
| image | Product image |
| category | Product category |
| stock | Available stock |
| createdAt | Creation time |
| updatedAt | Last update time |

### 3. Cart Model

Stores shopping cart information for each user.

| Field | Description |
|---|---|
| user | Reference to User |
| items | Array of cart items |
| items.product | Reference to Product |
| items.quantity | Product quantity |
| createdAt | Creation time |
| updatedAt | Last update time |

Each user has a separate cart.

### 4. Order Model

Stores completed order information.

| Field | Description |
|---|---|
| user | Reference to User |
| items | Purchased product snapshots |
| shippingAddress | Customer shipping information |
| subtotal | Total product amount |
| shippingFee | Shipping charge |
| total | Final order amount |
| paymentMethod | COD |
| paymentStatus | Pending or Paid |
| orderStatus | Placed, Processing, Shipped, Delivered, or Cancelled |
| createdAt | Order creation time |
| updatedAt | Last update time |

Order items preserve product information at the time of purchase.

---

## 🌐 API Documentation

Base URL:

```text
http://localhost:5000/api
```

### Authentication APIs

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/auth/register` | Register a new user | No |
| POST | `/auth/login` | Login user | No |
| GET | `/auth/me` | Get current user information | Yes |

### Product APIs

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| GET | `/products` | Get all products | No |
| GET | `/products/:id` | Get product by ID | No |

### Shopping Cart APIs

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| GET | `/cart` | Get user's cart | Yes |
| POST | `/cart` | Add product to cart | Yes |
| PATCH | `/cart/:productId` | Update product quantity | Yes |
| DELETE | `/cart/:productId` | Remove product from cart | Yes |

### Order APIs

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/orders/checkout` | Place an order | Yes |
| GET | `/orders/my-orders` | Get user's order history | Yes |
| GET | `/orders/:orderId` | Get individual order details | Yes |

### Health Check API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check API and database connection |

### Authentication Header

Protected APIs require a JWT token in the Authorization header.

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## 🔐 Authentication and Security

The application implements multiple security measures:

### Password Security

- Passwords are hashed using bcryptjs.
- Plain-text passwords are not stored in the database.
- Password comparison is performed during login.

### JWT Authentication

- JWT tokens are generated after successful registration and login.
- Protected routes require a valid token.
- Authentication middleware verifies tokens.
- User-specific cart and order operations are protected.

### Backend Security

- Helmet is used to set security-related HTTP headers.
- CORS controls permitted frontend origins.
- express-rate-limit helps prevent excessive API requests.
- JSON request body size is limited.
- Input validation is performed for important operations.
- Centralized error handling provides consistent API responses.
- MongoDB transactions help maintain consistency during checkout.

### Data Protection

- Users can access only their own cart and orders.
- Product stock is checked before order placement.
- Conditional stock updates help prevent orders exceeding available stock.

---

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### Prerequisites

Install the following:

- Node.js
- npm
- MongoDB Atlas account or a compatible MongoDB database
- Git
- Visual Studio Code
- Live Server extension for VS Code (or another static frontend server)

### Step 1: Clone the Repository

```bash
git clone https://github.com/anees10z/CodeAlpha_E-commerceStore.git
```

```bash
cd CodeAlpha_E-commerceStore
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file inside the backend folder.

Use the following configuration:

```env
PORT=5000
NODE_ENV=development

MONGO_URI=your_mongodb_connection_string

FRONTEND_URL=http://localhost:5500,http://127.0.0.1:5500

JWT_SECRET=your_secure_secret_key
```

Replace the placeholder values with your own configuration.

**Important:** Never upload your actual `.env` file or database credentials to GitHub.

### Step 4: Configure MongoDB

1. Create a MongoDB Atlas account.
2. Create a MongoDB cluster.
3. Configure database access.
4. Configure network access.
5. Copy your MongoDB connection string.
6. Add it to `MONGO_URI` in the backend `.env` file.

MongoDB Atlas supports the replica-set functionality required for the checkout transaction.

### Step 5: Add Product Data

The project includes a product seeding script.

Run:

```bash
npm run seed
```

This executes:

```text
backend/seeds/seedProducts.js
```

Use the seed script to populate the product collection.

---

## ▶️ Running the Application

### Start the Backend

Open a terminal:

```bash
cd backend
npm run dev
```

The backend starts on:

```text
http://localhost:5000
```

### Check Backend Health

Open the following URL in your browser:

```text
http://localhost:5000/api/health
```

A successful response indicates that the API is running and reports the database connection status.

### Start the Frontend

1. Open the `frontend` folder in VS Code.
2. Open `index.html`.
3. Right-click and select **Open with Live Server**.
4. The frontend will be available at the Live Server address, normally:

```text
http://localhost:5500
```

Make sure the frontend API base URL in `frontend/js/api.js` points to your running backend.

For local development, it should point to:

```text
http://localhost:5000/api
```

Also make sure the frontend origin is included in `FRONTEND_URL`.

---

## 🧪 Testing

The application can be tested through the browser and terminal using curl.

### Backend Health Test

```bash
curl http://localhost:5000/api/health
```

### Get All Products

```bash
curl http://localhost:5000/api/products
```

### Register a User

```bash
curl -X POST http://localhost:5000/api/auth/register \
-H "Content-Type: application/json" \
-d '{"name":"Test User","email":"test@example.com","password":"test123"}'
```

### Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
-H "Content-Type: application/json" \
-d '{"email":"test@example.com","password":"test123"}'
```

For protected API testing, use the JWT token returned by login:

```bash
curl http://localhost:5000/api/auth/me \
-H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Functional Testing Checklist

- [ ] Home page loads successfully.
- [ ] Product listing works.
- [ ] Product details page works.
- [ ] User registration works.
- [ ] User login works.
- [ ] Protected routes reject unauthenticated requests.
- [ ] Products can be added to the cart.
- [ ] Cart quantities can be updated.
- [ ] Products can be removed from the cart.
- [ ] Cart totals are calculated correctly.
- [ ] Checkout validates shipping details.
- [ ] COD order placement works.
- [ ] Product stock is updated after successful checkout.
- [ ] Cart is cleared after successful checkout.
- [ ] Order history displays correctly.
- [ ] Individual order details display correctly.
- [ ] Logout works.
- [ ] Responsive layout works on smaller screens.

---

## 🚀 Future Improvements

The following features can be considered for future versions:

- Online payment gateway integration.
- Admin dashboard.
- Admin product management.
- Product search and filtering.
- Product reviews and ratings.
- Wishlist functionality.
- Order cancellation and refund workflow.
- Email notifications.
- Pagination for product listings.
- Advanced product recommendations.

---

## 🎓 Learning Outcomes

Through this project, I gained practical experience in:

- Building a full-stack web application.
- Creating RESTful APIs with Express.js.
- Connecting frontend JavaScript with backend APIs.
- Working with MongoDB and Mongoose.
- Designing database schemas and relationships.
- Implementing JWT authentication.
- Hashing passwords using bcryptjs.
- Building protected routes and middleware.
- Managing shopping cart operations.
- Implementing checkout and order processing.
- Using MongoDB transactions.
- Managing product inventory and stock.
- Handling API errors and validation.
- Improving application security.
- Creating responsive frontend interfaces.
- Organizing code using a modular project structure.

---

## 👨‍💻 Author

**Muhammad Anees Khan**

B.Tech – Computer Science and Engineering

GitHub: [@anees10z](https://github.com/anees10z)

---

## 📄 Project Information

**Project Name:** E-Commerce Store

**Project Type:** Full-Stack Web Development

**Internship:** CodeAlpha

**Assignment:** Task 3 – E-Commerce Store

**Status:** Completed

---

⭐ If you find this project useful, consider giving the repository a star!
