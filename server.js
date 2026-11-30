const express = require("express");
const app = express();
const router = express.Router();

const port = process.env.PORT || 3000;

// JSON middleware
app.use(express.json());

// API router
app.use("/api", router);

// Home route
app.get("/", function (req, res) {
    res.send("Welcome to the Songs API!");
});

// GET request
router.get("/songs", function (req, res) {
    const song = {
        title: "Uptown Funk",
        artist: "Bruno Mars",
        popularity: 10,
        releaseDate: new Date(2014, 10, 10),
        genre: ["Funk", "Boogie"]
    };

    res.json(song);
});

// POST request
router.post("/songs", function (req, res) {
    console.log(req.body);
    res.sendStatus(201);
});

// Start server
app.listen(port, function () {
    console.log("Listening on port " + port);
});