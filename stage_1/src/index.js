import express from "express";
import { config } from "./config.js";

const app = express();

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
  });
});

app.listen(config.PORT, () => {
  console.log(`Server running on port ${config.PORT}`);
});
