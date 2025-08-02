import { useEffect, useState } from "react"
import { Skeleton } from "@/components/ui/skeleton"
import api from "@/lib/axios"

type User = {
  id: string
  email: string
  role: string
}

/**
 * Displays a list of users in a simple table.
 * Fetches the user list from the backend and renders email and role.
 * Shows loading skeletons while the data is being retrieved.
 */
export default function UserTable() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await api.get<User[]>("/users")
        setUsers(res.data)
      } catch (err) {
        console.error("Error fetching users:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  if (loading) {
    return (
      <div className="space-y-2">
        <Skeleton className="h-8 w-full" />
        <Skeleton className="h-8 w-full" />
      </div>
    )
  }

  return (
    <table className="w-full text-left border-t border-gray-300 mt-4">
      <thead>
        <tr className="text-sm text-gray-700">
          <th className="py-2">Email</th>
          <th className="py-2">Role</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <tr key={user.id} className="border-t text-sm text-gray-700">
            <td className="py-2">{user.email}</td>
            <td className="py-2">{user.role === 'admin' ? 'Admin' : 'Station Manager'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
