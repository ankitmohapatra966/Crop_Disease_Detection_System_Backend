const Progress = require('../models/Progress');

async function getProgress(req, res) {
  const { taskKey } = req.params;
  const item = await Progress.findOne({ userId: req.user.id, taskKey });
  res.json(item || { taskKey, percent: 0, status: 'pending' });
}

async function upsertProgress(req, res) {
  const { taskKey } = req.params;
  const { percent, status, meta } = req.body || {};
  const item = await Progress.findOneAndUpdate(
    { userId: req.user.id, taskKey },
    { $set: { percent, status, meta } },
    { new: true, upsert: true }
  );
  res.json(item);
}

module.exports = { getProgress, upsertProgress };


