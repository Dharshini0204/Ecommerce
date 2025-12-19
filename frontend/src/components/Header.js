import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaSearch, FaShoppingCart, FaUser, FaBars } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const { getCartItemsCount } = useCart();
  const navigate = useNavigate();

  const categories = [
    'Fashion', 'Beauty', 'Electronics', 'Grocery', 'Home & Kitchen', 'Sports', 'Books'
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    navigate('/');
  };

  return (
    <header className="bg-theme-primary text-white">
      {/* Main Header */}
      <div className="flex items-center justify-between px-4 py-2">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-theme-light">
          E-Store
        </Link>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex-1 max-w-2xl mx-8">
          <div className="flex">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="flex-1 px-4 py-2 text-black rounded-l-md focus:outline-none"
            />
            <button
              type="submit"
              className="bg-theme-secondary px-4 py-2 rounded-r-md hover:bg-theme-tertiary"
            >
              <FaSearch />
            </button>
          </div>
        </form>

        {/* Right Section */}
        <div className="flex items-center space-x-6">
          {/* User Account */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center space-x-1 hover:text-theme-light"
            >
              <FaUser />
              <span className="text-sm">
                {isAuthenticated ? `Hello, ${user?.name}` : 'Sign In'}
              </span>
            </button>
            
            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white text-black rounded-md shadow-lg z-50">
                {isAuthenticated ? (
                  <>
                    <Link
                      to="/profile"
                      className="block px-4 py-2 hover:bg-gray-100"
                      onClick={() => setShowUserMenu(false)}
                    >
                      Your Profile
                    </Link>
                    <Link
                      to="/orders"
                      className="block px-4 py-2 hover:bg-gray-100"
                      onClick={() => setShowUserMenu(false)}
                    >
                      Your Orders
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                    >
                      Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="block px-4 py-2 hover:bg-gray-100"
                      onClick={() => setShowUserMenu(false)}
                    >
                      Sign In
                    </Link>
                    <Link
                      to="/register"
                      className="block px-4 py-2 hover:bg-gray-100"
                      onClick={() => setShowUserMenu(false)}
                    >
                      Create Account
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Cart */}
          <Link to="/cart" className="flex items-center space-x-1 hover:text-theme-light relative">
            <FaShoppingCart className="text-xl" />
            <span className="text-sm">Cart</span>
            {getCartItemsCount() > 0 && (
              <span className="absolute -top-2 -right-2 bg-theme-secondary text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {getCartItemsCount()}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Categories Navigation */}
      <div className="bg-theme-secondary px-4 py-2">
        <div className="flex items-center space-x-6 overflow-x-auto">
          <Link to="/" className="whitespace-nowrap hover:text-theme-light">
            All
          </Link>
          {categories.map((category) => (
            <Link
              key={category}
              to={`/category/${category.toLowerCase().replace(' & ', '-')}`}
              className="whitespace-nowrap hover:text-theme-light"
            >
              {category}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;