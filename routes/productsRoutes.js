const express = require('express');
const productRouter = express.Router();
const {
    createProduct,
    insertMany,
    getAllProducts,
    listProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    getAllCommandesProducts
} = require('../controllers/productController');

// Page HTML
productRouter.get("/", listProducts);

// API
productRouter.get("/all", getAllProducts); // api/products/all
productRouter.get('/commandes', getAllCommandesProducts);

// Inserer plusiers produits
productRouter.put('/many', insertMany);

productRouter.post('/', createProduct);
productRouter.get('/:id', getProductById);
productRouter.put('/:id', updateProduct);
productRouter.delete('/:id', deleteProduct);

module.exports = productRouter;
