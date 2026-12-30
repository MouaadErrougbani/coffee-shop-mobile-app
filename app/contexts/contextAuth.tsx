import { createContext, ReactNode, useContext, useState, useEffect } from "react";
import { Alert } from "react-native";
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParam } from "../styles/types"; // Si tu as ce type d'écran défini

// Définit le type pour l'authentification
interface AuthContextType {
  isAuthenticated: boolean;
  user: { username: string } | null;
  login: (username: string, password: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [user, setUser] = useState<{ username: string } | null>(null);

  // Fonction pour gérer la connexion
  const login = (username: string, password: string) => {
    // Simule une vérification d'identifiants
    if (username === "admin" && password === "12345") {
      setIsAuthenticated(true);
      setUser({ username });
      Alert.alert('Succès', 'Connexion réussie');
    } else {
      Alert.alert('Erreur', 'Identifiants incorrects');
    }
  };

  // Fonction pour gérer la déconnexion
  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    Alert.alert('Succès', 'Déconnexion réussie');
  };

  // Gérer l'état initial (si l'utilisateur est déjà connecté, par exemple via un stockage local)
  useEffect(() => {
    const storedUser = { username: 'admin' }; // Simule un stockage persistant
    if (storedUser) {
      setIsAuthenticated(true);
      setUser(storedUser);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook pour utiliser le contexte dans d'autres composants
export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthContext must be used within an AuthProvider");
  }
  return context;
}
