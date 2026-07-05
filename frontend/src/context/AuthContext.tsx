import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import type { ReactNode } from "react";
import type { LoginPayload, RegisterPayload, User } from "../features/user/UserType";
import { UserService } from "../features/user/UserService";

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (data: LoginPayload) => Promise<User>;
  register: (data: RegisterPayload) => Promise<User>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedToken = localStorage.getItem("cinebook_token");
    const savedUser = localStorage.getItem("cinebook_user");

    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }

    setLoading(false);
  }, []);

  const login = async (data: LoginPayload) => {
    const res = await UserService.login(data);

    setToken(res.token);
    setUser(res.user);
    localStorage.setItem("cinebook_token", res.token);
    localStorage.setItem("cinebook_user", JSON.stringify(res.user));

    return res.user;
  };

  const register = async (data: RegisterPayload) => {
    return UserService.register(data);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("cinebook_token");
    localStorage.removeItem("cinebook_user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token,
        loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth doit être utilisé à l'intérieur d'un <AuthProvider>");
  }
  return ctx;
}
