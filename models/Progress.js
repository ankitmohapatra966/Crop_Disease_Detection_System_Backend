const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
    taskKey: { type: String, index: true },
    percent: { type: Number, min: 0, max: 100 },
    status: { type: String, enum: ['pending', 'running', 'completed', 'failed'], default: 'pending' },
    meta: { type: Object },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Progress', progressSchema);


