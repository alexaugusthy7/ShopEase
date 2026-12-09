# ShopEase – MERN Stack E-Commerce Platform

A full-stack e-commerce web application inspired by modern online shopping platforms. ShopEase allows users to browse products, manage their shopping cart and wishlist, place orders, and make payments. It also includes an admin dashboard for managing products, users, and orders.

## 🌐 Live Demo

- **Live Website:** https://shopease-git-main-alex-7-projects.vercel.app/
- **GitHub Repository:** https://github.com/alexaugusthy7/ShopEase

## 🚀 Features

### User Features
- User registration and login
- JWT-based authentication
- Browse and search products
- Filter products by category
- Sort products by price and name
- View detailed product information
- Add products to shopping cart
- Manage wishlist
- Quantity and stock validation
- Secure checkout flow
- Cash on Delivery (COD)
- Razorpay payment integration
- Place and view orders
- Responsive user interface

### Admin Features
- Admin dashboard
- View total products, orders, users, and revenue
- Add, edit, and delete products
- Manage product stock and pricing
- View customer orders
- Search and filter orders
- Update order status
- Export order data to CSV
- View sales chart and statistics

### Additional Features
- MongoDB Atlas database
- Protected routes and role-based access
- REST API architecture
- Contact form with backend email integration
- Reusable React components
- Global state management using Context API

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- React Router
- Axios
- Context API
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

### Integrations
- Razorpay
- Nodemailer

### Deployment
- Vercel – Frontend
- Render – Backend
- MongoDB Atlas – Database
- GitHub – Version Control

## 📂 Project Structure

```text
ShopEase/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.css
│   └── package.json
│
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/alexaugusthy7/ShopEase.git
cd ShopEase
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder and configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
SMTP_EMAIL=your_email
SMTP_APP_PASSWORD=your_email_app_password
```

Start the backend:

```bash
npm start
```

### 3. Setup Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

The frontend will run locally using Vite.

## 🔐 Security

- JWT-based user authentication
- Password hashing
- Protected backend routes
- Admin role authorization
- Environment variables for sensitive configuration

Never commit `.env` files or private API credentials to GitHub.

## 📌 Project Purpose

ShopEase was developed as a hands-on full-stack project to strengthen practical MERN stack development skills, including frontend development, REST API creation, database integration, authentication, payment processing, and deployment.

## 👨‍💻 Developer

**Alex Augusthy**

MERN Stack Developer

- GitHub: https://github.com/alexaugusthy7
- LinkedIn: https://www.linkedin.com/in/alex-augusthy/

