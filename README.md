# E-Commerce MERN Stack Application

A full-featured e-commerce website built with the MERN stack, featuring an Amazon-style design and functionality.

## Features

- **User Authentication**: Register, login, and logout functionality
- **Product Catalog**: Browse products by categories (Fashion, Beauty, Electronics, Grocery, etc.)
- **Product Details**: Detailed product pages with images, descriptions, sizes, colors
- **Shopping Cart**: Add/remove items, update quantities
- **Responsive Design**: Mobile-friendly Amazon-style UI
- **Search Functionality**: Search products by name and description
- **Category Navigation**: Browse products by categories

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs for password hashing

### Frontend
- React.js
- React Router for navigation
- Context API for state management
- Tailwind CSS for styling
- React Icons
- React Toastify for notifications
- Axios for API calls

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file and update the environment variables:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/ecommerce
   JWT_SECRET=your_jwt_secret_key_here
   ```

4. Seed the database with sample products:
   ```bash
   node seedData.js
   ```

5. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the frontend development server:
   ```bash
   npm start
   ```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Usage

1. **Browse Products**: Visit the homepage to see featured products and categories
2. **Register/Login**: Create an account or sign in to existing account
3. **Product Details**: Click on any product to view detailed information
4. **Add to Cart**: Select size/color (if applicable) and add products to cart
5. **Shopping Cart**: View and manage items in your cart
6. **Buy Now**: Quick purchase option (redirects to cart)

## API Endpoints

### Authentication
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - User login
- `GET /api/users/profile` - Get user profile (protected)

### Products
- `GET /api/products` - Get all products (with pagination and search)
- `GET /api/products/:id` - Get single product
- `GET /api/products/category/:category` - Get products by category

### Cart
- `GET /api/cart` - Get user cart (protected)
- `POST /api/cart/add` - Add item to cart (protected)
- `PUT /api/cart/update/:itemId` - Update cart item (protected)
- `DELETE /api/cart/remove/:itemId` - Remove item from cart (protected)

## Sample Products

The application comes with sample products in the following categories:
- **Fashion**: T-shirts, dresses, clothing items
- **Electronics**: Headphones, smartphones, gadgets
- **Beauty**: Skincare, makeup products
- **Grocery**: Organic foods, cooking essentials

## Future Enhancements

- Order management system
- Payment integration (Stripe/PayPal)
- Product reviews and ratings
- Wishlist functionality
- Admin panel for product management
- Email notifications
- Advanced search and filtering
- Product recommendations

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.