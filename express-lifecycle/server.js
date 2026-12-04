
const express = require("express");

const app = express();

// 1. Built-in middleware: parse JSON request body
app.use(express.json());

// 2. Logger middleware
app.use((req, res, next) => {
    console.log("1. Incoming Request");
    console.log("Method:", req.method);
    console.log("URL:", req.url);

    next();
});

// 3. Another middleware
app.use((req, res, next) => {
    console.log("2. Middleware Executed");

    req.requestTime = new Date();

    next();
});

// 4. Route handler
app.get("/api/users", (req, res) => {
    console.log("3. Route Handler Executed");

    const users = [
        { id: 1, name: "Ayush" },
        { id: 2, name: "Rahul" }
    ];

    res.status(200).json({
        success: true,
        requestTime: req.requestTime,
        data: users
    });
});

// 5. Another route
app.get("/", (req, res) => {
    res.send("Express Server Running");
});

// 6. 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route Not Found"
    });
});

// 7. Start server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
