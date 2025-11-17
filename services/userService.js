const User = require('../models/User');

async function createUser(params) {
    return await User.create(params);
}

async function getUserById(id) {
    return await User.findById(id);
}

async function updateUser(id, params, options = { new: true} ) {
    await User.findByIdAndUpdate(id, params, options);
}

async function deleteUser(id) {
    await User.findByIdAndDelete(id);
}

module.exports = {createUser, getUserById, updateUser, deleteUser};