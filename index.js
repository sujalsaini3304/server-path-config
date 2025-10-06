import express from "express";
import { configDotenv } from "dotenv";

configDotenv({
  path: ".env",
});

const app = express();

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Server is running.",
    status: 200,
  });
});

app.get("/api/server", (req, res) => {
  res.status(200).json({
    server_url: process.env.PRIMARY_SERVER_URL,
    status: 200,
  });
});

app.listen(process.env.PORT , (req , res)=>{
  console.log("Server is running.")
})
