const express = require("express");

const app = express();
// Home route
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to Express.js Server"
    });
});

// About route
app.get("/about", (req, res) => {
    res.json({
        message: "This is About Page"
    });
});

// Contact route
app.get("/contact", (req, res) => {
    res.json({
        message: "This is Contact Page"
    });
});

// Services route
app.get("/services", (req, res) => {
    res.json({
        message: "Our Services"
    });
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});