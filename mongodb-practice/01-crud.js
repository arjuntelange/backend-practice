const practiceDb = db.getSiblingDB("mongodb_practice");

// insertOne
practiceDb.students.insertOne({
  name: "Shree",
  city: "Pune",
  marks: 85,
});

// insertMany
practiceDb.students.insertMany([
  {
    name: "Rohan Kulkarni",
    city: "Delhi",
    marks: 91,
  },
  {
    name: "Ananya Deshmukh",
    city: "Nagpur",
    marks: 78,
  },
  {
    name: "Vikram Joshi",
    city: "Pune",
    marks: 88,
  },
]);

// updateOne
practiceDb.students.updateOne(
  { name: "Shree" },
  { $set: { name: "Shree Yadav" } },
);

// updateMany
practiceDb.students.updateMany({ marks: 88 }, { $set: { marks: 90 } });

// find
practiceDb.students.find({ city: "Pune" });

// deleteOne
practiceDb.students.deleteOne({ name: "Vikram Joshi" });
