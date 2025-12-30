import { BrowserRouter, Routes, Route } from "react-router-dom"
import Login from "./pages/login.jsx"
import Signup from "./pages/signup.jsx"
import Profile from "./pages/profile.jsx"
import AdminDashboard from "./pages/admin_dashboard.jsx"
import ProtectedRoute from "./components/protected_route.jsx"
import Navbar from "./components/navbar.jsx"
import use_auth from "./hooks/use_auth"

export default function App() {
  const { user, set_user, loading } = use_auth()
  if (loading) return <p>Loading...</p>

  return (
    <BrowserRouter>
      {user && <Navbar user={user} set_user={set_user} />}

      <Routes>
        <Route path="/login" element={<Login set_user={set_user} />} />
        <Route path="/signup" element={<Signup />} />

        <Route
          path="/"
          element={
            <ProtectedRoute user={user}>
              <Profile user={user} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute user={user} role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}