const express = require("express");

const app = express();

app.use(express.json());

let bikes = [
    { id: 1, name: "Mountain Bike", price: 200 },
    { id: 2, name: "Road Bike", price: 300 }
];

// GET all bikes
app.get("/api/v1/bikes", (req, res) => {

    res.json({
        success: true,
        data: bikes
    });

});

// GET single bike
app.get("/api/v1/bikes/:id", (req, res) => {

    const bike = bikes.find(
        b => b.id === Number(req.params.id)
    );

    if (!bike) {
        return res.status(404).json({
            message: "Bike not found"
        });
    }

    res.json({
        success: true,
        data: bike
    });

});

// CREATE bike
app.post("/api/v1/bikes", (req, res) => {

    const bike = {
        id: Date.now(),
        ...req.body
    };

    bikes.push(bike);

    res.status(201).json({
        success: true,
        data: bike
    });

});

// UPDATE bike completely
app.put("/api/v1/bikes/:id", (req, res) => {

    const index = bikes.findIndex(
        b => b.id === Number(req.params.id)
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Bike not found"
        });
    }

    bikes[index] = {
        id: Number(req.params.id),
        ...req.body
    };

    res.json({
        success: true,
        data: bikes[index]
    });

});

// PARTIAL update
app.patch("/api/v1/bikes/:id", (req, res) => {

    const bike = bikes.find(
        b => b.id === Number(req.params.id)
    );

    if (!bike) {
        return res.status(404).json({
            message: "Bike not found"
        });
    }

    Object.assign(bike, req.body);

    res.json({
        success: true,
        data: bike
    });

});

// DELETE bike
app.delete("/api/v1/bikes/:id", (req, res) => {

    const initialLength = bikes.length;

    bikes = bikes.filter(
        b => b.id !== Number(req.params.id)
    );

    if (bikes.length === initialLength) {
        return res.status(404).json({
            message: "Bike not found"
        });
    }

    res.status(204).send();

});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});