const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    /* id: { type: Number, required: true }, */
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    products: [{
        productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        quantity: Number,
        name: String,
        price: Number,
    }],
    total: Number,
    status: { type: String, default: 'Pending' },
    createdAt: { type: Date, default: Date.now },
    modifiedAt: { type: Date, default: Date.now },
    deletedAt: { type: Date, default: null }    
});

module.exports = new mongoose.model('Order', orderSchema);