import "dotenv/config";
import express, { Application, Request, Response } from "express";
import cors from "cors";
import { connectDB } from "./src/database/db-connect";   // פונקציית החיבור ל־Mongo

const app: Application = express();

app.use(cors());
app.use(express.json());

app.get("/", (_req: Request, res: Response) => {
  res.json({ message: "API is running " });
});

(async () => {
  try {
    await connectDB();
    const port = Number(process.env.PORT ?? 5000);
    app.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`);
    });
  } catch (err) {
    console.error("Startup failed:", err);
    process.exit(1);
  }
})();
