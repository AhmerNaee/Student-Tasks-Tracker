import TaskCard from './TaskCard.jsx';
import Icon from './Icon.jsx';

export default function TaskList({ tasks, total, busyId, onToggle, onEdit, onDelete }) {
  if (tasks.length === 0) {
    return (
      <div className="card empty">
        <span className="empty-icon"><Icon name={total === 0 ? 'plus' : 'search'} size={30} /></span>
        <h3>{total === 0 ? 'No tasks yet' : 'No matching tasks'}</h3>
        <p>{total === 0 ? 'Add your first task using the form.' : 'Try a different search or filter.'}</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          busy={busyId === task._id}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
