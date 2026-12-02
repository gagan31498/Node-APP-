const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
        try {
            // Get Token
            token = req.headers.authorization.split(" ")[1];
            if (!token) {
                return res.status(401).json({ message: "Not authorized, no token" });
            }

            // Verify
            const decoded = jwt.verify(token, process.env.SECRET_JWT);

            // Get User
            req.user = await User.findById(decoded.id).select("-password");
            if (!req.user) {
                return res.status(401).json({ message: "User Not Found" });
            }

            return next();
        } catch (error) {
            console.log(error);
            return res.status(401).json({ message: "Not Authorized" });
        }
    }

    return res.status(401).json({ message: "Not authorized, no token" });
};

module.exports = { protect };