const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  message:    { type: String, required: true },
  type:       { type: String, enum: ['critical','warning','info','success'], default: 'info' },
  targetRole: { type: String, enum: ['Admin','Department Officer','All'], default: 'All' },
  department: { type: String },
  issue:      { type: mongoose.Schema.Types.ObjectId, ref: 'Issue' },
  asset:      { type: mongoose.Schema.Types.ObjectId, ref: 'Asset' },
  readBy:     [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  isResolved: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Alert', alertSchema);
