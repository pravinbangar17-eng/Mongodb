# AI-Based Smart Ambulance Traffic Management System

This project is a comprehensive, AI-powered system designed to optimize ambulance routes and manage traffic signals in real-time, ensuring the fastest possible response times for emergency services.

## System Architecture

The system is designed using a microservices architecture, which promotes scalability, separation of concerns, and independent deployment.

```
+---------------------+      +---------------------+      +---------------------+
|                     |      |                     |      |                     |
|      Frontend       |----->|       Backend       |----->|      AI Service     |
| (React + Vite)      |      |  (Node.js + Express)|      |   (Python + FastAPI)|
|                     |      |                     |      |                     |
+---------------------+      +---------------------+      +---------------------+
       |      ^                      |      ^                      |
       |      |                      |      |                      |
       v      |                      v      |                      |
+---------------------+      +---------------------+      +---------------------+
|   Google Maps API   |      |      Socket.io      |      |   A* Pathfinding    |
+---------------------+      +---------------------+      +---------------------+
                                      |      ^
                                      |      |
                                      v      |
+---------------------+      +---------------------+
|     IoT Service     |      |      MongoDB        |
| (Arduino Simulation)|      |                     |
+---------------------+      +---------------------+

```

### Components:

*   **Frontend**: A React application built with Vite that provides the user interface for monitoring ambulances, viewing maps, and seeing real-time updates. It communicates with the backend via HTTP and WebSockets.
*   **Backend**: A Node.js and Express server that acts as the central hub. It manages ambulance data, communicates with the AI service for route optimization, and pushes real-time updates to the frontend using Socket.io.
*   **AI Service**: A Python-based service (using FastAPI) that exposes an API for complex calculations. Its primary role is to determine the optimal route for an ambulance using pathfinding algorithms like A*.
*   **IoT Service**: This component includes the simulation and code for an Arduino-based traffic light controller. It receives commands from the backend (via a message broker or direct HTTP calls in a real-world scenario) to change traffic signals to green.
*   **Database**: MongoDB is used to store information about ambulances, emergency requests, and user data.
*   **Real-time Engine**: Socket.io is used for bidirectional, real-time communication between the frontend and backend, enabling features like live ambulance tracking and instant UI updates.

This architecture ensures that each part of the system can be developed, deployed, and scaled independently.
