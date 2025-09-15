import express from "express";
import { createServer } from "http";
import { initSocket } from "./socket.js";

import userRoutes from "./routes/user.js";
import pollRoutes from "./routes/polls.js";
import voteRoutes from "./routes/votes.js";



const app = express();
app.use(express.json());

// Mount routes
app.use("/users", userRoutes);
app.use("/polls", pollRoutes);
app.use("/votes", voteRoutes);

// Test route
app.get("/", (req, res) => res.send("Polling App Backend is running "));

// HTTP server + Socket.io
const httpServer = createServer(app);
const io = initSocket(httpServer);

// Start server
const PORT = 3000;
httpServer.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));

export { io };
