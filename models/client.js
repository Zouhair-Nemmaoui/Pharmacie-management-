const mongoose = require("mongoose");

const ClientSchema = new mongoose.Schema({
    name: { type: String, required: true },
    telefon: String,
    adress: String,
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Client", ClientSchema);
