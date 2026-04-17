const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*', // Allow all origins for now
  },
});

app.get('/', (req, res) => {
  res.send('<h1>Smart Ambulance Backend</h1>');
});

// Proxy route for AI Pathfinding
app.post('/api/optimize-route', async (req, res) => {
  try {
    const { start, end } = req.body;
    
    // Call Python AI Service
    const aiResponse = await fetch('http://127.0.0.1:8000/optimize-route', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ start, end })
    });
    
    const data = await aiResponse.json();
    
    // If a valid path is found, send an alert to IoT nodes
    if (data.path) {
      io.emit('emergency_vehicle_approaching', { target: end, path: data.path });
    }
    
    res.json(data);
  } catch (error) {
    console.error("Error communicating with AI service", error);
    res.status(500).json({ error: "Failed to connect to AI routing service" });
  }
});

let connectedIoTNodes = {};

io.on('connection', (socket) => {
  console.log('A client connected:', socket.id);

  socket.on('register_iot', (data) => {
    connectedIoTNodes[socket.id] = data.nodeId;
    console.log(`IoT Node registered: ${data.nodeId}`);
  });

  socket.on('traffic_light_status', (data) => {
    console.log(`[IoT Update] Node ${data.nodeId} changed status to: ${data.status}`);
    // Broadcast back to frontend dash if needed
    io.emit('dashboard_update', data);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
    if (connectedIoTNodes[socket.id]) {
      console.log(`IoT Node disconnected: ${connectedIoTNodes[socket.id]}`);
      delete connectedIoTNodes[socket.id];
    }
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
