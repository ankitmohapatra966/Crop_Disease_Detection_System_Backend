const SearchResult = require('../models/SearchResult');

async function listHistory(req, res) {
  const items = await SearchResult.find({ userId: req.user.id }).sort({ createdAt: -1 }).limit(200);
  res.json(items);
}

async function addHistory(req, res) {
  const { query, result } = req.body || {};
  const item = await SearchResult.create({ userId: req.user.id, query, result });
  res.status(201).json(item);
}

module.exports = { listHistory, addHistory };


