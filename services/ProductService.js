const Product = require('../models/Product');

async function fetchAllProducts() {
    return await Product.find();
}

async function createProduct(params) {
    return await Product.create(params);
}

async function insertMany(params){
    return await Product.insertMany(params);
}

async function getProductById(id){
    return await Product.findById(id);
}

async function updateProduct(id, params, options = {new: true}) {
    return await Product.findByIdAndUpdate(id, params, options);
}

async function deleteProduct(id) {
    return await Product.findByIdAndDelete(id);
}

module.exports = {fetchAllProducts, createProduct, getProductById, updateProduct, deleteProduct, insertMany};