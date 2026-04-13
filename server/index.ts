import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import eventRoutes from "./routes/event";

// Initialize

const app = express();
dotenv.config();

const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Define routes

app.get("/", (req, res) => {
  res.send("Hello To your server!");
});
app.use("/events", eventRoutes);

// Init server
app.listen(PORT, () => {
  console.log(`Listening to port: ${PORT}`);
});
