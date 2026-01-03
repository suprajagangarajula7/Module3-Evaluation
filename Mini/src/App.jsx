import React from 'react'
import { AuthProvider } from './context/AuthContext'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import ProtectedRoute from './routes/ProtectedRoute'
import AdminDashboard from './pages/AdminDashboard'
import UpdateRestaurant from './pages/UpdateRestaurant'
import CustomerDashboard from './pages/CustomerDashboard'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login/>} />
        <Route path='/admin/dashboard' element={
          <ProtectedRoute role="admin">
            <AdminDashboard/>
          </ProtectedRoute>
        }
        />
        <Route path='/admin/restaurants/update/:id' element={
          <ProtectedRoute role="admin">
            <UpdateRestaurant/>
          </ProtectedRoute>
        }
        />
        <Route path='/customers/dashboard' element={
          <ProtectedRoute role="customer">
            <CustomerDashboard/>
          </ProtectedRoute>
        }
        />

      </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
