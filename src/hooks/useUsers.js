import { useState, useEffect } from 'react'
import { getUsers } from '../api/userService'
import { DEPARTMENTS } from '../utils/constants'

function mapUser(raw) {
  const parts = raw.name.split(' ')
  return {
    id: raw.id,
    firstName: parts[0] || '',
    lastName: parts.slice(1).join(' ') || '',
    email: raw.email,
    department: DEPARTMENTS[(raw.id - 1) % DEPARTMENTS.length]
  }
}

export function useUsers() {
  const [users, setUsers]   = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]   = useState(null)

  useEffect(() => {
    getUsers()
      .then(res => {
        setUsers(res.data.map(mapUser))
        setLoading(false)
      })
      .catch(() => {
        setError('Failed to load users. Check your connection and try again.')
        setLoading(false)
      })
  }, [])

  return { users, setUsers, loading, error, setError }
}
