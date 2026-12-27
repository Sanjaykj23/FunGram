import "dotenv/config";
import express from "express";
import cors from "cors";
import { pool } from "./db.js";

const app = express();

const allowedOrigins = [
  "https://frontend-chi-ashen-11.vercel.app",
  "https://localhost",
  "http://localhost:5173"
];

// Enable CORS for all API routes
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      callback(new Error("Origin not allowed"));
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);

// Parse JSON requests
app.use(express.json());

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Backend running"
  });
});

/*
  DEMO REGISTRATION

  Creates an unverified FunGram account record.

  This is not a complete authentication flow.
  It must not be used to grant access to accounts.
*/
app.post("/api/register", async (req, res) => {
  try {
    const { email } = req.body;

    if (
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid email address"
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    await pool.query(
      `
      INSERT INTO public.fungram_users (
        email,
        email_verified
      )
      VALUES ($1, FALSE)
      ON CONFLICT (email) DO NOTHING
      RETURNING id
      `,
      [normalizedEmail]
    );

    return res.status(202).json({
      success: true,
      message:
        "Error, try in browwser."
    });
  } catch (error) {
    console.error("Registration failed:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to process registration"
    });
  }
});

app.post("/api/login", async (req, res) => {
  try {
    const { email, pass } = req.body;

    if (
      typeof email !== "string" ||
      !email.trim() ||
      email.length > 100 ||
      pass.length<=0
      
    ) {
      return res.status(400).json({
        error: "Enter a valid email and paassword"
      });
    }

    const result = await pool.query(
      `INSERT INTO public.user_details (email, pass)
      VALUES ($1, $2)
      RETURNING id, email, pass, created_at`,
      [email.trim(), pass.trim()]);

    res.status(201).json({
      success: true,
      data: result.rows[0]
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Failed to save user"
    });

    
  }
});

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "FunGram backend is running successfully!"
  });
});

const port = Number(process.env.PORT) || 5000;

app.listen(port, () => {
  console.log(`FunGram API running on port ${port}`);
});
