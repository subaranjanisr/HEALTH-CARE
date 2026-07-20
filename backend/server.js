const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Database Connection
const mongoURI = process.env.MONGODB_URI || "mongodb+srv://subaranjanisr:subakec%4025@cluster0.mdhfw7a.mongodb.net/hospitalDB?retryWrites=true&w=majority";

mongoose.connect(mongoURI)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch(err => {
    console.log("❌ MongoDB Connection Error:");
    console.error(err);
  });

// --- Patient Model & Route (User added) ---
const PatientSchema = new mongoose.Schema({
  name: String,
  age: Number,
  department: String
});

const Patient = mongoose.model("Patient", PatientSchema);

app.post("/add-patient", async (req, res) => {
  try {
    const patient = new Patient(req.body);
    await patient.save();
    res.send("Patient saved successfully");
  } catch (err) {
    res.status(500).send("Error saving patient");
  }
});

// --- Auth Routes (AI added) ---
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

// Root Route
app.get('/', (req, res) => {
  res.send('Smart Care Backend is running...');
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
