const express = require('express');
const orderRouter = express.Router();
const {createOrder, getAllOrders, getOrderById, updateOrder, deleteOrder} = require('../controllers/orderController');

/* GET users listing. */
orderRouter.get('/', getAllOrders);
orderRouter.post('/', createOrder);
orderRouter.get('/:id', getOrderById);
orderRouter.put('/:id', updateOrder);
orderRouter.delete('/:id', deleteOrder);


//router.get('/user/profile/:id', (req, res) => {});

module.exports = orderRouter;
