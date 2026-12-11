const jwt = require("jsonwebtoken");

const SECRET_KEY = process.env.JWT_SECRET;

const authenticateUser = (req, res, next) => {
    const token = req.headers.authorization;

    if (!token || !token.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Please login first"
        });
    }

    try {
        const actualToken = token.split(" ")[1];

        const decoded = jwt.verify(actualToken, SECRET_KEY);

        req.user = decoded;

        next();
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

module.exports = authenticateUser;
