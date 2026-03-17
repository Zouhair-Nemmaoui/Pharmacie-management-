const express = require("express");
const router = express.Router();
const Shop = require("../models/shop");

router.get("/month", async (req, res) => {
    const daten = await Shop.aggregate([
        {
            $group: {
                _id: { $month: "$date" },
                sales: { $sum: "$totalpric" }
            }
        },
        { $sort: { _id: 1 } }
    ]);

    const monate = [
        "Januar", "Februar", "März", "April", "Mai", "Juni",
        "Juli", "August", "September", "Oktober", "November", "Dezember"
    ];

    const result = daten.map(d => ({
        month: monate[d._id - 1],
        sales: d.sales
    }));

    res.json(result);
});

// Top 5 Medikamente

router.get("/top-medikamente", async (req, res) => {
    const daten = await Shop.aggregate([
        { $unwind: "$produkte" },

        {
            $group: {
                _id: "$produkte.medikament",
                quantiy: { $sum: "$produkte.quantiy" }
            }
        },

        { $sort: { quantiy: -1 } },
        { $limit: 5 },

      
        {
            $lookup: {
                from: "medikaments",     
                localField: "_id",
                foreignField: "_id",
                as: "medikament"
            }
        },

        {
            $unwind: "$medikament"
        },

        {
            $project: {
                _id: 0,
                name: "$medikament.name",
                quantiy: 1
            }
        }
    ]);

    res.json(daten);
});

module.exports = router;
