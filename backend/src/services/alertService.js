const Alert = require('../models/Alert');

const DEPT_MAP = {
  'Pothole':            'Roads',
  'Road Crack':         'Roads',
  'Streetlight Failure':'Electrical',
  'Water Leak':         'Water',
  'Garbage Overflow':   'Sanitation',
  'Bridge Damage':      'Infrastructure',
  'Broken Railing':     'Infrastructure',
};

async function createSmartAlert(issue) {
  const dept = issue.department || DEPT_MAP[issue.type] || 'Infrastructure';
  const isCritical = ['Critical', 'High'].includes(issue.severity);

  const alert = await Alert.create({
    message: `${isCritical ? '🚨' : '⚠️'} ${issue.type} reported — Assigned to ${dept} Dept`,
    type: isCritical ? 'critical' : 'warning',
    department: dept,
    issue: issue._id,
    targetRole: isCritical ? 'All' : 'Department Officer',
  });

  if (global.io) global.io.emit('new-alert', alert);
  return alert;
}

module.exports = { createSmartAlert };
