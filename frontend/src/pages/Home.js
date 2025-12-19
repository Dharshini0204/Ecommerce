import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import { toast } from 'react-toastify';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories] = useState([
    'Fashion', 'Beauty', 'Electronics', 'Grocery', 'Home & Kitchen', 'Sports', 'Books'
  ]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/products');
      setProducts(response.data.products);
    } catch (error) {
      toast.error('Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-theme-secondary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-theme-primary to-theme-secondary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Welcome to E-Store
          </h1>
          <p className="text-xl mb-8">
            Discover amazing products at unbeatable prices
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <Link
                key={category}
                to={`/category/${category.toLowerCase().replace(' & ', '-')}`}
                className="bg-theme-tertiary hover:bg-theme-accent px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                {category}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Offers Section */}
      <div className="bg-gradient-to-r from-theme-light to-gray-200 py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-theme-primary mb-8 text-center">
            🎉 Special Offers 🎉
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {/* Offer 1 */}
            <div className="bg-gradient-to-br from-red-500 to-pink-600 text-white rounded-xl p-6 shadow-lg transform hover:scale-105 transition-transform">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold">50% OFF</span>
                <span className="text-3xl">🔥</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Fashion Sale</h3>
              <p className="text-sm opacity-90 mb-4">Get up to 50% off on all fashion items</p>
              <Link to="/category/fashion" className="bg-white text-red-500 px-4 py-2 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                Shop Now
              </Link>
            </div>

            {/* Offer 2 */}
            <div className="bg-gradient-to-br from-green-500 to-teal-600 text-white rounded-xl p-6 shadow-lg transform hover:scale-105 transition-transform">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold">BUY 2 GET 1</span>
                <span className="text-3xl">🎁</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Beauty Combo</h3>
              <p className="text-sm opacity-90 mb-4">Buy 2 beauty products and get 1 free</p>
              <Link to="/category/beauty" className="bg-white text-green-500 px-4 py-2 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                Shop Now
              </Link>
            </div>

            {/* Offer 3 */}
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-xl p-6 shadow-lg transform hover:scale-105 transition-transform">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold">₹500 OFF</span>
                <span className="text-3xl">⚡</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Electronics Deal</h3>
              <p className="text-sm opacity-90 mb-4">Flat ₹500 off on electronics above ₹2000</p>
              <Link to="/category/electronics" className="bg-white text-blue-500 px-4 py-2 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                Shop Now
              </Link>
            </div>
          </div>

          {/* Flash Sale Banner */}
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-xl p-6 text-center shadow-lg">
            <div className="flex items-center justify-center space-x-4 mb-4">
              <span className="text-4xl animate-bounce">⚡</span>
              <h3 className="text-2xl font-bold">FLASH SALE</h3>
              <span className="text-4xl animate-bounce">⚡</span>
            </div>
            <p className="text-lg mb-4">Limited time offer! Up to 70% off on selected items</p>
            <div className="flex items-center justify-center space-x-4 text-sm">
              <div className="bg-white bg-opacity-20 px-3 py-1 rounded">
                <span className="font-bold">2</span> Days
              </div>
              <div className="bg-white bg-opacity-20 px-3 py-1 rounded">
                <span className="font-bold">14</span> Hours
              </div>
              <div className="bg-white bg-opacity-20 px-3 py-1 rounded">
                <span className="font-bold">35</span> Minutes
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Products */}
      <div className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Featured Products
        </h2>
        
        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No products available</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>

      {/* Categories Section */}
      <div className="bg-white py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Shop by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {categories.map((category) => (
              <Link
                key={category}
                to={`/category/${category.toLowerCase().replace(' & ', '-')}`}
                className="bg-gray-100 hover:bg-gray-200 p-6 rounded-lg text-center transition-colors"
              >
                <div className="text-4xl mb-2">
                  {category === 'Fashion' && '👗'}
                  {category === 'Beauty' && '💄'}
                  {category === 'Electronics' && '📱'}
                  {category === 'Grocery' && '🛒'}
                  {category === 'Home & Kitchen' && '🏠'}
                  {category === 'Sports' && '⚽'}
                  {category === 'Books' && '📚'}
                </div>
                <h3 className="font-semibold text-gray-800">{category}</h3>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;