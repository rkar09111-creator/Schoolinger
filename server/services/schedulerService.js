const { Timetable, Section, Subject } = require('../models/academicModel');
const { Staff } = require('../models/studentStaffModel');

/**
 * Generate a timetable for a section based on constraints
 * This is a simplified greedy algorithm for demonstration.
 * Real-world enterprise systems use backtracking or genetic algorithms.
 */
exports.generateTimetable = async (sectionId, academicYear) => {
  const section = await Section.findById(sectionId).populate('branch');
  const subjects = await Subject.find({ branch: section.branch._id });
  const teachers = await Staff.find({ branch: section.branch._id });

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const periodsPerDay = 6;
  const slots = [];

  for (const day of days) {
    for (let period = 1; period <= periodsPerDay; period++) {
      // Logic to find a subject that needs more hours
      const subject = subjects[Math.floor(Math.random() * subjects.length)];
      
      // Logic to find a teacher qualified for this subject
      const teacher = teachers.find(t => t.subjects.includes(subject._id)) || teachers[0];

      // Check constraints: Is teacher free at this day/period?
      const existingConflict = await Timetable.findOne({
        'slots.day': day,
        'slots.period': period,
        'slots.teacher': teacher._id,
        academicYear
      });

      if (!existingConflict) {
        slots.push({
          day,
          period,
          subject: subject._id,
          teacher: teacher._id,
          room: section.room,
          startTime: `${8 + period}:00 AM`, // Simplified
          endTime: `${9 + period}:00 AM`
        });
      }
    }
  }

  return await Timetable.findOneAndUpdate(
    { section: sectionId, academicYear },
    { slots },
    { upsert: true, new: true }
  );
};
