import Icon from './Icon.jsx';

export default function TaskFilters({ search, onSearch, status, onStatus, counts }) {
  return (
    <div className="filters">
      <div className="search">
        <Icon name="search" />
        <input
          type="search"
          value={search}
          onChange={(event) => onSearch(event.target.value)}
          placeholder="Search by title…"
          aria-label="Search tasks by title"
        />
      </div>
      <div className="tabs" role="group" aria-label="Filter by status">
        {['All', 'Pending', 'Done'].map((option) => (
          <button
            key={option}
            type="button"
            className={status === option ? 'active' : ''}
            aria-pressed={status === option}
            onClick={() => onStatus(option)}
          >
            {option} <span>{counts[option]}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
