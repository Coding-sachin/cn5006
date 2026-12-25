const mongoose = require("mongoose");

// Replace YOUR_NEW_PASSWORD with your actual MongoDB Atlas password
const MONGO_URI =
  "mongodb+srv://sachinsah4555_db_user:Sachin12345@cluster0.ufu2c9v.mongodb.net/Employee?retryWrites=true&w=majority&appName=Cluster0";

// Create Schema
const PersonSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: Number,
  gender: String,
  salary: Number
});

// Create Model
const Person = mongoose.model(
  "Person",
  PersonSchema,
  "personCollection"
);

// Insert One Document
async function insertOne() {
  const doc1 = new Person({
    name: "NHQ",
    age: 32,
    gender: "Male",
    salary: 1234
  });

  const savedDoc = await doc1.save();

  console.log("One document inserted");
  console.log(savedDoc);
}

// Main Function
async function main() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGO_URI);

    console.log("✅ Connected to MongoDB");

    // Insert document
    await insertOne();

  } catch (err) {
    console.error("❌ Error:", err.message);
  } finally {
    await mongoose.connection.close();
    console.log("🔒 Connection closed");
  }
}

main();