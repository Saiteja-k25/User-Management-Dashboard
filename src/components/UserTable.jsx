import UserRow from './UserRow'

const COLS = [
  { key: 'id',        label: 'ID' },
  { key: 'firstName', label: 'First Name' },
  { key: 'lastName',  label: 'Last Name' },
  { key: 'email',     label: 'Email' },
  { key: 'department',label: 'Department' },
]

function SortIcon({ active, order }) {
  if (!active) return <span className="sort-neutral">↕</span>
  return <span className="sort-active">{order === 'asc' ? '↑' : '↓'}</span>
}

export default function UserTable({ users, sortField, sortOrder, onSort, onEdit, onDelete }) {
  if (users.length === 0) {
    return (
      <div className="empty-state">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.5">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <line x1="23" y1="11" x2="17" y2="11"/>
        </svg>
        <p>No users found matching your criteria.</p>
        <span>Try adjusting your search or filters.</span>
      </div>
    )
  }

  return (
    <div className="table-wrapper">
      <table className="user-table">
        <thead>
          <tr>
            {COLS.map(col => (
              <th
                key={col.key}
                onClick={() => onSort(col.key)}
                className="th-sortable"
                title={`Sort by ${col.label}`}
              >
                {col.label}
                <SortIcon active={sortField === col.key} order={sortOrder} />
              </th>
            ))}
            <th className="th-actions">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <UserRow
              key={user.id}
              user={user}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}
