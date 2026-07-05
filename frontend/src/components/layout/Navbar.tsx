import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="w-full bg-black/80 backdrop-blur-md px-6 py-4 flex justify-between items-center fixed top-0 left-0 z-50 pointer-events-auto">
      <Link to="/" className="text-blue-600 text-2xl font-bold">
        MFRSCiné
      </Link>

      <div className="flex gap-4 items-center">
        <Link to="/films" className="text-white hover:text-blue-500">
          Films
        </Link>

        {isAuthenticated ? (
          <>
            <Link to="/dashboard">
              <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded text-white">
                Dashboard
              </button>
            </Link>

            {user && (
              <span className="text-gray-300 hidden sm:inline">{user.name}</span>
            )}

            <button
              onClick={handleLogout}
              className="text-white hover:text-red-500"
            >
              Déconnexion
            </button>
          </>
        ) : (
          <>
            <Link to="/auth/login" className="text-white hover:text-blue-500">
              Connexion
            </Link>

            <Link to="/auth/register" className="text-white hover:text-blue-500">
              Inscription
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
