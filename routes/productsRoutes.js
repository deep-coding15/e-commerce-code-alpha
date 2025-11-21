const express = require('express');
const productRouter = express.Router();
const {
    createProduct,
    insertMany,
    getAllProducts,
    listProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    getAllCommandesProducts,
    addToCart,
    getCarts,
    getCart
} = require('../controllers/productController');

// PAGE HTML
/* productRouter.get("/", async (req, res) => {
    try {
        const products = await fetchAllProducts();  

        res.render("products/index", {
            lastName: req.session.lastName,
            firstName: req.session.firstName,
            title: "Liste des produits",
            products,
            error: null
        });

    } catch (error) {
        res.render("products/index", {
            title: "Liste des produits",
            products: [],
            error: "Impossible de charger les produits"
        });
    }
}); */

/* productRouter.get("/", requireAuth, async (req, res) => {
    try {
        const products = await fetchAllProducts();  // 👈 ICI !!

        res.render("products/index", {
            lastName: req.session.lastName,
            firstName: req.session.firstName,
            title: "Liste des produits",
            products,
            error: null
        });

    } catch (error) {
        res.render("products/index", {
            title: "Liste des produits",
            products: [],
            error: "Impossible de charger les produits"
        });
    }
});
 */
// Page HTML
productRouter.get("/", listProducts);
productRouter.get('/cart', getCarts);

productRouter.get('/:id', getProductById);
productRouter.post('/cart/add', addToCart);
productRouter.get('/cart/:id', getCart);

// Middleware pour protéger les pages
/* function requireAuth(req, res, next) {
    if (!req.isAuthenticated())
        return res.redirect('/login');
    next();
} */
function requireAuth(req, res, next) {
    if (!req.session.lastName) {
        return res.redirect('/login');
    }
    next();
}


// Formulaire Connexion
/* productRouter.get('/auth/login', (req, res, next) => {
    res.render('users/index', { lastName: req.session.lastName, firstName: req.session.firstName, title: "Liste des courses", error: null });
}); */

/* function requireAuth(req, res, next) {
    if (!req.isAuthenticated()) {
        return res.redirect('/login');
    }
    next();
}

app.get('/products', requireAuth, (req, res) => {
    res.render('products/index', { user: req.user });
}); */

// API
productRouter.get("/all", getAllProducts); // api/products/all
productRouter.get('/commandes', getAllCommandesProducts);

// Inserer plusiers produits
productRouter.put('/many', insertMany);

productRouter.post('/', createProduct);
productRouter.put('/:id', updateProduct);
productRouter.delete('/:id', deleteProduct);



module.exports = productRouter;
