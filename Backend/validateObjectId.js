const mongoose = require('mongoose');

// An id that is not a valid MongoDB ObjectId can never exist, so it returns 404.
function validateObjectId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ message: 'Task not found' });
  }
  next();
}

module.exports = validateObjectId;
