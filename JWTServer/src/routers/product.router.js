const express = require('express');
const router = new express.Router();
const ProductController = require('../controllers/product.controller');
const pause = require('../common/pause');
const auth = require('../middleware/auth.middleware');

/**
 * Get all products (public)
 */
router.get('/', pause, ProductController.getAllProducts);

/**
 * Get a product by Id (public)
 */
router.get('/:id', pause, ProductController.getProduct);

// auth-code-goes-here


/**
 * Create a new product
 */
router.post('/', auth, pause, ProductController.createProduct);

/**
 * Save changes to a product
 */
router.patch('/:id', auth, pause, ProductController.saveProduct);

/**
 * Delete a product
 */
router.delete('/:id', auth, pause, ProductController.deleteProduct);

module.exports = router;
