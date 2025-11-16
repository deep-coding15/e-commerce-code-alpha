const {
    fetchAllProducts,
    createProduct,
    insertMany,
    getProductById,
    updateProduct,
    deleteProduct
} = require("../services/ProductService");

const { fetchAllCommandesProductsByUserId } = require("../services/OrderService");
// API → JSON
exports.getAllProducts = async (req, res) => {
    try {
        const products = await fetchAllProducts();
        res.json(products);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getAllCommandesProducts = async (req, res) => {
    try {
        const products = await fetchAllCommandesProductsByUserId(req.params.id);
        res.json(products);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Page HTML → EJS
exports.listProducts = async (req, res) => {
    try {
        const products = await fetchAllProducts();

        res.render("products/index", {
            title: "Liste des Produits",
            products
        });

    } catch (error) {
        res.status(500).send("Erreur serveur");
    }
};

exports.createProduct = async (req, res) => {
    try {
        const product = await createProduct(req.body);
        res.status(201).json(product);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.insertMany = async (req, res) => {
    try {
        const product = await insertMany(req.body);
        res.status(201).json(product);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.getProductById = (req, res) => {
    res.status(501).json({ message: "Not implemented yet" });
};

exports.updateProduct = (req, res) => {
    res.status(501).json({ message: "Not implemented yet" });
};

exports.deleteProduct = (req, res) => {
    res.status(501).json({ message: "Not implemented yet" });
};
