import { useState } from 'react'

export default function FilterPopup({ filters, departments, onApply, onClear, onClose }) {
  const [local, setLocal] = useState({ ...filters })

  function handle(e) {
    const { name, value } = e.target
    setLocal(prev => ({ ...prev, [name]: value }))
  }

  function handleBackdrop(e) {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <div className="modal-overlay" onClick={handleBackdrop}>
      <div className="modal modal--sm">
        <div className="modal-head">
          <h2>Filter Users</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <div className="field">
          <label>First Name</label>
          <input
            name="firstName"
            value={local.firstName}
            onChange={handle}
            placeholder="Filter by first name"
          />
        </div>

        <div className="field">
          <label>Last Name</label>
          <input
            name="lastName"
            value={local.lastName}
            onChange={handle}
            placeholder="Filter by last name"
          />
        </div>

        <div className="field">
          <label>Email</label>
          <input
            name="email"
            value={local.email}
            onChange={handle}
            placeholder="Filter by email"
          />
        </div>

        <div className="field">
          <label>Department</label>
          <select name="department" value={local.department} onChange={handle}>
            <option value="">All Departments</option>
            {departments.map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        <div className="modal-footer">
          <button className="btn-ghost" onClick={onClear}>Clear All</button>
          <button className="btn-primary" onClick={() => onApply(local)}>Apply</button>
        </div>
      </div>
    </div>
  )
}
