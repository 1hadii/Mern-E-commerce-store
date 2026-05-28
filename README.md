# E-Commerce Web Application (Cougar Store)

A full-stack MVC E-commerce web application built using Node.js, Express.js, MongoDB, and EJS templates. 

## 🚀 Features

- **User Authentication**: Secure user registration, login, and access control using `bcryptjs` and session-based authentication.
- **Product Management**: Ability to display and categorize products (Men, Women, Kids, Sale).
- **Admin Dashboard**: Manage products, view all orders, and add new products with image uploading via `multer`.
- **Shopping Cart**: Add, update, and remove items from the shopping cart.
- **Checkout Process**: Create orders based on the shopping cart.
- **Flash Messages**: Interactive notifications for users for success, errors, etc. (`connect-flash`).

## 🛠️ Tech Stack

- **Backend / Routing:** Node.js, Express.js
- **Database:** MongoDB & Mongoose
- **Templating Engine:** EJS
- **Session & Auth:** `express-session`, `connect-mongo`, `bcryptjs`, JSON Web Tokens (`jsonwebtoken`)
- **File Uploads:** `multer` (stores in `/public/uploads`)
- **Styling:** Custom CSS

## 📂 Project Structure

```
.
├── config/              # Database connection and environment configurations
├── controllers/         # Handles incoming HTTP requests and responses
├── middlewares/         # Custom Express middlewares (Auth, Upload, etc.)
├── models/              # Mongoose Object Data Modeling logic
├── public/              # Static files (CSS scripts, Client-JS, Uploads)
├── routes/              # Express routing handling
├── seeds/               # Database seeders to preload data
├── services/            # Reusable business logic (Cart, Product services)
├── views/               # EJS templates for rendering HTML
├── package.json         # Project metadata and dependencies
└── server.js            # Entry point for the application
```

## ⚙️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/1hadii/Mern-E-commerce-store
   cd Mern-E-commerce-store
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Database Configuration**
   Ensure you have a MongoDB instance running up locally on port `27017` or change the connection settings in `config/db.js`.

4. **Environment Variables (.env)**
   Create a `.env` file in the root of the project with the following (if required/implemented for your secrets):
   ```env
   PORT=3000
   SESSION_SECRET=cougar_super_secret_key
   ```
   *(Note: The current configuration defaults the session and db inline, but you can alter the codebase to pick it up from `.env`)*

5. **Seed the database (Optional but Recommended)**
   Populate your local MongoDB with sample initial data:
   ```bash
   node seeds/seed.js
   ```

6. **Start the Application**
   ```bash
   npm start
   ```

7. **Access the web app**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📌 Usage

- **Local Registration/Login**: Create a standard user account to test purchasing.
- **Admin Access**: Navigate to Admin dashboard screens to insert new data. Product routes likely upload images directly to `/public/uploads`.
