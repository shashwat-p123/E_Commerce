// backend/controllers/productController.js
const Product = require('../models/Product');
const { Op } = require('sequelize');

// @desc    Fetch all products with filtering, sorting, pagination
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 12;
    const offset = (page - 1) * limit;

    const whereClause = {};

    // Filters
    if (req.query.category) {
      whereClause.category = req.query.category;
    }
    if (req.query.search) {
      whereClause.name = { [Op.like]: `%${req.query.search}%` };
    }
    if (req.query.inStock === 'true') {
      whereClause.stock = { [Op.gt]: 0 };
    }
    if (req.query.minPrice || req.query.maxPrice) {
      whereClause.price = {};
      if (req.query.minPrice) whereClause.price[Op.gte] = Number(req.query.minPrice);
      if (req.query.maxPrice) whereClause.price[Op.lte] = Number(req.query.maxPrice);
    }
    if (req.query.rating) {
      whereClause.rating = { [Op.gte]: Number(req.query.rating) };
    }

    // Sort Options
    let order = [['createdAt', 'DESC']]; // default
    if (req.query.sort) {
      switch (req.query.sort) {
        case 'price_asc':
          order = [['price', 'ASC']];
          break;
        case 'price_desc':
          order = [['price', 'DESC']];
          break;
        case 'rating_desc':
          order = [['rating', 'DESC']];
          break;
        case 'newest':
          order = [['createdAt', 'DESC']];
          break;
      }
    }

    const { count, rows } = await Product.findAndCountAll({
      where: whereClause,
      order,
      limit,
      offset,
    });

    res.json({
      products: rows,
      page,
      pages: Math.ceil(count / limit),
      total: count,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProducts,
  getProductById,
};
