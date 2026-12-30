import { createContext, ReactNode, useContext, useState } from "react";
import { User } from "../styles/types";
import { WSUserClient } from "../services/user"; // Client API WSUser
import { local } from "../services/produit"; // URL du serveur backend

interface UserContextType {
  user: User | null;
  isConnect: boolean;
  ajouterUser: (user: User) => Promise<User | null>;
  mettreAJourUser: (id_user: number, userMisAJour: User) => Promise<User | null>;
  estConnecte: () => boolean;
  changerEtatConnexion: (etat: boolean) => void;
  verifierUser: (email: string, pwd: string) => Promise<User | null>;
}

const ContextUser = createContext<UserContextType | undefined>(undefined);

export default function ContextUserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isConnect, setConnect] = useState<boolean>(false);
  const wsUserClient = new WSUserClient(local + "user"); // Initialisation du client API

  // Vérifie si l'utilisateur est connecté
  const estConnecte = () => isConnect;

  // Change l'état de la connexion
  const changerEtatConnexion = (etat: boolean) => {
    setConnect(etat);
    if (!etat) setUser(null); // Déconnexion : on supprime les infos utilisateur
  };

  // Ajoute un utilisateur
  const ajouterUser = async (user: User): Promise<User | null> => {
    try {
      const userr = user ;
      console.log("Données envoyées :", JSON.stringify(userr));
      const newUser = await wsUserClient.addUser(user);
      setUser(newUser); // Met à jour l'état global
      setConnect(true);
      return newUser;
    } catch (error) {
      console.error("Erreur lors de l'ajout de l'utilisateur :", error);
      return null;
    }
  };

  // Met à jour un utilisateur
  const mettreAJourUser = async (id_user: number, userMisAJour: User): Promise<User | null> => {
    try {
      const updatedUser = await wsUserClient.updateUser(id_user, userMisAJour);
      setUser(updatedUser);
      return updatedUser;
    } catch (error) {
      console.error("Erreur lors de la mise à jour de l'utilisateur :", error);
      return null;
    }
  };

  // Vérifie si l'utilisateur existe avec l'email et le mot de passe
  const verifierUser = async (email: string, pwd: string): Promise<User | null> => {
    try {
      const userExists = await wsUserClient.verifyUser(email, pwd);
      if (userExists != null) {
        setUser(userExists);
        setConnect(true);
        return userExists;
      }
      return null;
    } catch (error) {
      
      return null;
    }
  };

  return (
    <ContextUser.Provider
      value={{
        user,
        isConnect,
        ajouterUser,
        mettreAJourUser,
        estConnecte,
        changerEtatConnexion,
        verifierUser,
      }}
    >
      {children}
    </ContextUser.Provider>
  );
}

// Hook personnalisé pour utiliser le contexte utilisateur
export function useUserContext() {
  const context = useContext(ContextUser);
  if (!context) {
    throw new Error("useUserContext must be used within a ContextUserProvider");
  }
  return context;
}
