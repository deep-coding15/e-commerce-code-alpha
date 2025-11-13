const express = require('express');
const userRouter = express.Router();
const {createUser, getAllUsers, getUserById, deleteUser, updateUser} = require('../controllers/userController');

/* GET users listing. */
userRouter.get('/', getAllUsers);
userRouter.post('/', createUser);
userRouter.get('/:id', getUserById);
userRouter.put('/:id', updateUser);
userRouter.delete('/:id', deleteUser);


//router.get('/user/profile/:id', (req, res) => {});

module.exports = userRouter;
