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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select"
import { useState } from "react"
import api from "@/lib/axios"

/**
 * This component renders a modal dialog to create a new user account.
 * It supports user registration with email, password, and role selection (admin or station manager).
 * On successful creation, the form is cleared and the dialog closes.
 */
export default function CreateUserDialog({ onUserCreated }: { onUserCreated?: () => void }) {
  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState("station_manager")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleCreate = async () => {
    setLoading(true)
    setError("")
    try {
      await api.post("/users/register", { email, password, role })
      setOpen(false)
      setEmail("")
      setPassword("")
      setRole("station_manager")
      onUserCreated?.()
    } catch (err) {
      console.error("Error creating user:", err)
      setError("Failed to create user.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-green-700 text-white p-4 rounded-t-md hover:bg-green-500">Create User</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md p-2 bg-white border border-gray-200 shadow-lg text-gray-800">
        <DialogHeader className="bg-green-700 text-white p-4 rounded-t-md">
          <DialogTitle>Create New User</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label className="mb-2">Email</Label>
            <Input
              type="email"
              placeholder="user@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <Label className="mb-2">Password</Label>
            <Input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div>
            <Label className="mb-2">Role</Label>
            <Select value={role} onValueChange={setRole}>
              <SelectTrigger>
                <SelectValue placeholder="Select a role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="station_manager">Station Manager</SelectItem>
              </SelectContent>
            </Select>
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
