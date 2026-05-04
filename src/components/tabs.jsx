function Tabs({ currentFilter, onFilterChange }) {
  return (
    <div className="tabs-container">
      <div className="tabs">
        <button className={`tab-btn ${currentFilter === 'all' ? 'active' : ''}`} onClick={() => onFilterChange('all')}>
          📚 All
        </button>
        <button className={`tab-btn ${currentFilter === 'tutorial' ? 'active' : ''}`} onClick={() => onFilterChange('tutorial')}>
          🎓 Tutorials
        </button>
        <button className={`tab-btn ${currentFilter === 'project' ? 'active' : ''}`} onClick={() => onFilterChange('project')}>
          💻 Projects
        </button>
        <button className={`tab-btn ${currentFilter === 'lab' ? 'active' : ''}`} onClick={() => onFilterChange('lab')}>
          🧪 Labs
        </button>
        <button className={`tab-btn ${currentFilter === 'ctf' ? 'active' : ''}`} onClick={() => onFilterChange('ctf')}>
          🏁 CTF Writeups
        </button>
      </div>
    </div>
  );
}
export default Tabs;