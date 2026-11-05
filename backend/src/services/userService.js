const fs = require("fs").promises;
const path = require("path");

const usersFile = path.join(__dirname, "../data/users.json");

async function ensureUsersFile() {
    try {
        await fs.access(usersFile);
    } catch {
        await fs.writeFile(usersFile, "[]", "utf8");
    }
}

async function getUsers() {
    await ensureUsersFile();

    const data = await fs.readFile(usersFile, "utf8");

    try {
        return JSON.parse(data);
    } catch {
        throw new Error("User data could not be read.");
    }
}

async function saveUsers(users) {
    await fs.writeFile(
        usersFile,
        JSON.stringify(users, null, 2),
        "utf8"
    );
}

async function findUserByEmail(email) {
    const users = await getUsers();

    return users.find(
        user => user.email.toLowerCase() === email.toLowerCase()
    );
}

async function findUserById(id) {
    const users = await getUsers();

    return users.find(user => user.id === id);
}

async function createUser(user) {
    const users = await getUsers();

    users.push(user);

    await saveUsers(users);

    return user;
}

module.exports = {
    getUsers,
    saveUsers,
    findUserByEmail,
    findUserById,
    createUser
};