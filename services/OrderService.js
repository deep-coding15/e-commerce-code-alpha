const Order = require('../models/Order');

async function fetchAllOrdersProductsByUserId(id) {
    return await Order.find({ userId: id});
}

async function fetchAllOrders() {
    return await Order.find();
}

async function fetchAllOrdersWithDetailsProductsAndUser(){
    const orders = await Order.find().sort({'createdAt' : 'desc'})
    .populate('userId')   // si tu veux aussi les infos utilisateur
    .populate('products.productId'); // récupère tous les détails produits
    return orders;
}

async function fetchAllOrdersWithDetailsProducts(){
    const orders = await Order.find()
    .populate('userId')   // si tu veux aussi les infos utilisateur
    .populate('products.productId'); // récupère tous les détails produits
    return orders;
}

async function createOrder(params) {
    return await Order.create(params);
}

async function saveOrder(params){
    return await Order.save();
}

async function insertMany(params){
    return await Order.insertMany(params);
}

async function getOrderById(id){
    return await Order.findById(id);
}

async function updateOrder(id, params, options = {new: true}) {
    return await Order.findByIdAndUpdate(id, params, options);
}

async function deleteOrder(id) {
    return await Order.findByIdAndDelete(id);
}

module.exports = { 
    fetchAllOrdersProductsByUserId, fetchAllOrders, createOrder, 
    getOrderById, updateOrder, deleteOrder, insertMany,
    fetchAllOrdersWithDetailsProducts,
    fetchAllOrdersWithDetailsProductsAndUser
 };