const LocalStrategy = require('passport-local');
const crypto = require('crypto');
const User = require('./models/User'); // ou UserService

module.exports = function (passport) {
    passport.use(new LocalStrategy({
        usernameField: 'email', // important
        passwordField: 'password'
    }, async (email, password, done) => {

        try {
            const user = await User.findOne({ email });

            if (!user) {
                return done(null, false, { message: 'Incorrect username or password.' });
            }

            crypto.pbkdf2(password, user.salt, 310000, 32, 'sha256', (err, hashedPassword) => {
                if (err) return done(err);

                if (!crypto.timingSafeEqual(user.password, hashedPassword)) {
                    return done(null, false, { message: 'Incorrect email or password.' });
                }

                return done(null, user);
            });

        } catch (err) {
            done(err);
        }
    }));

    // Required for sessions
    passport.serializeUser((user, done) => {
        done(null, user._id);
    });

    passport.deserializeUser(async (id, done) => {
        const user = await User.findById(id);
        done(null, user);
    });
};
