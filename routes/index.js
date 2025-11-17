var express = require('express');
var router = express.Router();

var { listProducts } = require('../controllers/productController');
var { login } = require('../controllers/userController');
/* GET home page. */
// Page HTML
router.get("/login", login);
router.get("/", listProducts);

module.exports = router;
