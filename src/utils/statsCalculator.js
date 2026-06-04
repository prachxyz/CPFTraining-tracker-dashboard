export function calculateStats(enrollments) {
  const total = enrollments.length;
  if (total === 0) return { completed: 0, inProgress: 0, overdue: 0, notStarted: 0, passRate: 0, overdueRate: 0 };

  const completed = enrollments.filter(e => e.Status === 'Completed').length;
  const inProgress = enrollments.filter(e => e.Status === 'In Progress').length;
  const overdue = enrollments.filter(e => e.Status === 'Overdue').length;
  const notStarted = enrollments.filter(e => e.Status === 'Not Started').length;

  return {
    completed,
    inProgress,
    overdue,
    notStarted,
    total,
    passRate: Math.round((completed / total) * 100),
    overdueRate: Math.round((overdue / total) * 100),
  };
}

export function calcBUStats(enrollments, employees) {
  const bus = [...new Set(employees.filter(e => e.Status === 'Active').map(e => e.BU))];
  return bus.map(bu => {
    const buEmpIds = employees.filter(e => e.BU === bu && e.Status === 'Active').map(e => e.Employee_ID);
    const buEnrollments = enrollments.filter(e => buEmpIds.includes(e.Employee_ID));
    const stats = calculateStats(buEnrollments);
    return { bu, ...stats };
  });
}

export function getLowestPassCourses(enrollments, courses, topN = 3) {
  return courses
    .filter(c => c.Course_Status === 'Active')
    .map(course => {
      const courseEnrollments = enrollments.filter(e => e.Course_ID === course.Course_ID);
      const stats = calculateStats(courseEnrollments);
      return { ...course, ...stats };
    })
    .filter(c => c.total > 0)
    .sort((a, b) => a.passRate - b.passRate)
    .slice(0, topN);
}
