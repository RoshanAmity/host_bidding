const express = require("express");
const path = require("path");
const PORT = 1000

const app = express();


app.use(express.static(path.join(__dirname, "bidding/html")));

app.get("/", (req,res) => {
    res.send("<h1>Hello User");
})

// app.get)

app.listen(PORT, () => {console.log(`Server Running on ${PORT}`)})

