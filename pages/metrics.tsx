import DashboardLayout from "@/components/DashboardLayout"
import MetricsDashboard from "@/components/MetricsDashboard"

/**
 * Page that displays system metrics for EV charging stations.
 * Uses the main dashboard layout and includes visual summaries like total stations and status distribution.
 */
export default function MetricsPage() {
  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold text-green-800 mb-6">Metrics</h1>
      <MetricsDashboard />
    </DashboardLayout>
  )
}
