import { useSession } from "next-auth/react"
import { useRouter } from "next/router"
import { useEffect } from "react"
import DashboardLayout from "@/components/DashboardLayout"
import StationList from "@/components/StationList"
import AddStationDialog from "@/components/AddStationDialog"

/**
 * Page that displays the list of EV charging stations for authenticated users.
 * Redirects unauthenticated users to the login screen.
 * Allows adding new stations and shows the station list with filters.
 */
export default function DashboardPage() {
  const { status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/")
    }
  }, [status, router])

  if (status === "loading") {
    return <p className="p-6">Loading...</p>
  }

  return (
    <DashboardLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-green-800">Charging Stations</h1>
        <AddStationDialog onStationCreated={() => window.location.reload()} />
      </div>

      <StationList />
    </DashboardLayout>
  )
}
