const practiceDb = db.getSiblingDB("mongodb_practice");

// and
const puneStudentsAbove80 = practiceDb.students.find({
  $and: [{ city: "Pune" }, { marks: { $gt: 80 } }],
});

// or
const studentsFromPuneOrNagpur = practiceDb.students.find({
  $or: [{ city: "Pune" }, { city: "Nagpur" }],
});

// not equal
const studentsOutsidePune = practiceDb.students.find({
  city: { $ne: "Pune" },
});

// not in
const studentsOutsidePuneAndDelhi = practiceDb.students.find({
  city: { $nin: ["Pune", "Delhi"] },
});

// projection
const studentNamesAndMarks = practiceDb.students.find(
  { marks: { $gt: 80 } },
  { _id: 0, name: 1, marks: 1 },
);
