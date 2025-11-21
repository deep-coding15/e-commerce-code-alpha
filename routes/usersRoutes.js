const express = require('express');
const userRouter = express.Router();
const {signup, createUser, login, getAllUsers, getUserById, deleteUser, updateUser} = require('../controllers/userController');

/* GET users listing. */
userRouter.get('/login', (req, res, next) => {
  res.render('users/index', { lastName: req.session.lastName, firstName: req.session.firstName, error: null });
});
userRouter.get('/', getAllUsers);
userRouter.post('/signup', signup);
userRouter.post('/login', login);
userRouter.post('/', createUser);
userRouter.get('/:id', getUserById);
userRouter.put('/:id', updateUser);
userRouter.delete('/:id', deleteUser);


//router.get('/user/profile/:id', (req, res) => {});

module.exports = userRouter;
