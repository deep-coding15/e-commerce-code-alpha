var createError = require('http-errors');
var express = require('express');
var path = require('path');
const MongoStore = require('connect-mongo');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var passport = require('passport');
var LocalStrategy = require('passport-local');
var crypto = require('crypto');

const initPassport = require('./passport-config');

const connectDB = require('./config/database');

const bcrypt = require('bcrypt');
const pbkdf2_password = require('pbkdf2-password');
const session = require('express-session');

var indexRouter = require('./routes/index');
//var usersRouter = require('./routes/users');
const productRoutes = require('./routes/productsRoutes');
const userRoutes = require('./routes/usersRoutes');
const orderRoutes = require('./routes/ordersRoutes');

var app = express();

// view engine setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
// Connexion MongoDB
connectDB();

app.use(session({
  secret: "k2j4h5gfd3s2q1w8e9r7tHJK6y5udfg4i3o2p1m9n8bhfjfn7v6cjg5xum4z3afj2s1dbgn",
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: 'mongodb://localhost:27017/monApp', collectionName: 'sessions' }),
  cookie: { maxAge: 1000 * 60 * 60 * 24 } // 1 jour
}));
/* app.use(session({
  resave: false, //don't save session in storage(database, memory, etc.) if unmodified i
  saveUninitialized: false, // Don't create session until something stored,
  secret: process.env.SESSION_SECRET
})); */
// Initialise Passport
app.use(passport.initialize());
// Active les sessions Passport
app.use(passport.session());

initPassport(passport);

// Middleware pour protéger les pages
function requireAuth(req, res, next) {
  if (!req.isAuthenticated()) return res.redirect('/login');
  next();
}

// Page d’accueil : redirection
app.get('/', (req, res) => {
  if (req.session && req.session.userId) return res.redirect('/dashboard');
  res.redirect('/auth/login');
});

// Formulaire Connexion
app.get('/auth/login', (req, res, next) => {
  res.render('users/index', { error: null });
});

/* app.post('/auth/login',
  passport.authenticate('local', { failureRedirect: '/login', failureMessage: true }),
  function (req, res) {
    res.redirect('/' + req.user.username);
  }
); */

app.use("/auth", userRoutes);

app.get('/test-products', (req, res) => {
  res.send("Route test OK");
});

// Routes API
app.use('/', indexRouter);
app.use('/api', indexRouter);
app.use('/products', productRoutes); // Page HTML
app.use('/api/products', productRoutes); // API JSON
app.use('/api/users', userRoutes); // Principale path for user
app.use('/api/order', orderRoutes); // Principale path for order
//app.use('/products', )

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
