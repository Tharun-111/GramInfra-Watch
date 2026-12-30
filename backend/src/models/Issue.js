const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema({
  type: { type: String, enum: [
    'Road erosion / pothole','Blocked culvert / flooding','Handpump failure / no water',
    'Tank leak / low supply','Canal blockage / breach','Light outage','Damaged roof / classroom',
    'PHC access disruption','Toilet water / drainage','Other'
  ], required: true },
  description:  { type: String, required: true },
  location:     {
    type:        { type: String, default: 'Point' },
    coordinates: { type: [Number] },
    address:     { type: String },
  },
  images:       [{ type: String }],
  status:       { type: String, enum: ['Open','In Progress','Resolved','Closed'], default: 'Open' },
  severity:     { type: String, enum: ['Low','Medium','High','Critical'], required: true },
  department:   { type: String },
  asset:        { type: mongoose.Schema.Types.ObjectId, ref: 'Asset' },
  reporter:     { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  assignedTo:   { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  resolvedAt:   { type: Date },
  aiAnalysis:   {
    damageType:   String,
    confidence:   Number,
    severity:     String,
    urgency:      String,
    boundingBox:  [[Number]],
    description:  String,
  },
}, { timestamps: true });

issueSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Issue', issueSchema);
