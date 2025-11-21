const express = require('express');
const cartRouter = express.Router();
const {
    getCarts,
    getCart
} = require('../controllers/productController');

cartRouter.get('/', getCarts);

module.exports = cartRouter;