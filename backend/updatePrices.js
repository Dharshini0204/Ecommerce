const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const updatePrices = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    const products = await Product.find({});
    
    for (let product of products) {
      // Reduce current price by 50%
      const newPrice = Math.floor(product.price * 0.5);
      const newOriginalPrice = product.price;
      
      await Product.findByIdAndUpdate(product._id, {
        price: newPrice,
        originalPrice: newOriginalPrice
      });
    }
    
    console.log(`Updated prices for ${products.length} products`);
    process.exit(0);
  } catch (error) {
    console.error('Error updating prices:', error);
    process.exit(1);
  }
};

updatePrices();