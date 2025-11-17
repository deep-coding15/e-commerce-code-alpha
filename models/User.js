const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    lastName: { type: String, required: true },
    firstName: { type: String},
    email: { type: String, required: true, unique: true },
    password: { type: Buffer, required: true },
    /* address: { type: String }, */
    salt: { type: Buffer, required: true },
    createdAt: { type: Date, default: Date.now },
    modifiedAt: { type: Date, default: Date.now },
    deletedAt: { type: Date, default: null }
});

module.exports = mongoose.model('User', userSchema);