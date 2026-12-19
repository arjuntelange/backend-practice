const practiceDb = db.getSiblingDB("mongodb_practice");

practiceDb.students.insertOne({
  name: "Shree",
  city: "Pune",
  marks: 85,
});

practiceDb.students.find();
