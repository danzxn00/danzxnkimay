const express = require("express");
const fs = require("fs");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Ambil data akun dari file users.json
let users = JSON.parse(fs.readFileSync("users.json"));

// Endpoint login
app.post("/login", (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
        res.json({ success: true, message: "Login berhasil", token: "TOKEN-" + Date.now() });
    } else {
        res.json({ success: false, message: "Username atau password salah" });
    }
});

app.get("/", (req, res) => {
    res.send("API Login Berjalan ✅");
});

// Gunakan port dari Render atau default 3000
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server jalan di port ${PORT}`));