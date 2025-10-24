const mongoose = require('mongoose');

const searchResultSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
    query: { type: String },
    result: { type: Object },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SearchResult', searchResultSchema);


