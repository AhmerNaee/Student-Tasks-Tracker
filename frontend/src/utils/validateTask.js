export function validateTask(values) {
  const errors = {};
  const title = values.title.trim();
  const description = values.description.trim();

  if (!title) errors.title = 'Title is required.';
  else if (title.length > 100) errors.title = 'Title cannot exceed 100 characters.';

  if (!description) errors.description = 'Description is required.';
  else if (description.length > 500) errors.description = 'Description cannot exceed 500 characters.';

  if (!['Low', 'Medium', 'High'].includes(values.priority)) errors.priority = 'Select a priority.';
  if (!values.dueDate) errors.dueDate = 'A valid due date is required.';
  if (!['Pending', 'Done'].includes(values.status)) errors.status = 'Select a status.';

  return errors;
}
