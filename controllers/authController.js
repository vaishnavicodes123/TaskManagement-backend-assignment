const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { users, getNextUserId } = require("../data/users");

const SECRET_KEY = process.env.JWT_SECRET;

const registerUser = async (req, res) => {
    const { name, email, password } = req.body;

    if (
        typeof name !== "string" || !name.trim() ||
        typeof email !== "string" || !email.trim() ||
        typeof password !== "string" || password.length < 6
    ) {
        return res.status(400).json({
            message: "Name, valid email and password of at least 6 characters are required"
        });
    }

    const userEmail = email.trim().toLowerCase();

    const existingUser = users.find(user => user.email === userEmail);

    if (existingUser) {
        return res.status(400).json({
            message: "Email already registered"
        });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
        id: getNextUserId(),
        name: name.trim(),
        email: userEmail,
        password: hashedPassword
    };

    users.push(newUser);
    console.log("Registered users:", users.map(user => user.email));

    res.status(201).json({
        message: "User registered successfully",
        user: {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email
        }
    });
};

const loginUser = async (req, res) => {
    const { email, password } = req.body;

    if (
        typeof email !== "string" || !email.trim() ||
        typeof password !== "string" || !password
    ) {
        return res.status(400).json({
            message: "Email and password are required"
        });
    }

    const user = users.find(
        item => item.email === email.trim().toLowerCase()
    );
    console.log("Login email:", email);
    console.log("User found:", !!user);

    if (!user) {
        return res.status(401).json({
            message: "Invalid email or password"
        });
    }

    const isPasswordCorrect = await bcrypt.compare(
        password,
        user.password
    );

    if (!isPasswordCorrect) {
        return res.status(401).json({
            message: "Invalid email or password"
        });
    }

    const token = jwt.sign(
        { id: user.id, email: user.email },
        SECRET_KEY,
        { expiresIn: "1h" }
    );

    res.status(200).json({
        message: "Login successful",
        token: token
    });
};

module.exports = {
    registerUser,
    loginUser
};
