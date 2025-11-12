import type { Request, Response } from "express";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import bcrypt from "bcryptjs";
import mongoose, { model } from "mongoose";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());


//MongoDB Connection===========================================================
mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/loginApp")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log(err + " ❌ MongoDB Connection Failed"));


  // User model
  
  const userSchema = new mongoose.Schema({
    email: String,
    password: String
  });
  const User = mongoose.model("User", userSchema);



//Routes=======================================================================
app.post("/register", async (req: Request, res: Response) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ message: "Email and password required" });

  const existing = await User.findOne({ email });
  if (existing)
    return res.status(400).json({ message: "User already exists" });

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = new User({ email, password: hashedPassword });
  await newUser.save();

  res.json({ message: "User registered successfully" });
});

app.post("/login", async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: "Email and password required" });

  const user = await User.findOne({ email });
  if (!user || !user.password)
    return res.status(400).json({ message: "Invalid email or password" });

  const isMatch = await bcrypt.compare(password!, user.password!);
  if (!isMatch)
    return res.status(400).json({ message: "Invalid email or password" });

  res.json({ message: "Login successful" });
});


app.listen(5000, () => console.log("🚀 Server running on port 5000"));
