const Category = require('../models/Category');

const createCategory = async (req, res) => {
  try {
    const categoryData = { ...req.body };
    
    // Handle uploaded image
    if (req.file) {
      categoryData.image = `/uploads/products/${req.file.filename}`;
    }

    const category = await Category.create(categoryData);
    
    res.status(201).json({
      message: 'Category created successfully',
      category
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Category name already exists' });
    }
    res.status(400).json({ message: error.message });
  }
};

const getCategories = async (req, res) => {
  try {
    const { includeInactive = false, parentOnly = false } = req.query;
    
    const filter = {};
    if (!includeInactive) filter.isActive = true;
    if (parentOnly) filter.parentCategory = null;

    const categories = await Category.find(filter)
      .populate('parentCategory', 'name')
      .sort({ sortOrder: 1, name: 1 });

    res.json({ categories });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id)
      .populate('parentCategory', 'name')
      .populate('subcategories');

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    res.json({ category });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateCategory = async (req, res) => {
  try {
    const updates = { ...req.body };
    
    // Handle new uploaded image
    if (req.file) {
      updates.image = `/uploads/products/${req.file.filename}`;
    }

    const category = await Category.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    ).populate('parentCategory', 'name');

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    res.json({
      message: 'Category updated successfully',
      category
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    // Check if category has subcategories
    const subcategories = await Category.find({ parentCategory: req.params.id });
    if (subcategories.length > 0) {
      return res.status(400).json({ 
        message: 'Cannot delete category with subcategories' 
      });
    }

    await Category.findByIdAndDelete(req.params.id);

    res.json({ message: 'Category deleted successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  createCategory,
  getCategories,
  getCategory,
  updateCategory,
  deleteCategory
};