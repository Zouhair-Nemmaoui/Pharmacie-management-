const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const medikamentRoutes = require("./routes/medikamentRoute");
const clientRoutes = require("./routes/clientRoute");
const shopRoutes = require("./routes/shopRoute");
const statsRoutes = require("./routes/stats");

const app = express();


app.use(cors());  
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://localhost:27017/Mangement")
    .then(() => console.log("Mongoose connected!"))
    .catch(err => console.log(err));

// Routes
app.use("/api/medikamente", medikamentRoutes);
app.use("/api/client", clientRoutes);
app.use("/api/shop", shopRoutes);
app.use("/stats",statsRoutes );

// Server starten
app.listen(5000, () => console.log("Server läuft auf Port 5000"));
