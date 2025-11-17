const User = require('../models/User');
const crypto = require('crypto');
const UserService = require('../services/userService');
const util = require("util");
const pbkdf2Async = util.promisify(crypto.pbkdf2);
var passport = require('passport');
var LocalStrategy = require('passport-local');


// Add a user
exports.createUser = async (req, res) => {
    try {
        const user = await User.create(req.body);
        res.status(201).json(user);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get all users
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json(users);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// Get a user
exports.getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user)
            return res.status(400).json({ message: 'User not found' });
        res.status(200).json(user);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// Update a user
exports.updateUser = async (req, res) => {
    try {
        const updated = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updated)
            return res.status(404).json({ message: 'User not updated' });
        res.status(200).json(updated);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
}

// Delete a user
exports.deleteUser = async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: 'User deleted successfully' });
    }
    catch (error) {
        res.status(500).json({ message: error.message })
    }
}

exports.login = passport.authenticate('local', {
    successRedirect: "/products",
    failureRedirect: "/auth/login",
    failureFlash: true
});

exports.signup = async (req, res) => {
    const { email, password, firstname, lastname } = req.body;

    try {
        // Vérifier si l'utilisateur existe déjà
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Email déjà utilisé." });
        }

        // Générer un salt
        const salt = crypto.randomBytes(16);

        // Hacher le mot de passe en version async/await
        const hashedPassword = await pbkdf2Async(password, salt, 310000, 32, "sha256");

        // Créer l'utilisateur
        await UserService.createUser({
            lastName: lastname,
            firstName: firstname,
            email,
            password: hashedPassword,
            salt,
        });

        res.redirect('/auth/login');

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
};

