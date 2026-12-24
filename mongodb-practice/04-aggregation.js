const practiceDb = db.getSiblingDB("mongodb_practice");

const studentsInEachCity = practiceDb.students
  .aggregate([
    { $group: { _id: "$city", count: { $sum: 1 } } },
  ])
  .toArray();

const avgMarksEachCity = practiceDb.students
  .aggregate([
    { $group: { _id: "$city", avgMarks: { $avg: "$marks" } } },
  ])
  .toArray();

console.log("Students in each city:", studentsInEachCity);
console.log("Average marks by city:", avgMarksEachCity);