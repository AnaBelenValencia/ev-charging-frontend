import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import api from "@/lib/axios"

/**
 * This component renders a modal dialog to register a new EV charging station.
 * It includes fields for name, location, max power (kW), and an auto-switch timer.
 * Once the form is submitted, it sends a POST request to the backend and resets the fields.
 */
export default function AddStationDialog({ onStationCreated }: { onStationCreated?: () => void }) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")
  const [autoSwitchMinutes, setAutoSwitchMinutes] = useState('15')
  const [location, setLocation] = useState("")
  const [maxKw, setMaxKw] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleCreate = async () => {
    setLoading(true)
    setError("")

    try {
      await api.post("/stations", {
        name,
        location,
        maxCapacityKW: parseFloat(maxKw),
      })

      setOpen(false)
      setName("")
      setLocation("")
      setMaxKw("")
      onStationCreated?.()
    } catch (err) {
      console.error("Error creating station:", err)
      setError("Failed to create station.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-green-700 text-white p-4 rounded-t-md hover:bg-green-500">Add Station</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md p-2 bg-white border border-gray-200 shadow-lg text-gray-800">
        <DialogHeader className="bg-green-700 text-white p-4 rounded-t-md">
          <DialogTitle>Create New Charging Station</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label className="mb-2">Name</Label>
            <Input
              placeholder="EV Charger #1"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <Label className="mb-2">Location</Label>
            <Input
              placeholder="Mexico City"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          <div>
            <Label className="mb-2">Max kW</Label>
            <Input
              type="number"
              placeholder="120"
              value={maxKw}
              onChange={(e) => setMaxKw(e.target.value)}
            />
          </div>

          <div>
            <Label className="mb-2">Change status after</Label>
            <Input
              type="number"
              placeholder="# minutes"
              value={autoSwitchMinutes}
              onChange={(e) => setAutoSwitchMinutes(e.target.value)}
            />
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <Button onClick={handleCreate} disabled={loading} className="w-full bg-green-500 hover:bg-green-400">
            {loading ? "Creating..." : "Create"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
