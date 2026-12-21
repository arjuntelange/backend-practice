const practiceDb = db.getSiblingDB("mongodb_practice");

// gt
const studentsAbove85 = practiceDb.students.find({ marks: { $gt: 85 } });

// lte
const studentsScoring80OrLess = practiceDb.students.find({
  marks: { $lte: 80 },
});

// gte and lte
const studentsBetween80And95 = practiceDb.students.find({
  marks: { $gte: 80, $lte: 95 },
});

// in
const studentsFromPuneOrDelhi = practiceDb.students.find({
  city: { $in: ["Pune", "Delhi"] },
});

// sort
const studentsByHighestMarks = practiceDb.students.find().sort({ marks: -1 });

// limit
const topTwoStudents = practiceDb.students.find().sort({ marks: -1 }).limit(2);
