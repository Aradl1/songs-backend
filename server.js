const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Song data
let songs = [
    { id: 1, title: "Enter Sandman", artist: "Metallica" },
    { id: 2, title: "In the End", artist: "Linkin Park" },
    { id: 3, title: "Everlong", artist: "Foo Fighters" },
    { id: 4, title: "Dream On", artist: "Aerosmith" }
];

let nextId = 5;

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to the Songs API!");
});

// Get all songs
app.get("/songs", (req, res) => {
    res.json(songs);
});

// Get a song by ID
app.get("/songs/:id", (req, res) => {
    const song = songs.find(
        s => s.id === Number(req.params.id)
    );

    if (!song) {
        return res.status(404).json({
            message: "Song not found"
        });
    }

    res.json(song);
});

// Add a new song
app.post("/songs", (req, res) => {
    const { title, artist } = req.body;

    if (!title || !artist) {
        return res.status(400).json({
            message: "Title and artist are required"
        });
    }

    const newSong = {
        id: nextId++,
        title: title,
        artist: artist
    };

    songs.push(newSong);
    res.status(201).json(newSong);
});

// Update an existing song
app.put("/songs/:id", (req, res) => {
    const song = songs.find(
        s => s.id === Number(req.params.id)
    );

    if (!song) {
        return res.status(404).json({
            message: "Song not found"
        });
    }

    const { title, artist } = req.body;

    if (!title || !artist) {
        return res.status(400).json({
            message: "Title and artist are required"
        });
    }

    song.title = title;
    song.artist = artist;

    res.json(song);
});

// Delete a song
app.delete("/songs/:id", (req, res) => {
    const index = songs.findIndex(
        s => s.id === Number(req.params.id)
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Song not found"
        });
    }

    songs.splice(index, 1);

    res.json({
        message: "Song deleted successfully"
    });
});

// Start the server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});