const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({ origin: "http://localhost:5173" }));
const port = 8080;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    console.log("this is the home request");
    res.send("Home route working");
});

app.post("/feedback", (req, res) => {
    console.log("POST HIT"); 
    console.log(req.body);
    res.json({ message: "message received" });
});

app.listen(port, () => {
    console.log("Server successfully connected on port 8080");
});