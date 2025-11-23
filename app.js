// -----------------------
// Imports & initialisation
// -----------------------
var createError = require('http-errors');
var express = require('express');
var path = require('path');
const MongoStore = require('connect-mongo');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const passport = require('passport');
const flash = require('connect-flash');
const session = require('express-session');

// Config Passport
require('./passport-config')(passport);

// Connexion MongoDB
const connectDB = require('./config/database');
connectDB();

// Routes
var indexRouter = require('./routes/index');
const productRoutes = require('./routes/productsRoutes');
const userRoutes = require('./routes/usersRoutes');
const orderRoutes = require('./routes/ordersRoutes');
const cartRoutes = require('./routes/cartRoutes');

var app = express();


// -----------------------
// View Engine
// -----------------------
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));


// -----------------------
// Middlewares standards
// -----------------------
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));


// -----------------------
// Session (OBLIGATOIRE avant Passport et Flash)
// -----------------------
/* app.use(session({
  secret: process.env.SESSION_SECRET || "uneCLEUltraSecreteAChanger",
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.SESSION_MONGO_URL || "mongodb://localhost:27017/monApp",
    collectionName: "sessions"
  }),
  cookie: { maxAge: 1000 * 60 * 60 * 24 } // 1 jour
})); */

app.use(session({
  secret: "k2j4h5gfd3s2q1w8e9r7tHJK6y5udfg4i3o2p1m9n8bhfjfn7v6cjg5xum4z3afj2s1dbgn",
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: 'mongodb://localhost:27017/monApp', collectionName: 'sessions' }),
  cookie: { maxAge: 1000 * 60 * 60 * 24 } // 1 jour
}));

// -----------------------
// Flash Messages (doit être APRES la session)
// -----------------------
app.use(flash());


// -----------------------
// Passport (APRES session & flash)
// -----------------------
app.use(passport.initialize());
app.use(passport.session()); // Permet à Passport de charger req.user dans les requêtes.


// -----------------------
// Variables globales pour toutes les vues
// -----------------------
app.use((req, res, next) => {
  res.locals.error = req.flash("error");
  res.locals.success = req.flash("success");
  res.locals.messages = req.flash();
  res.locals.user = req.user || null;
  next();
});

// ---------------------
// Panier avec sessions (initialisation)
// ---------------------
app.use((req, res, next) => {
  if(!req.session.cart) {
    req.session.cart = [];
  }
  next();
});


// -----------------------
// Middleware d’authentification
// -----------------------
function requireAuth(req, res, next) {
  if (!req.isAuthenticated()) {
    return res.redirect('/auth/login');
  }
  next();
}


// -----------------------
// Routes principales
// -----------------------

// Page d’accueil (redirigée selon connexion)
app.get('/', (req, res) => {
  if (req.isAuthenticated()) return res.redirect('/products');
  res.redirect('/auth/login');
});

// Authentification (login, register...)
app.use("/auth", userRoutes);

// Debug route
app.get('/test-products', (req, res) => {
  res.send("Route test OK");
});

// API / Views routes
app.use('/', indexRouter);
app.use('/carts', cartRoutes);
app.use('/products', productRoutes);       // Pages HTML
app.use('/orders', orderRoutes);
app.use('/api/products', productRoutes);   // API JSON
app.use('/api/users', userRoutes);
app.use('/api/order', orderRoutes);

//app.use('/api/commandes', );

// -----------------------
// 404 handler
// -----------------------
app.use(function (req, res, next) {
  next(createError(404));
});

// -----------------------
// Error handler
// -----------------------
app.use(function (err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  res.status(err.status || 500);
  res.render('error');
});


// -----------------------
module.exports = app;
