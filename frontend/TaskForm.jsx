import { useState } from 'react';
import { validateTask } from '../utils/validateTask.js';

const EMPTY = { title: '', description: '', priority: 'Medium', dueDate: '', status: 'Pending' };

function toFormValues(task) {
  if (!task) return EMPTY;
  return {
    title: task.title || '',
    description: task.description || '',
    priority: task.priority || 'Medium',
    dueDate: task.dueDate ? task.dueDate.slice(0, 10) : '',
    status: task.status || 'Pending',
  };
}

export default function TaskForm({ task, onSubmit, onCancel }) {
  const [values, setValues] = useState(() => toFormValues(task));
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [apiError, setApiError] = useState('');
  const editing = Boolean(task);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const found = validateTask(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSaving(true);
    setApiError('');
    try {
      await onSubmit({
        ...values,
        title: values.title.trim(),
        description: values.description.trim(),
      });
      if (!editing) setValues(EMPTY);
    } catch (error) {
      setApiError(error.message);
    } finally {
      setSaving(false);
    }
  }

  const errorText = (name) => errors[name] && <small className="field-error">{errors[name]}</small>;

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      {apiError && <div className="alert" role="alert">{apiError}</div>}

      <label>
        Title
        <input name="title" value={values.title} onChange={handleChange} placeholder="e.g. Finish lab report" />
        {errorText('title')}
      </label>

      <label>
        Description
        <textarea name="description" rows="3" value={values.description} onChange={handleChange} placeholder="What needs to be done?" />
        {errorText('description')}
      </label>

      <div className="row">
        <label>
          Priority
          <select name="priority" value={values.priority} onChange={handleChange}>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
          {errorText('priority')}
        </label>
        <label>
          Due date
          <input type="date" name="dueDate" value={values.dueDate} onChange={handleChange} />
          {errorText('dueDate')}
        </label>
      </div>

      <label>
        Status
        <select name="status" value={values.status} onChange={handleChange}>
          <option>Pending</option>
          <option>Done</option>
        </select>
        {errorText('status')}
      </label>

      <div className="actions">
        <button type="submit" className="btn primary" disabled={saving}>
          {saving ? 'Saving…' : editing ? 'Save Changes' : 'Add Task'}
        </button>
        {onCancel && (
          <button type="button" className="btn" onClick={onCancel} disabled={saving}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
