const mongoose = require("mongoose");

// MongoDB Connection URI
const MONGO_URI =
  "mongodb+srv://sachinsah4555_db_user:SACHIN54321@cluster0.ufu2c9v.mongodb.net/Employee?retryWrites=true&w=majority&appName=Cluster0";

// Create Schema
const PersonSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: Number,
  gender: String,
  salary: Number,
  city: String
});

// Create Model
const Person = mongoose.model(
  "Person",
  PersonSchema,
  "personCollection"
);

// Insert Three Documents
async function insertPeople() {
  const people = [
    {
      name: "NHQ",
      age: 32,
      gender: "Male",
      salary: 1234,
      city: "Birmingham"
    },
    {
      name: "Sachin",
      age: 22,
      gender: "Male",
      salary: 2000,
      city: "London"
    },
    {
      name: "Aakash",
      age: 23,
      gender: "Male",
      salary: 1800,
      city: "Manchester"
    }
  ];

  await Person.insertMany(people);

  console.log("✅ Three documents inserted");
}

// Query People from London
async function findLondonPeople() {
  const result = await Person.find({ city: "London" });

  console.log("People from London:");
  console.log(result);
}

// Main Function
async function main() {
  try {
    await mongoose.connect(MONGO_URI);

    console.log("✅ Connected to MongoDB");

    // Insert Records
    await insertPeople();

    // Query London Records
    await findLondonPeople();

  } catch (err) {
    console.error("❌ Error:", err.message);
  } finally {
    await mongoose.connection.close();
    console.log("🔒 Connection closed");
  }
}

main();