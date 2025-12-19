import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import { toast } from 'react-toastify';

const Category = () => {
  const { category } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategoryProducts();
  }, [category]);

  const fetchCategoryProducts = async () => {
    try {
      setLoading(true);
      // Handle URL format conversion
      let formattedCategory = category.replace('-', ' & ');
      formattedCategory = formattedCategory.charAt(0).toUpperCase() + formattedCategory.slice(1).toLowerCase();
      // Fix specific cases
      if (formattedCategory === 'Home-kitchen') formattedCategory = 'Home & Kitchen';
      
      const response = await axios.get(`http://localhost:5000/api/products?category=${formattedCategory}`);
      setProducts(response.data.products);
    } catch (error) {
      toast.error('Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center\">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-amazon-orange\"></div>
      </div>
    );
  }

  let categoryName = category.replace('-', ' & ');
  categoryName = categoryName.charAt(0).toUpperCase() + categoryName.slice(1).toLowerCase();
  if (categoryName === 'Home-kitchen') categoryName = 'Home & Kitchen';

  return (
    <div className="min-h-screen bg-gray-100 py-8\">
      <div className="container mx-auto px-4\">
        <h1 className="text-3xl font-bold text-gray-800 mb-8\">{categoryName} Products</h1>
        
        {products.length === 0 ? (
          <div className="text-center py-12\">
            <p className="text-gray-600 text-lg\">No products found in this category</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6\">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Category;