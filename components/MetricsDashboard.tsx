import { useEffect, useState } from "react"
import api from "@/lib/axios"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Doughnut } from "react-chartjs-2"
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js"

ChartJS.register(ArcElement, Tooltip, Legend)

type Metrics = {
  totalStations: number
  activeStations: number
  inactiveStations: number
  avgCapacity: number
}

/**
 * Displays real-time metrics for the EV charging stations.
 * Fetches data from the backend and renders total count, average capacity,
 * and a doughnut chart showing the active/inactive distribution.
 */
export default function MetricsDashboard() {
  const [metrics, setMetrics] = useState<Metrics | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchMetrics() {
      try {
        const res = await api.get("/metrics")
        setMetrics(res.data)
      } catch (err) {
        console.error("Error loading metrics:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchMetrics()
  }, [])

  if (loading || !metrics) {
    return <p className="text-sm text-gray-500">Loading metrics...</p>
  }

  const data = {
    labels: ["Active", "Inactive"],
    datasets: [
      {
        label: "Stations",
        data: [metrics.activeStations, metrics.inactiveStations],
        backgroundColor: ["#16a34a", "#9ca3af"],
        borderWidth: 1,
      },
    ],
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Total Stations</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold text-green-700">{metrics.totalStations}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Average Capacity</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold text-green-700">{metrics.avgCapacity} kW</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Status Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <Doughnut data={data} />
        </CardContent>
      </Card>
    </div>
  )
}
