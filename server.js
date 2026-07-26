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

// Students route
app.get("/students", (req, res) => {
    res.json({
        message: "Student List"
    });
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});