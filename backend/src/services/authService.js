const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const users = require("../data/users");

async function registerUser(name, email, password, role) {
    const existingUser = users.find(
        user => user.email === email
    );

    if (existingUser) {
        throw new Error("EMAIL_EXISTS");
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const user = {
        id: crypto.randomUUID(),
        name,
        email,
        passwordHash,
        role
    };

    users.push(user);

    return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
    };
}

async function loginUser(email, password) {
    const user = users.find(
        user => user.email === email
    );

    if (!user) {
        throw new Error("INVALID_CREDENTIALS");
    }

    const passwordMatches = await bcrypt.compare(
        password,
        user.passwordHash
    );

    if (!passwordMatches) {
        throw new Error("INVALID_CREDENTIALS");
    }

    const token = jwt.sign(
        {
            id: user.id,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN || "1h"
        }
    );

    return {
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    };
}

module.exports = {
    registerUser,
    loginUser
};