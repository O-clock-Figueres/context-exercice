import { createContext, useContext, useState } from 'react';

type AuthContextType =
  | {
      isLoggedIn: boolean;
      token: string | null;
      pseudo: string | null;
      error: string | null;
      login: (email: string, password: string) => Promise<void>;
      logout: () => void;
    }
  | undefined;

// 1. on définit un contexte
export const AuthContext = createContext<AuthContextType>(undefined);

// 2. on crée un provider pour diffuser la valeur
export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [pseudo, setPseudo] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const login = async (email: string, password: string) => {
    const response = await fetch('http://localhost:3000/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (response.ok) {
      const data = await response.json();
      setIsLoggedIn(true);
      setToken(data.token);
      setPseudo(data.pseudo);
      setError(null); // pour supprimer du state une éventuelle erreur précédente
    } else {
      setError('Erreur de connexion ! Vérifiez vos identifiants.');
    }
  };

  const logout = () => {
    setIsLoggedIn(false);
    setToken(null);
    setPseudo(null);
    setError(null);
  };

  const value = {
    isLoggedIn,
    token,
    pseudo,
    error,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// 3. on crée un hook personnalisé pour utiliser le contexte :
// - de manière plus concise, moins verbeuse
// - en obligeant l'utilisation de notre Provider
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider');
  }
  return context;
}
