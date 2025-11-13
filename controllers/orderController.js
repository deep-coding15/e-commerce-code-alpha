const Order = require('../models/Order');

// Add a Order
exports.createOrder = async (req, res) => {
    try {
        const order = await Order.create(req.body);
        res.status(201).json(order);
    }
    catch(error) {
        res.status(400).json({ message: error.message });
    }
};

// Get all Orders
exports.getAllOrders = async (req, res) => {
    try{
        const orders = await Order.find();
        res.status(200).json(orders);
    }
    catch(error) {
        res.status(500).json({ message: error.message });
    }
}

// Get a Order
exports.getOrderById = async (req, res) => {
    try{
        const order = await Order.findById(req.params.id);
        if(!order)
            return res.status(400).json({ message: 'Order not found' });
        res.status(200).json(order);
    }
    catch(error) {
        res.status(500).json({ message: error.message });
    }
}

// Update a Order
exports.updateOrder = async (req,res) => {
    try{
        const updated = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if(!updated)
            return res.status(404).json({ message: 'Order not updated' });
        res.status(200).json(updated);
    }
    catch(error){
        res.status(400).json({ message: error.message });
    }
}

// Delete a Order
exports.deleteOrder = async (req, res) => {
    try{
        await Order.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: 'Order deleted successfully' });
    }
    catch(error) {
        res.status(500).json({ message: error.message})
    }
}