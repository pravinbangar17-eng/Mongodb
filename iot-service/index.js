const { io } = require('socket.io-client');

// Connect to backend
const socket = io('http://localhost:3001');

const SIMULATED_ARDUINO_ID = 'arduino-node-1';

console.log('IoT Simulator initializing...');

socket.on('connect', () => {
  console.log('Connected to Backend (Hub) - IoT Node:', SIMULATED_ARDUINO_ID);
  
  // Register as an IoT traffic node
  socket.emit('register_iot', { nodeId: SIMULATED_ARDUINO_ID, location: 'Junction D' });
});

socket.on('emergency_vehicle_approaching', (data) => {
  console.log('\n[ALERT] Emergency Vehicle Detected!');
  console.log(`Pathing to: ${data.target}`);
  console.log(`[ACTION] Preempting signal... Changing ${SIMULATED_ARDUINO_ID} to GREEN for emergency lane.`);
  
  // Simulate delay of physical relay turn
  setTimeout(() => {
    socket.emit('traffic_light_status', {
      nodeId: SIMULATED_ARDUINO_ID,
      status: 'GREEN_OVERRIDE',
      timestamp: new Date()
    });
    console.log('[STATUS] Signal is GREEN. Waiting for vehicle to pass...');
  }, 1000);
});

socket.on('emergency_vehicle_passed', () => {
  console.log('\n[ACTION] Vehicle cleared. Restoring standard traffic light cycle.');
});

socket.on('disconnect', () => {
  console.log('Disconnected from backend. Waiting for reconnect...');
});
