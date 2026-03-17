const express = require("express");
const Client = require("../models/client");
const router = express.Router();

// CREATE
router.post("/", async (req, res) => {
    try {
        const addclient = await Client.create(req.body);
        res.json(addclient);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// READ
router.get("/", async (req, res) => {
    try {
        const showclient = await Client.find();
        res.json(showclient);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// UPDATE
router.put("/:id", async (req, res) => {
    try {
        const updtclient = await Client.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(updtclient);  
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// DELETE
router.delete("/:id", async (req, res) => {
    try {
        await Client.findByIdAndDelete(req.params.id);
        res.json({ message: "Client deleted" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;