const {
    fetchAllOrders,
    createOrder,
    getOrderById,
    updateOrder,
    deleteOrder,
    fetchAllOrdersWithDetailsProductsAndUser,
} = require('../services/OrderService');

// Get all Orders
exports.getAllOrders = async (req, res) => {
    try {
        const orders = await fetchAllOrders();
        res.status(200).json(orders);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// Page HTML → EJS
exports.listOrders = async (req, res) => {
    try {
        const orders = await fetchAllOrdersWithDetailsProductsAndUser();

        res.render("orders/index", {
            title: "Liste des Commandes",
            orders
        });

    } catch (error) {
        res.status(500).send("Erreur serveur");
    }
};

// Add a Order
/* exports.createOrder = async (req, res) => {
    try {
        const order = await createOrder(req.body);
        req.session.cart = [];
        var cart = req.session.cart;
        res.status(201).json({order, cart});
    }
    catch(error) {
        res.status(400).json({ message: error.message });
    }
}; */

exports.createOrder = async (req, res) => {
    try {
        const { userId, products, total } = req.body;

        if (!products || products.length === 0) {
            return res.status(400).json({ error: "Panier vide" });
        }

        // Formatage propre des produits
        const formattedProducts = products.map(p => ({
            productId: p.id, // ID produit provenant du panier
            name: p.name,
            price: p.price,
            quantity: p.quantity
        }));
       
        const order = await createOrder({
            userId: userId,
            total: total,
            status: "pending",
            products: formattedProducts,
        });
        console.log("PRODUCTS SENT TO BACK:", products);
        console.log("ORDERS CREATED : ", order);
        req.session.cart = [];
        var cart = req.session.cart;
        res.status(201).json({
            success: true,
            message: "Commande enregistrée avec succès",
            orderId: order._id,
            cart: cart
        });
    }
    catch (error) {
        console.error("Checkout error:", error);
        res.status(500).json({ error: "Erreur lors de l'enregistrement de la commande" });
    }
}

// Get a Order
exports.getOrderById = async (req, res) => {
    try {
        const order = await getOrderById(req.params.id);
        if (!order)
            return res.status(400).json({ message: 'Order not found' });
        res.status(200).json(order);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// Update a Order
exports.updateOrder = async (req, res) => {
    try {
        const updated = await updateOrder(req.params.id, req.body, { new: true });
        if (!updated)
            return res.status(404).json({ message: 'Order not updated' });
        res.status(200).json(updated);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
}

// Delete a Order
exports.deleteOrder = async (req, res) => {
    try {
        await deleteOrder(req.params.id);
        res.status(200).json({ message: 'Order deleted successfully' });
    }
    catch (error) {
        res.status(500).json({ message: error.message })
    }
}