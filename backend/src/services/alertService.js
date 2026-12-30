const Alert = require('../models/Alert');

const DEPT_MAP = {
  'Road erosion / pothole': 'Panchayat works',
  'Blocked culvert / flooding': 'Panchayat works',
  'Handpump failure / no water': 'Drinking water team',
  'Tank leak / low supply': 'Drinking water team',
  'Canal blockage / breach': 'Water users association',
  'Light outage': 'Rural electrical team',
  'Damaged roof / classroom': 'Education team',
  'PHC access disruption': 'Health team',
  'Toilet water / drainage': 'Sanitation team',
};

async function createSmartAlert(issue) {
  const dept = issue.department || DEPT_MAP[issue.type] || 'Panchayat works';
  const isCritical = ['Critical', 'High'].includes(issue.severity);

  const alert = await Alert.create({
    message: `${isCritical ? '🚨' : '⚠️'} ${issue.type} reported — Assigned to ${dept}`,
    type: isCritical ? 'critical' : 'warning',
    department: dept,
    issue: issue._id,
    targetRole: isCritical ? 'All' : 'Department Officer',
  });

  if (global.io) global.io.emit('new-alert', alert);
  return alert;
}

module.exports = { createSmartAlert };
