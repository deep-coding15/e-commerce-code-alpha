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
/* function requireAuth(req, res, next) {
    if (!req.isAuthenticated()) {
        return res.redirect('/login');
    }
    next();
}

app.get('/products', requireAuth, (req, res) => {
    res.render('products/index', { user: req.user });
}); */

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
