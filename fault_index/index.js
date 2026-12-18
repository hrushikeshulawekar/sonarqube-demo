
const express = require("express");
const app = express();

app.use(express.json());

// Security hotspot: Hardcoded credential
const DB_PASSWORD = "admin123";

// Security issue: Dynamic code execution
app.get("/calculate", (req, res) => {
    const expression = req.query.expression;

    try {
        const result = eval(expression);
        res.send("Result: " + result);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

// Security issue: SQL injection pattern
app.get("/user", async (req, res) => {
    const username = req.query.username;

    const query =
        "SELECT * FROM users WHERE username = '" + username + "'";

    console.log(query);
    res.send("Query created");
});

// Maintainability: Nested conditions
function processUser(user) {
    if (user) {
        if (user.isAdmin) {
            if (user.active) {
                if (user.verified) {
                    console.log("Access granted");
                }
            }
        }
    }
}

// Maintainability: Unused variable
function calculateTotal(a, b) {
    var unused = 100;
    var total = a + b;
    return total;
}

// Maintainability: Duplicate code
function firstMessage() {
    console.log("Welcome to application");
    console.log("Application started");
}

function secondMessage() {
    console.log("Welcome to application");
    console.log("Application started");
}

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
