import { useCallback, useEffect, useState } from 'react';
import { createTask, deleteTask, getTasks, updateTask } from './api/taskApi.js';
import Header from './components/Header.jsx';
import DashboardStats from './components/DashboardStats.jsx';
import TaskForm from './components/TaskForm.jsx';
import TaskFilters from './components/TaskFilters.jsx';
import TaskList from './components/TaskList.jsx';
import Modal from './components/Modal.jsx';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [actionError, setActionError] = useState('');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(''), 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  const closeEdit = useCallback(() => setEditingTask(null), []);
  const closeDelete = useCallback(() => setDeletingTask(null), []);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const data = await getTasks();
      if (!Array.isArray(data)) throw new Error('The server sent an unexpected response.');
      setTasks(data);
    } catch (error) {
      setLoadError(error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  async function handleCreate(values) {
    const created = await createTask(values);
    setTasks((current) => [created, ...current]);
    setToast('Task added successfully.');
  }

  function replaceTask(updated) {
    setTasks((current) => current.map((task) => (task._id === updated._id ? updated : task)));
  }

  async function handleEdit(values) {
    replaceTask(await updateTask(editingTask._id, values));
    setEditingTask(null);
    setToast('Task updated.');
  }

  async function handleToggle(task) {
    setBusyId(task._id);
    setActionError('');
    try {
      const next = task.status === 'Done' ? 'Pending' : 'Done';
      replaceTask(await updateTask(task._id, { status: next }));
      setToast(`Task marked ${next}.`);
    } catch (error) {
      setActionError(error.message);
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete() {
    const { _id } = deletingTask;
    setDeletingTask(null);
    setBusyId(_id);
    setActionError('');
    try {
      await deleteTask(_id);
      setTasks((current) => current.filter((task) => task._id !== _id));
      setToast('Task deleted.');
    } catch (error) {
      setActionError(error.message);
    } finally {
      setBusyId(null);
    }
  }

  const visibleTasks = tasks.filter(
    (task) =>
      (status === 'All' || task.status === status) &&
      task.title.toLowerCase().includes(search.trim().toLowerCase())
  );

  const pending = tasks.filter((task) => task.status === 'Pending').length;
  const counts = { All: tasks.length, Pending: pending, Done: tasks.length - pending };

  return (
    <>
      <Header tasks={tasks} ready={!loading && !loadError} />
      <main className="container">
        {!loading && !loadError && <DashboardStats tasks={tasks} />}

        <div className="layout">
          <section className="card form-panel">
            <h2>Add New Task</h2>
            <p className="hint">Fill in every field, then press Add Task.</p>
            <TaskForm onSubmit={handleCreate} />
          </section>

          <section>
            <h2>My Tasks</h2>
            <TaskFilters search={search} onSearch={setSearch} status={status} onStatus={setStatus} counts={counts} />
            {actionError && <div className="alert" role="alert">{actionError}</div>}
            {loading ? (
              <div className="loading" role="status">
                <span className="spinner" /> Loading…
              </div>
            ) : loadError ? (
              <div className="alert" role="alert">
                <p>{loadError}</p>
                <button className="btn" onClick={loadTasks}>Try Again</button>
              </div>
            ) : (
              <TaskList
                tasks={visibleTasks}
                total={tasks.length}
                busyId={busyId}
                onToggle={handleToggle}
                onEdit={setEditingTask}
                onDelete={setDeletingTask}
              />
            )}
          </section>
        </div>
      </main>

      {editingTask && (
        <Modal title="Edit Task" onClose={closeEdit}>
          <TaskForm task={editingTask} onSubmit={handleEdit} onCancel={closeEdit} />
        </Modal>
      )}

      {deletingTask && (
        <Modal title="Delete Task" onClose={closeDelete}>
          <p>Are you sure you want to delete “{deletingTask.title}”? This cannot be undone.</p>
          <div className="actions">
            <button className="btn danger" onClick={handleDelete}>Yes, Delete</button>
            <button className="btn" onClick={closeDelete}>Cancel</button>
          </div>
        </Modal>
      )}

      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  );
}
