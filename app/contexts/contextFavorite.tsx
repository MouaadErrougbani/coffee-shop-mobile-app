import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { Favorite } from "../styles/types";
import { WSFavorateClient } from "../services/favorite"; // Assuming this client was created earlier.
import { ToastAndroid } from "react-native";
import { local } from "../services/produit";
import { useUserContext } from "./contextUser";

interface FavoriteContextType {
  favorites: Favorite[];
  ajouterFavorite: (nouveauFavorite: Favorite) => void;
  mettreAJourFavorite: (id_user: number, favoriteMisAJour: Partial<Favorite>) => void;
  supprimerFavorite: (id_user: number, id_produit: number) => void;
  getFavoriteByUserId: (id_user: number) => Favorite[] | undefined;
  getFavoriteById(id_user: number, id_produit: number): Favorite | undefined;
  isExiste(id_produit: number): boolean;
}

const ContextFavorite = createContext<FavoriteContextType | undefined>(undefined);

export default function ContextFavoriteProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const contextUser = useUserContext();
  const id_user = contextUser.user ? contextUser.user.id : -1;
  const wsFavorateClient = new WSFavorateClient(local); // Replace with actual API base URL.

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const fetchedFavorites = await wsFavorateClient.getFavorateByUser(id_user); // Replace `1` with dynamic user ID
        setFavorites(fetchedFavorites);
      } catch (error) {
        console.error("Error fetching favorites:", error);
      }
    };
    fetchFavorites();
  }, [id_user]);

  // Fonction pour ajouter un favori
  function ajouterFavorite(nouveauFavorite: Favorite) {
    ToastAndroid.show(`Le produit a été ajouté aux favoris id = ${nouveauFavorite.id_produit}`, ToastAndroid.SHORT);
    wsFavorateClient.addFavorite(nouveauFavorite.id_user, nouveauFavorite.id_produit);
    setFavorites((prevFavorites) => [...prevFavorites, nouveauFavorite]);
  }

  // Fonction pour mettre à jour un favori existant
  function mettreAJourFavorite(id_user: number, favoriteMisAJour: Partial<Favorite>) {
    setFavorites((prevFavorites) =>
      prevFavorites.map((favorite) =>
        favorite.id_user === id_user ? { ...favorite, ...favoriteMisAJour } : favorite
      )
    );
  }

  // Fonction pour supprimer un favori
  function supprimerFavorite(id_user: number, id_produit: number) {
    if (isExiste(id_produit)) {
      wsFavorateClient.deleteFavorite(id_user, id_produit);
      setFavorites((prevFavorites) =>
        prevFavorites.filter(
          (favorite) => !(favorite.id_user === id_user && favorite.id_produit === id_produit)
        )
      );
    }
  }

  // Fonction pour récupérer un favori par ID utilisateur
  function getFavoriteByUserId(id_user: number): Favorite[] {
    return favorites.filter((favorite) => favorite.id_user === id_user);
  }

  // Fonction pour récupérer un favori spécifique par utilisateur et produit
  function getFavoriteById(id_user: number, id_produit: number): Favorite | undefined {
    return favorites.find((favorite) => favorite.id_user === id_user && favorite.id_produit === id_produit);
  }

  // Fonction pour vérifier si un produit existe déjà dans les favoris
  function isExiste(id_produit: number): boolean {
    return favorites.some((favorite) => favorite.id_produit === id_produit);
  }

  return (
    <ContextFavorite.Provider
      value={{
        favorites,
        ajouterFavorite,
        mettreAJourFavorite,
        supprimerFavorite,
        getFavoriteByUserId,
        getFavoriteById,
        isExiste,
      }}
    >
      {children}
    </ContextFavorite.Provider>
  );
}

export function useFavoriteContext() {
  const contextFavorite = useContext(ContextFavorite);

  if (!contextFavorite) {
    throw new Error("useFavoriteContext must be used within a ContextFavoriteProvider");
  }

  return contextFavorite;
}
