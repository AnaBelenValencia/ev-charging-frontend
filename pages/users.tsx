import { useSession } from "next-auth/react"
import { useEffect } from "react"
import { useRouter } from "next/router"
import DashboardLayout from "@/components/DashboardLayout"
import CreateUserDialog from "@/components/CreateUserDialog"
import UserTable from "@/components/UserTable"

/**
 * Admin-only page for managing users.
 * Redirects non-admin users to the dashboard and renders a user creation dialog with a user table.
 */
export default function UsersPage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === "authenticated" && session?.user.role !== "admin") {
      router.replace("/dashboard")
    }
  }, [status, session, router])

  if (status === "loading") return <p className="p-4">Loading...</p>
  if (session?.user.role !== "admin") return null

  return (
    <DashboardLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-green-800">User management</h1>
        <CreateUserDialog onUserCreated={() => window.location.reload()} />
      </div>

      <div className="border rounded-lg bg-white p-4 shadow">
        <UserTable />
      </div>
    </DashboardLayout>
  )
}
