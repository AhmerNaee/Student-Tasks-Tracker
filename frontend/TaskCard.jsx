import Icon from './Icon.jsx';

function dueInfo(value, done) {
  if (!value) return { text: 'No date', tone: '' };
  const day = value.slice(0, 10);
  const text = new Date(`${day}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
  if (done) return { text, tone: '' };

  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const days = Math.round((Date.parse(`${day}T00:00:00Z`) - today) / 86400000);

  if (days < 0) return { text: `${text} · Overdue`, tone: 'overdue' };
  if (days === 0) return { text: `${text} · Today`, tone: 'soon' };
  if (days === 1) return { text: `${text} · Tomorrow`, tone: 'soon' };
  return { text, tone: '' };
}

export default function TaskCard({ task, busy, onToggle, onEdit, onDelete }) {
  const done = task.status === 'Done';
  const due = dueInfo(task.dueDate, done);
  const priority = task.priority.toLowerCase();

  return (
    <article className={`card task edge-${priority} ${done ? 'is-done' : ''}`}>
      <div className="task-top">
        <span className={`badge priority-${priority}`}>{task.priority} priority</span>
        <span className={`badge ${done ? 'status-done' : 'status-pending'}`}>{task.status}</span>
      </div>
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <div className={`due ${due.tone}`}>
        <Icon name="calendar" size={16} /> {due.text}
      </div>
      <div className="task-actions">
        <button className={`btn ${done ? '' : 'primary'}`} onClick={() => onToggle(task)} disabled={busy}>
          {!done && <Icon name="check" size={16} />}
          {busy ? 'Updating…' : done ? 'Mark Pending' : 'Mark Done'}
        </button>
        <button className="btn icon" onClick={() => onEdit(task)} disabled={busy} aria-label="Edit" title="Edit">
          <Icon name="edit" />
        </button>
        <button className="btn icon danger" onClick={() => onDelete(task)} disabled={busy} aria-label="Delete" title="Delete">
          <Icon name="trash" />
        </button>
      </div>
    </article>
  );
}
