import { useEffect, useState } from "react"
import api from "@/lib/axios"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"

type Station = {
  id: string
  name: string
  location: string
  maxCapacityKW: number
  status: "active" | "inactive"
}

/**
 * Displays a list of charging stations with filtering options and inline status toggle.
 * Allows users to filter by status and capacity range, and update a station's status in real time.
 */
export default function StationList() {
  const [stations, setStations] = useState<Station[]>([])
  const [loading, setLoading] = useState(true)

  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all")
  const [minCapacityInput, setMinCapacityInput] = useState("")
  const [maxCapacityInput, setMaxCapacityInput] = useState("")

  const [filters, setFilters] = useState<{
    status: "all" | "active" | "inactive"
    minCapacityKW: string
    maxCapacityKW: string
  }>({
    status: "all",
    minCapacityKW: "",
    maxCapacityKW: "",
  })

  useEffect(() => {
    async function fetchStations() {
      setLoading(true)
      try {
        const params: Record<string, string> = {}
        if (filters.status !== "all") params.status = filters.status
        if (filters.minCapacityKW) params.minCapacityKW = filters.minCapacityKW
        if (filters.maxCapacityKW) params.maxCapacityKW = filters.maxCapacityKW

        const res = await api.get("/stations", { params })
        setStations(res.data)
      } catch (err) {
        console.error("Error fetching stations:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchStations()
  }, [filters])

  if (loading) {
    return <p className="text-sm text-gray-500">Loading stations...</p>
  }

  return (
    <>
      <div className="flex flex-wrap gap-4 mb-4 items-end">
        <div className="flex gap-2">
          {["all", "active", "inactive"].map((option) => (
            <Button
              key={option}
              variant={statusFilter === option ? "default" : "outline"}
              onClick={() => setStatusFilter(option as any)}
              className={statusFilter === option ? 'bg-green-200 hover:bg-green-200' : 'bg-green-600 hover:bg-green-200'}
            >
              {option[0].toUpperCase() + option.slice(1)}
            </Button>
          ))}
        </div>

        <div className="flex gap-2 items-center">
          <label className="text-sm text-gray-700">Min kW:</label>
          <input
            type="number"
            value={minCapacityInput}
            onChange={(e) => setMinCapacityInput(e.target.value)}
            className="border border-gray-300 rounded px-2 py-1 text-sm w-24 text-black"
            placeholder="e.g. 50"
          />

          <label className="text-sm text-gray-700">Max kW:</label>
          <input
            type="number"
            value={maxCapacityInput}
            onChange={(e) => setMaxCapacityInput(e.target.value)}
            className="border border-gray-300 rounded px-2 py-1 text-sm w-24 text-black"
            placeholder="e.g. 150"
          />
        </div>

        <Button
          variant="secondary"
          onClick={() =>
            setFilters({
              status: statusFilter,
              minCapacityKW: minCapacityInput,
              maxCapacityKW: maxCapacityInput,
            })
          }
          className="bg-green-700 hover:bg-green-200 text-white"
        >
          Apply Filters
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stations.map((station) => (
          <Card key={station.id}>
            <CardHeader>
              <CardTitle className="text-green-800">{station.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-gray-700">
              <p><strong>Location:</strong> {station.location}</p>
              <p><strong>Max Capacity:</strong> {station.maxCapacityKW} kW</p>
              <p className="flex items-center gap-2">
                <strong>Status:</strong>
                <Switch
                  checked={station.status === "active"}
                  onCheckedChange={async (checked) => {
                    try {
                      await api.patch(`/stations/${station.id}/status`, {
                        status: checked ? "active" : "inactive",
                      })
                      setStations((prev) =>
                        prev.map((s) =>
                          s.id === station.id ? { ...s, status: checked ? "active" : "inactive" } : s
                        )
                      )
                    } catch (err) {
                      console.error("Failed to update status", err)
                    }
                  }}
                  className="data-[state=checked]:bg-green-600 data-[state=unchecked]:bg-gray-300 transition-colors"
                />
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  )
}
