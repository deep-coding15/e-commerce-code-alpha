const express = require('express');
const cartRouter = express.Router();
const {
    getCarts,
    getCart, 
    addToCart,
    removeItem,
    updateQuantity
} = require('../controllers/productController');

cartRouter.get('/', getCarts);
cartRouter.post('/add', addToCart);
cartRouter.get('/all', getCarts);
cartRouter.post('/update-quantity', updateQuantity);
cartRouter.delete('/remove-item', removeItem);

cartRouter.get('/:id', getCart);

module.exports = cartRouter;