import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import axios from "axios";

export default function Register() {
  const navigate = useNavigate();
  const location = useLocation();
  const { register } = useAuth();

  const [prenom, setPrenom] = useState("");
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    try {
      await register({
        name: `${prenom} ${nom}`.trim(),
        email,
        password,
      });

      alert("Compte créé avec succès !");
      navigate("/auth/login", { state: location.state });
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.data?.message) {
        setErrorMsg(err.response.data.message);
      } else {
        setErrorMsg("Impossible de créer le compte.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#7f1d1d] text-white flex items-center justify-center">
      <form
        onSubmit={handleRegister}
        className="bg-gray-900 p-6 rounded-lg w-full max-w-sm"
      >
        <h1 className="text-3xl font-bold mb-6">Inscription</h1>

        {errorMsg && (
          <p className="bg-red-900/50 text-red-300 text-sm p-2 rounded mb-4">
            {errorMsg}
          </p>
        )}

        <input
          type="text"
          placeholder="Prénom"
          className="w-full p-2 mb-4 rounded bg-gray-800"
          value={prenom}
          onChange={(e) => setPrenom(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Nom"
          className="w-full p-2 mb-4 rounded bg-gray-800"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 mb-4 rounded bg-gray-800"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Mot de passe"
          className="w-full p-2 mb-4 rounded bg-gray-800"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Création..." : "S'inscrire"}
        </button>

        <p className="mt-4 text-center">
          Déjà un compte ?{" "}
          <Link to="/auth/login" state={location.state} className="text-blue-500">
            Connexion
          </Link>
        </p>
      </form>
    </div>
  );
}
