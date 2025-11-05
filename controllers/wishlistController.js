const Wishlist = require('../models/Wishlist');
const Product = require('../models/Product');

const getWishlist = async (req, res) => {
  try {
    let wishlist = await Wishlist.findOne({ user: req.user.id })
      .populate('products.product', 'name price images isActive ratings');

    if (!wishlist) {
      wishlist = await Wishlist.create({ user: req.user.id, products: [] });
    }

    // Filter out inactive products
    wishlist.products = wishlist.products.filter(item => 
      item.product && item.product.isActive
    );

    await wishlist.save();

    res.json({ wishlist });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const addToWishlist = async (req, res) => {
  try {
    const { productId } = req.body;

    const product = await Product.findById(productId);
    if (!product || !product.isActive) {
      return res.status(404).json({ message: 'Product not found or inactive' });
    }

    let wishlist = await Wishlist.findOne({ user: req.user.id });
    if (!wishlist) {
      wishlist = await Wishlist.create({ user: req.user.id, products: [] });
    }

    // Check if product already in wishlist
    const existingProduct = wishlist.products.find(item => 
      item.product.toString() === productId
    );

    if (existingProduct) {
      return res.status(400).json({ message: 'Product already in wishlist' });
    }

    wishlist.products.push({ product: productId });
    await wishlist.save();
    await wishlist.populate('products.product', 'name price images isActive ratings');

    res.json({
      message: 'Product added to wishlist',
      wishlist
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const removeFromWishlist = async (req, res) => {
  try {
    const { productId } = req.params;

    const wishlist = await Wishlist.findOne({ user: req.user.id });
    if (!wishlist) {
      return res.status(404).json({ message: 'Wishlist not found' });
    }

    wishlist.products = wishlist.products.filter(item => 
      item.product.toString() !== productId
    );

    await wishlist.save();
    await wishlist.populate('products.product', 'name price images isActive ratings');

    res.json({
      message: 'Product removed from wishlist',
      wishlist
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const clearWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.findOne({ user: req.user.id });
    if (!wishlist) {
      return res.status(404).json({ message: 'Wishlist not found' });
    }

    wishlist.products = [];
    await wishlist.save();

    res.json({
      message: 'Wishlist cleared',
      wishlist
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
  clearWishlist
};