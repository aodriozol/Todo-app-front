import './App.css'
import TodoApp from '../components/TodoApp'
import { Routes, Route, Navigate } from 'react-router-dom'
import {Login} from './pages/Login'
import {Register} from './pages/Register'
import { useAuth } from './context/AuthContext'

export function App() {
  const { token } = useAuth()

  return (
    <Routes>
      <Route
        path="/login"
        element={!token ? <Login /> : <Navigate to="/" />}
      />

      <Route
        path="/register"
        element={!token ? <Register /> : <Navigate to="/" />}
      />

      <Route
        path="/"
        element={token ? <TodoApp /> : <Navigate to="/login" />}
      />
    </Routes>
  )
}
