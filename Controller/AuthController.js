const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Token Generation
const GenerateToken = (id) => {
    return jwt.sign({ id }, process.env.SECRET_JWT, { expiresIn: '3d' });
};

// Register User
const RegisterUser = async (req, res) => {
    const { name, email, password, role } = req.body || {};

    if (!name || !email || !password || !role) {
        return res.status(400).json({ message: 'Please provide name, email, password, and role' });
    }

    try {
        const normalizedEmail = email.toLowerCase().trim();
        const UserExist = await User.findOne({ email: normalizedEmail });
        if (UserExist) {
            return res.status(409).json({ message: 'User Already Exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 11);
        const user = await User.create({
            name,
            email: normalizedEmail,
            password: hashedPassword,
            role
        });

        if (user) {
            return res.status(201).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: GenerateToken(user._id)
            });
        }

        return res.status(400).json({ message: 'Invalid User Data' });
    } catch (error) {
        const status = error.name === 'ValidationError' ? 400 : 500;
        return res.status(status).json({ message: error.message });
    }
};

// Auth User and Token
const loginUser = async (req, res) => {
    const { email, password } = req.body || {};

    if (!email || !password) {
        return res.status(400).json({ message: 'Please provide email and password' });
    }

    try {
        const user = await User.findOne({ email: email.toLowerCase().trim() });
        if (user && (await bcrypt.compare(password, user.password))) {
            return res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: GenerateToken(user._id)
            });
        }

        return res.status(401).json({ message: 'Invalid email or password' });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

module.exports = { RegisterUser, loginUser };
