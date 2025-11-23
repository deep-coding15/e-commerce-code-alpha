const express = require('express');
const cartRouter = express.Router();
const {
    getCarts,
    getCart, 
    addToCart
} = require('../controllers/productController');

cartRouter.get('/', getCarts);
cartRouter.post('/add', addToCart);
cartRouter.get('/all', getCarts);

cartRouter.get('/:id', getCart);

module.exports = cartRouter;