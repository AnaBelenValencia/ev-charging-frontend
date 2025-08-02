import Link from "next/link"
import { ReactNode } from "react"
import { signOut, useSession } from "next-auth/react"
import { LogOut, Home, BarChart, Users } from "lucide-react"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

/**
 * This layout component renders the sidebar navigation and main content area
 * for the dashboard. The sidebar shows different options based on the user's role.
 * It also includes tooltips for each icon and a logout button.
 */
export default function DashboardLayout({ children }: { children: ReactNode }) {
  const { data: session } = useSession()
  const role = session?.user.role

  const isAdmin = role === "admin"
  const isManager = role === "station_manager"

  return (
    <TooltipProvider>
      <div className="flex min-h-screen">

        <aside className="w-20 bg-green-700 text-white flex flex-col items-center py-6 justify-between">

          <div className="flex flex-col items-center gap-6">
            {(isAdmin || isManager) && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link href="/dashboard">
                    <Home className="w-6 h-6 hover:text-green-300 transition-colors" />
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="right">Stations</TooltipContent>
              </Tooltip>
            )}

            {(isAdmin || isManager) && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link href="/metrics">
                    <BarChart className="w-6 h-6 hover:text-green-300 transition-colors" />
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="right">Metrics</TooltipContent>
              </Tooltip>
            )}

            {isAdmin && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link href="/users">
                    <Users className="w-6 h-6 hover:text-green-300 transition-colors" />
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="right">Users</TooltipContent>
              </Tooltip>
            )}
          </div>

          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="hover:text-red-300 transition-colors"
              >
                <LogOut className="w-6 h-6" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="right">Sign out</TooltipContent>
          </Tooltip>
        </aside>

        <main className="flex-1 bg-green-50 p-6 overflow-y-auto">{children}</main>
      </div>
    </TooltipProvider>
  )
}
