const mongoose = require('mongoose');

const assetSchema = new mongoose.Schema({
  name:       { type: String, required: true },
  type:       { type: String, enum: ['Village road','Culvert / causeway','Handpump / borewell','Overhead water tank','Irrigation canal','Village streetlight','Anganwadi / school','Primary health centre','Community toilet'], required: true },
  location:   {
    type:        { type: String, default: 'Point' },
    coordinates: { type: [Number], required: true },
  },
  zone:           { type: String, required: true },
  condition:      { type: String, enum: ['Good','Moderate','Critical'], default: 'Good' },
  lastMaintenance:{ type: Date },
  nextMaintenance:{ type: Date },
  department:     { type: String, required: true },
  age:            { type: Number, default: 0 },
  failureRisk:    { type: Number, min: 0, max: 100, default: 0 },
  issueHistory:   [{ type: mongoose.Schema.Types.ObjectId, ref: 'Issue' }],
  images:         [{ type: String }],
  notes:          { type: String },
  createdBy:      { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

assetSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Asset', assetSchema);
