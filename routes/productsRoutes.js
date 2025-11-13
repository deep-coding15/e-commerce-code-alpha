const express = require('express');
const productRouter = express.Router();
const {createProduct, getAllProducts, getProductById, updateProduct, deleteProduct} = require('../controllers/productController');

productRouter.get('/', getAllProducts);
productRouter.post('/', createProduct);
productRouter.get('/:id', getProductById);
productRouter.put('/:id', updateProduct);
productRouter.delete('/:id', deleteProduct);

module.exports = productRouter;