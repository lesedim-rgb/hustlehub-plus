require("dotenv").config();

const https = require("https");
const fs = require("fs");
const path = require("path");

const app = require("./app");
const connectDatabase = require("./config/database");

const PORT = process.env.PORT || 3443;

const httpsOptions = {
    key: fs.readFileSync(
        path.join(__dirname, "../certificates/localhost-key.pem")
        ),
    cert: fs.readFileSync(
        path.join(__dirname, "../certificates/localhost-cert.pem")
        )
};

async function startServer() {
    await connectDatabase();

    https.createServer(httpsOptions, app).listen(PORT, () => {
        console.log(`HusteHub+ HTTPS Server running on port ${PORT} `);
    });
}

startServer();