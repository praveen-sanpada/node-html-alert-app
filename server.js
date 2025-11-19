const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

// Listen for client connection
io.on('connection', (socket) => {
    console.log("User Connected:", socket.id);
});

// API to trigger alert
app.post('/send_alert', (req, res) => {
    const { title, message } = req.body;

    // Emit alert globally
    io.emit("FULL_SCREEN_ALERT", { title, message });

    res.json({ success: true, message: "Alert Sent" });
});

server.listen(5000, () => {
    console.log("Server running on 5000");
});
