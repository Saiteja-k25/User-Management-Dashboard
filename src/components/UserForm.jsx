import { useState, useEffect } from 'react'
import { validateUserForm } from '../utils/validators'

const blank = { firstName: '', lastName: '', email: '', department: '' }

export default function UserForm({ user, departments, onSubmit, onClose }) {
  const [form, setForm]     = useState(blank)
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (user) {
      setForm({
        firstName:  user.firstName,
        lastName:   user.lastName,
        email:      user.email,
        department: user.department,
      })
    } else {
      setForm({ ...blank, department: departments[0] })
    }
  }, [user])

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validateUserForm(form)
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }
    setSaving(true)
    await onSubmit(form)
    setSaving(false)
  }

  function handleBackdrop(e) {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <div className="modal-overlay" onClick={handleBackdrop}>
      <div className="modal">
        <div className="modal-head">
          <h2>{user ? 'Edit User' : 'Add New User'}</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="firstName">First Name</label>
              <input
                id="firstName"
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                placeholder="John"
                className={errors.firstName ? 'is-error' : ''}
                autoFocus
              />
              {errors.firstName && <span className="field-err">{errors.firstName}</span>}
            </div>

            <div className="field">
              <label htmlFor="lastName">Last Name</label>
              <input
                id="lastName"
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                placeholder="Doe"
                className={errors.lastName ? 'is-error' : ''}
              />
              {errors.lastName && <span className="field-err">{errors.lastName}</span>}
            </div>
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="john.doe@company.com"
              className={errors.email ? 'is-error' : ''}
            />
            {errors.email && <span className="field-err">{errors.email}</span>}
          </div>

          <div className="field">
            <label htmlFor="department">Department</label>
            <select
              id="department"
              name="department"
              value={form.department}
              onChange={handleChange}
              className={errors.department ? 'is-error' : ''}
            >
              <option value="">Select department</option>
              {departments.map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
            {errors.department && <span className="field-err">{errors.department}</span>}
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary" disabled={saving}>
              {saving ? 'Saving...' : user ? 'Save Changes' : 'Add User'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
