// src/pages/Login.tsx
import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await api.post("/auth/login", { email, password });
      console.log("LOGIN RESPONSE:", response.data);

      // login() actualiza el contexto y el localStorage 
      login(response.data.token); 
      navigate("/"); // Redirección inmediata
    } catch (error) {
      console.error("Login error:", error);
      alert("Credenciales inválidas");
    }
  };

  // IMPORTANTE: Asegúrate de tener el return con el JSX
  return (
    <div className="flex items-center justify-center min-h-screen bg-purple-950">
      <form onSubmit={handleLogin} className="bg-slate-900 p-8 rounded shadow-lg">
        <h2 className="text-white text-xl mb-4">Iniciar Sesión</h2>
        <input 
          type="email" 
          onChange={(e) => setEmail(e.target.value)}
          className="block w-full mb-2 p-2 rounded bg-gray-800 text-white"
          placeholder="Email"
        />
        <input 
          type="password" 
          onChange={(e) => setPassword(e.target.value)}
          className="block w-full mb-4 p-2 rounded bg-gray-800 text-white"
          placeholder="Password"
        />
        <button type="submit" className="w-full bg-purple-700 text-white p-2 rounded">
          Entrar
        </button>
      </form>
    </div>
  );
}
