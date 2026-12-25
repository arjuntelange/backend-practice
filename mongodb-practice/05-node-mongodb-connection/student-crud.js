import { MongoClient } from "mongodb";

const url = "mongodb://127.0.0.1:27017/";
const client = new MongoClient(url);

async function connect() {
  try {
    await client.connect();
    console.log("Connected successfully to MongoDB!");

    const db = client.db("mongodb_practice");
    const students = db.collection("students");

    const insertResult = await students.insertOne({
      name: "Diya Patil",
      city: "Pune",
      marks: 85,
    });

    console.log(`Inserted student with _id: ${insertResult.insertedId}`);

    const manyInsertResult = await students.insertMany([
      { name: "Meera Iyer", city: "Chennai", marks: 95 },
      { name: "Aditya Chatterjee", city: "Kolkata", marks: 74 },
    ]);

    console.log(`Inserted ${manyInsertResult.insertedCount} students`);

    const studentsList = await students.find().toArray();
    console.log("All students:", studentsList);

    const updatedResult = await students.updateOne(
      {
        name: "Diya Patil",
      },
      {
        $set: { marks: 84 },
      },
    );
    console.log("Students updated:", updatedResult.modifiedCount);

    const deletedResult = await students.deleteOne({
      name: "Meera Iyer",
    });
    console.log("Students deleted:", deletedResult.deletedCount);
  } catch (error) {
    console.error("MongoDB operation failed:", error.message);
    process.exitCode = 1;
  } finally {
    await client.close();
  }
}

connect();
