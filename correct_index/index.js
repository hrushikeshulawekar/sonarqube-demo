
const express = require("express");

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

function validateUser(user) {
    return Boolean(
        user &&
        user.isAdmin &&
        user.active &&
        user.verified
    );
}

function calculateTotal(a, b) {
    return a + b;
}

function sendMessage(message) {
    console.log(message);
}

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "UP",
        message: "Application is running"
    });
});

app.get("/calculate", (req, res) => {
    const a = Number(req.query.a);
    const b = Number(req.query.b);

    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        return res.status(400).json({
            error: "Please provide valid numbers"
        });
    }

    const result = calculateTotal(a, b);

    return res.status(200).json({ result });
});

app.post("/user/verify", (req, res) => {
    const isValid = validateUser(req.body);

    if (!isValid) {
        return res.status(403).json({
            message: "Access denied"
        });
    }

    return res.status(200).json({
        message: "Access granted"
    });
});

app.listen(PORT, () => {
    sendMessage(`Server running on port ${PORT}`);
});

module.exports = app;
