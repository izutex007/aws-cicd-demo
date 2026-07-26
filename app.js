const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send(`
        <h1>🚀 AWS CI/CD Demo</h1>
        <h2>Version 1.0</h2>
        <p>Hello from Node.js running locally!</p>
    `);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});