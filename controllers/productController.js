const {
    fetchAllProducts,
    createProduct,
    insertMany,
    getProductById,
    updateProduct,
    deleteProduct
} = require("../services/ProductService");

const { fetchAllCommandesProductsByUserId } = require("../services/OrderService");
const Product = require("../models/Product");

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


exports.listProducts = async (req, res) => {
    const products = await fetchAllProducts();

    console.log("RESULTAT fetchAllProducts = ", products);  // 👈 AJOUTE ÇA

    res.render("products/index", {
        title: "Liste des Produits",
        products
    });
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

exports.getProductById = async (req, res) => {
    try {
        const product = await getProductById(req.params.id);

        console.log("RESULTAT getProductById = ", product);

        if (!product) {
            return res.status(404).json({ message: "Not found" });
        }

        return res.render("products/view", {
            title: "Liste des Produits",
            product
        });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Server error", error });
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

exports.updateProduct = (req, res) => {
    res.status(501).json({ message: "Not implemented yet" });
};

exports.deleteProduct = (req, res) => {
    res.status(501).json({ message: "Not implemented yet" });
};

exports.addToCart = async (req, res) => {
    try {
        const productId = req.body.id;
        const quantity = parseInt(req.body.quantity) || 1;

        const product = await Product.findById(productId);

        if (!product)
            return res.status(404).json({ message: "Produit non trouvé" });

        // Vérifier que le panier existe
        if (!req.session.cart) req.session.cart = [];

        // Vérifier si le produit est déjà dans le panier
        const item = req.session.cart.find(i => i.id == productId);

        if (item)
            item.quantity += quantity;
        else {
            req.session.cart.push({
                id: product._id,
                name: product.name,
                price: product.price,
                quantity: quantity
            });
        }

        req.flash('success', 'Produit ajouté avec succès')
        /* return res.json({
            message: "Produit ajouté au panier",
            cart: req.session.cart
        }); */
        return res.status(200).json({
            redirectUrl: '/products',
            message: "Produit ajouté au panier",
            cart: req.session.cart
        });
    }
    catch (err) {
        console.error(err);
        req.flash('error', 'Erreur serveur')
        return res.status(200).json({ message: "Erreur serveur", redirectUrl: '/products' });
        //return res.status(500).json({ error: "Erreur serveur" })
    }
}

exports.getCarts = (req, res) => {
    return res.render('carts/index', {
        cart: req.session.cart
    });
}

exports.getCart = (req, res) => {
    const productId = req.params.id;
    res.render('/products/view', {
        cart: req.session.cart
    });
}


exports.removeItem = async (req, res) => {
    var id = req.body.id;

    if (!id) {
        return res.status(400).json({ error: "Missing id" });
    }

    req.session.cart = req.session.cart.filter((item) => item.id !== id);

    res.status(200).json({ success: true, cart: req.session.cart });
}

exports.updateQuantity = async (req, res) => {
    var id = req.body.id;
    var delta = req.body.delta; //delta represente l'action : 1 pour incrementer et -1 pour decrementer

    if (!req.session.cart) req.session.cart = [];
    
    const item = req.session.cart.find(p => p.id === id);

    if (item) {
        item.quantity += delta;

        if (item.quantity < 1)
            item.quantity = 1;
    }
    res.status(200).json({ success: true, cart: req.session.cart });
}
