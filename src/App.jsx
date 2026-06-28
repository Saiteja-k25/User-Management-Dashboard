import { useState, useMemo } from 'react'
import { createUser, updateUser, deleteUser } from './api/userService'
import { useUsers } from './hooks/useUsers'
import { DEPARTMENTS } from './utils/constants'
import Header      from './components/Header'
import SearchBar   from './components/SearchBar'
import FilterPopup from './components/FilterPopup'
import UserTable   from './components/UserTable'
import Pagination  from './components/Pagination'
import UserForm    from './components/UserForm'
import ConfirmDelete from './components/ConfirmDelete'

const defaultFilters = { firstName: '', lastName: '', email: '', department: '' }

export default function App() {
  const { users, setUsers, loading, error, setError } = useUsers()

  const [searchQuery, setSearchQuery] = useState('')
  const [filters,     setFilters]     = useState(defaultFilters)
  const [sortField,   setSortField]   = useState('id')
  const [sortOrder,   setSortOrder]   = useState('asc')
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize,    setPageSize]    = useState(10)
  const [showForm,    setShowForm]    = useState(false)
  const [editingUser, setEditingUser] = useState(null)
  const [deletingId,  setDeletingId]  = useState(null)
  const [showFilter,  setShowFilter]  = useState(false)
  const [nextId,      setNextId]      = useState(11)

  // search → filter → sort in one pass
  const processedUsers = useMemo(() => {
    let list = [...users]

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      list = list.filter(u =>
        u.firstName.toLowerCase().includes(q) ||
        u.lastName.toLowerCase().includes(q)  ||
        u.email.toLowerCase().includes(q)
      )
    }

    if (filters.firstName)  list = list.filter(u => u.firstName.toLowerCase().includes(filters.firstName.toLowerCase()))
    if (filters.lastName)   list = list.filter(u => u.lastName.toLowerCase().includes(filters.lastName.toLowerCase()))
    if (filters.email)      list = list.filter(u => u.email.toLowerCase().includes(filters.email.toLowerCase()))
    if (filters.department) list = list.filter(u => u.department === filters.department)

    list.sort((a, b) => {
      const va = String(a[sortField]).toLowerCase()
      const vb = String(b[sortField]).toLowerCase()
      return sortOrder === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va)
    })

    return list
  }, [users, searchQuery, filters, sortField, sortOrder])

  const totalPages   = Math.ceil(processedUsers.length / pageSize)
  const visibleUsers = processedUsers.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  function handleSort(field) {
    if (sortField === field) {
      setSortOrder(o => o === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortOrder('asc')
    }
    setCurrentPage(1)
  }

  async function handleFormSubmit(data) {
    try {
      if (editingUser) {
        await updateUser(editingUser.id, data)
        setUsers(prev => prev.map(u => u.id === editingUser.id ? { ...data, id: editingUser.id } : u))
      } else {
        await createUser(data)
        setUsers(prev => [{ ...data, id: nextId }, ...prev])
        setNextId(n => n + 1)
      }
      setShowForm(false)
      setEditingUser(null)
    } catch {
      setError(editingUser ? 'Failed to update user.' : 'Failed to add user.')
    }
  }

  async function handleDeleteConfirm() {
    try {
      await deleteUser(deletingId)
      setUsers(prev => prev.filter(u => u.id !== deletingId))
    } catch {
      setError('Failed to delete user.')
    } finally {
      setDeletingId(null)
    }
  }

  function openAdd() {
    setEditingUser(null)
    setShowForm(true)
  }

  function openEdit(user) {
    setEditingUser(user)
    setShowForm(true)
  }

  const activeFilters = Object.values(filters).filter(Boolean).length

  return (
    <div className="app">
      <Header onAdd={openAdd} />

      <main className="main">
        {error && (
          <div className="error-banner" role="alert">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <span>{error}</span>
            <button onClick={() => setError(null)} aria-label="Dismiss">×</button>
          </div>
        )}

        <div className="toolbar">
          <SearchBar
            value={searchQuery}
            onChange={v => { setSearchQuery(v); setCurrentPage(1) }}
          />
          <button
            className={`filter-trigger ${activeFilters ? 'filter-trigger--on' : ''}`}
            onClick={() => setShowFilter(true)}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
            </svg>
            {activeFilters ? `Filters (${activeFilters})` : 'Filter'}
          </button>
        </div>

        {loading ? (
          <div className="loading-state">
            <div className="spinner" />
            <p>Loading users...</p>
          </div>
        ) : (
          <>
            <UserTable
              users={visibleUsers}
              sortField={sortField}
              sortOrder={sortOrder}
              onSort={handleSort}
              onEdit={openEdit}
              onDelete={setDeletingId}
            />
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              pageSize={pageSize}
              total={processedUsers.length}
              onPageChange={setCurrentPage}
              onPageSizeChange={s => { setPageSize(s); setCurrentPage(1) }}
            />
          </>
        )}
      </main>

      {showForm && (
        <UserForm
          user={editingUser}
          departments={DEPARTMENTS}
          onSubmit={handleFormSubmit}
          onClose={() => { setShowForm(false); setEditingUser(null) }}
        />
      )}

      {deletingId && (
        <ConfirmDelete
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeletingId(null)}
        />
      )}

      {showFilter && (
        <FilterPopup
          filters={filters}
          departments={DEPARTMENTS}
          onApply={f => { setFilters(f); setCurrentPage(1); setShowFilter(false) }}
          onClear={() => { setFilters(defaultFilters); setCurrentPage(1); setShowFilter(false) }}
          onClose={() => setShowFilter(false)}
        />
      )}
    </div>
  )
}
