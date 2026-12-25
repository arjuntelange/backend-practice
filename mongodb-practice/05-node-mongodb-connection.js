import { MongoClient } from "mongodb";

const url = "mongodb://127.0.0.1:27017/";
const client = new MongoClient(url);

async function Connect() {
  try {
    await client.connect();
    console.log("Connected successfully to MongoDB!");

    const db = client.db("mongodb_practice");
    const students = db.collection("students");

    const result = await students.find({}).toArray();
    console.log("Students found:", result);
  } catch (error) {
    console.log("Connection failed: ", error.message);
    process.exitCode = 1;
  } finally {
    await client.close();
  }
}

Connect();
