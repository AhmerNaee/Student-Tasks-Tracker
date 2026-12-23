const PRIORITIES = ['Low', 'Medium', 'High'];
const STATUSES = ['Pending', 'Done'];
const FIELDS = ['title', 'description', 'priority', 'dueDate', 'status'];

// Accepts only real calendar dates in YYYY-MM-DD format (rejects 2026-02-30).
function isValidDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

function checkText(value, name, max) {
  if (typeof value !== 'string' || !value.trim()) return `${name} is required.`;
  if (value.trim().length > max) return `${name} cannot exceed ${max} characters.`;
  return null;
}

const rules = {
  title: (value) => checkText(value, 'Title', 100),
  description: (value) => checkText(value, 'Description', 500),
  priority: (value) => (PRIORITIES.includes(value) ? null : 'Priority must be Low, Medium or High.'),
  dueDate: (value) => (isValidDate(value) ? null : 'Due date must be a valid date (YYYY-MM-DD).'),
  status: (value) => (STATUSES.includes(value) ? null : 'Status must be Pending or Done.'),
};

// partial = true for updates, where only the fields that were sent are checked.
const validateTask = (partial) => (req, res, next) => {
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const required = ['title', 'description', 'priority', 'dueDate'];
  const data = {};
  const errors = [];

  for (const field of FIELDS) {
    const sent = body[field] !== undefined;
    if (!sent && (partial || !required.includes(field))) continue;
    const error = rules[field](body[field]);
    if (error) errors.push(error);
    else data[field] = body[field];
  }

  if (partial && errors.length === 0 && Object.keys(data).length === 0) {
    errors.push('Send at least one field to update.');
  }
  if (errors.length > 0) {
    return res.status(400).json({ message: errors.join(' '), errors });
  }

  req.taskData = data;
  next();
};

module.exports = validateTask;
