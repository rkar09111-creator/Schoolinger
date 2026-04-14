const { ExamResult, AcademicRank } = require('../models/examModel');
const { Student } = require('../models/studentStaffModel');
const { Attendance } = require('../models/attendanceModel');

/**
 * Recompute ranks for a specific grade/term
 */
exports.computeRanks = async (branchId, academicYear, term) => {
  // 1. Get all students in the branch
  const students = await Student.find({ branch: branchId });
  
  const studentStats = [];

  for (const student of students) {
    // 2. Aggregate marks for the term
    const results = await ExamResult.find({ 
      student: student._id,
      isPublished: true
    }).populate('exam');

    const termResults = results.filter(r => r.exam.academicYear === academicYear && r.exam.term === term);
    
    const totalMarks = termResults.reduce((acc, curr) => acc + curr.marksObtained, 0);
    const avgMarks = termResults.length > 0 ? totalMarks / termResults.length : 0;

    // 3. Get attendance for tie-breaking
    const attendanceCount = await Attendance.countDocuments({
      student: student._id,
      status: 'present'
      // filter by term dates here in real implementation
    });

    studentStats.push({
      studentId: student._id,
      totalMarks,
      avgMarks,
      attendanceCount,
      behavioralScore: student.behavioralScore
    });
  }

  // 4. Sort with tie-breaking: totalMarks -> attendance -> behavior
  studentStats.sort((a, b) => {
    if (b.totalMarks !== a.totalMarks) return b.totalMarks - a.totalMarks;
    if (b.attendanceCount !== a.attendanceCount) return b.attendanceCount - a.attendanceCount;
    return b.behavioralScore - a.behavioralScore;
  });

  // 5. Save ranks
  const rankPromises = studentStats.map((stat, index) => {
    return AcademicRank.findOneAndUpdate(
      { student: stat.studentId, academicYear, term },
      {
        totalMarks: stat.totalMarks,
        averageMarks: stat.avgMarks,
        gradeRank: index + 1,
        tieBreakScore: stat.attendanceCount + stat.behavioralScore
      },
      { upsert: true, new: true }
    );
  });

  return await Promise.all(rankPromises);
};
