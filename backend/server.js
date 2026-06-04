// import OpenAI from 'openai';
// import 'dotenv/config';

// const client = new OpenAI({
//   apiKey: process.env.GROQ_API_KEY,
//   baseURL: "https://api.groq.com/openai/v1",
// });

// const response = await client.chat.completions.create({
//   model: "llama-3.3-70b-versatile",
//   messages: [
//     { role: "user", content: "Seven wonders of the world" }
//   ],
// });

// console.log(response.choices[0].message.content);
import express from 'express';
import 'dotenv/config';
import cors from "cors";
import mongoose from "mongoose";
import chatRoutes from "./routes/chat.js";
import authRoutes from "./routes/auth.js"; // NEW


const app = express();
const PORT = 8080;

app.use(express.json());
app.use(cors());

app.use("/api", chatRoutes);
app.use("/api/auth", authRoutes); // NEW

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
  connectDB();
});

const connectDB = async() => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected with Database!");
  } catch(err) {
    console.log("Failed to connect with Db", err);
  }
}

// app.post("/test", async (req, res) => {
//   const options = {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//       "Authorization": `Bearer ${process.env.GROQ_API_KEY}`
//     },
//     body: JSON.stringify({
//       model: "llama-3.3-70b-versatile",
//       messages: [{
//         role: "user",
//         content: req.body.message 
//       }]
//     })
//   };

//   try {
//     const response = await fetch("https://api.groq.com/openai/v1/chat/completions", options);
//     const data = await response.json();
//     console.log(data.choices[0].message.content);
//     res.json(data.choices[0].message.content);
//   } catch(err) {
//     console.log(err);
//   }
// });
