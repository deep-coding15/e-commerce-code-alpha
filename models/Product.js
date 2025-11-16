const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: String,
    price: { type: Number, required: true },
    currency: { type: String, default: "MAD" },
    category: String,
    stock: { type: Number, default: 0 },
    imageURL: String,
    createdAt: { type: Date, default: Date.now },
    modifiedAt: { type: Date, default: Date.now },
    deletedAt: { type: Date, default: null }
});
productSchema.methods.verifyPrice = (price) => {
    this.price = (this.price > 0) ? price : 0;
}

module.exports = mongoose.model('Product', productSchema);