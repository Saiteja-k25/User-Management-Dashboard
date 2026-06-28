export default function UserRow({ user, onEdit, onDelete }) {
  return (
    <tr className="user-row">
      <td className="td-id">{user.id}</td>
      <td className="td-name">{user.firstName}</td>
      <td className="td-name">{user.lastName}</td>
      <td className="td-email">{user.email}</td>
      <td>
        <span className={`dept-badge dept-${user.department.toLowerCase()}`}>
          {user.department}
        </span>
      </td>
      <td>
        <div className="row-actions">
          <button className="btn-edit" onClick={() => onEdit(user)}>Edit</button>
          <button className="btn-delete" onClick={() => onDelete(user.id)}>Delete</button>
        </div>
      </td>
    </tr>
  )
}
