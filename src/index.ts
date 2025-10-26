import express from "express";
import { connectDB } from "./db";
import "dotenv/config";

import bookRoutes from "./routes/book";
import { errorhandler } from "./middlewares/errorHandler";

const app = express();
const PORT = process.env.port || 3000;

app.use(express.json());
app.use("/books", bookRoutes);

connectDB();

app.get("/", (req, res) => {
  res.json({ message: "Bienvenue sur book-api" });
});

app.listen(PORT, () => {
  console.log("✅ Serveur en marche sur le port 3000");
});

app.all(/.*/, (req, res) => {
  res.status(404).json({ message: "Route non trouvée" });
});

app.use(errorhandler);

export default app;
