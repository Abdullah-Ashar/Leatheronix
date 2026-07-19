# Leatheronix 👜

![Leatheronix Banner](./screenshots/banner.png)

A full-stack **MERN eCommerce application** built for a premium leather products store.

Leatheronix provides a complete online shopping experience with secure authentication, product management, shopping cart, order processing, cloud-based image uploads, and a powerful admin dashboard.

---

## 🚀 Live Demo

Coming Soon

---

## ✨ Features

## 👤 User Features

- User registration and login
- JWT-based authentication
- Protected routes
- Browse leather products
- Product details page
- Add products to cart
- Update cart quantity
- Remove items from cart
- Checkout system
- Place orders
- View order history
- Manage user profile

---

## 🛠 Admin Features

- Admin authentication
- Admin dashboard
- Product management
- Add new products
- Update existing products
- Delete products
- Manage users
- View all orders
- Update order status
- Sales analytics

---

## ⚡ Additional Features

- Cloudinary image uploads
- RESTful API architecture
- Redux Toolkit state management
- Responsive UI design
- MongoDB Atlas database
- Secure API routes
- Role-based authorization

---

# 🖥 Screenshots

## Home Page

![Home Page](./screenshots/home.png)

## Product Listing

![Products](./screenshots/products.png)

## Product Details

![Product Details](./screenshots/product-details.png)

## Shopping Cart

![Cart](./screenshots/cart.png)

## Admin Dashboard

![Admin Dashboard](./screenshots/admin-dashboard.png)

---

# 🛠 Tech Stack

## Frontend

- React.js
- Redux Toolkit
- React Router
- JavaScript ES6+
- CSS3

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

## Tools & Services

- Cloudinary
- MongoDB Atlas
- Postman
- Git & GitHub
- VS Code

---

# 📂 Project Structure

```
Leatheronix/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── server.js
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── admin/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── redux/
│       └── styles/
│
└── README.md
```

---

# ⚙️ Installation & Setup

## 1. Clone Repository

```bash
git clone https://github.com/Abdullah-Ashar/Leatheronix.git
```

Navigate into the project:

```bash
cd Leatheronix
```

---

# Backend Setup

Go to backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
```

Run backend server:

```bash
npm run dev
```

---

# Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start React application:

```bash
npm start
```

---

# 🔗 API Endpoints

## Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/users` | Get users (Admin) |

---

## Products

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Get all products |
| POST | `/api/products` | Create product |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |

---

## Orders

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/orders` | Create order |
| GET | `/api/orders` | Get all orders |
| GET | `/api/orders/myorders` | User orders |
| PUT | `/api/orders/:id/status` | Update order status |

---

# 🔮 Future Improvements

- Online payment gateway integration
- Product reviews and ratings
- Wishlist functionality
- Advanced search and filtering
- Email notifications
- More advanced analytics
- Product recommendations

---

# 👨‍💻 Author

## Abdullah Ashar

GitHub:
https://github.com/Abdullah-Ashar

LinkedIn:
Add your LinkedIn profile

---

# ⭐ Support

If you like this project, consider giving it a star on GitHub.
