const Order = require('../models/Order');

async function fetchAllCommandesProductsByUserId(id) {
    return await Order.find({ userId: id});
}
module.exports = { fetchAllCommandesProductsByUserId };