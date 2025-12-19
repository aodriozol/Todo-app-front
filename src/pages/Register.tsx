import React, { useState } from "react";
import api from "../api/axios";
import { useNavigate, Link } from "react-router-dom";

export const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validación básica de contraseñas
    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    try {
      // Petición al endpoint de registro del backend NestJS
      await api.post("/auth/register", {
        email,
        password,
      });

      alert("Registro exitoso. Ahora puedes iniciar sesión.");
      navigate("/login"); // Redirige al login tras el éxito [cite: 24]
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al registrar usuario");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-purple-950 p-4">
      <div className="w-full max-w-md bg-slate-900 p-8 rounded-lg shadow-2xl border border-slate-800">
        <h2 className="text-white text-3xl font-bold text-center mb-8">Crear Cuenta</h2>
        
        {error && (
          <div className="bg-red-500/10 border border-red-500 text-red-500 p-3 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleRegister} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-gray-400 text-sm">Correo Electrónico</label>
            <input
              type="email"
              className="p-3 rounded bg-slate-800 border border-slate-700 text-white outline-none focus:border-purple-500 transition"
              placeholder="ejemplo@correo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-gray-400 text-sm">Contraseña</label>
            <input
              type="password"
              className="p-3 rounded bg-slate-800 border border-slate-700 text-white outline-none focus:border-purple-500 transition"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-gray-400 text-sm">Confirmar Contraseña</label>
            <input
              type="password"
              className="p-3 rounded bg-slate-800 border border-slate-700 text-white outline-none focus:border-purple-500 transition"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="mt-4 bg-purple-700 hover:bg-purple-800 text-white font-bold py-3 rounded-md transition duration-300 shadow-lg"
          >
            Registrarse
          </button>
        </form>

        <p className="text-gray-400 text-center mt-6 text-sm">
          ¿Ya tienes una cuenta?{" "}
          <Link to="/login" className="text-purple-400 hover:text-purple-300 font-semibold">
            Inicia sesión aquí
          </Link>
        </p>
      </div>
    </div>
  );
};
