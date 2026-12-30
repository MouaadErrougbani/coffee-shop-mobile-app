import React, { createContext, useState, useContext, ReactNode, useEffect } from "react";
import { Quantite } from "../styles/types";
import { local } from "../services/produit";
import { useCartContext } from "./contextCart";

// Définition du type du contexte pour les quantités
interface QuantiteContextType {
  quantites: Quantite[];
  ajouterQuantite: (nouvelleQuantite: Quantite) => void;
  mettreAJourQuantite: (id: number, quantiteMiseAJour: Partial<Quantite>) => void;
  supprimerQuantite: (id: number) => void;
  getQuantiteById: (id: number) => Quantite | undefined;
  chargerQuantites: (id : number) => void; // Fonction pour charger les quantités depuis l'API
}

// Définition du contexte
export const ContextQuantite = createContext<QuantiteContextType>(null as unknown as QuantiteContextType);

export default function ContextQuantiteProvider({ children }: { children: ReactNode }) {
  const [quantites, setQuantites] = useState<Quantite[]>([]);
  const baseUrl = local+"quantite"; // Changez l'URL selon votre API

  // Charger les quantités au chargement du composant
  
  // Fonction pour charger les quantités depuis l'API
  const chargerQuantites = async (id : number) => {
    try {
      const response = await fetch(`${baseUrl}/${id}`);
      if (!response.ok) {
        throw new Error("Erreur lors de la récupération des quantités");
      }
      const data = await response.json();
      ajouterQuantite(data);
    } catch (error) {
      console.error("Erreur:", error);
    }
  };
  
  // Fonction pour ajouter une nouvelle quantité
  function ajouterQuantite(nouvelleQuantite: Quantite) {
    setQuantites((prevQuantites) => [...prevQuantites, nouvelleQuantite]);
  }

  // Fonction pour mettre à jour une quantité existante
  function mettreAJourQuantite(id: number, quantiteMiseAJour: Partial<Quantite>) {
    setQuantites((prevQuantites) =>
      prevQuantites.map((quantite) =>
        quantite.id === id ? { ...quantite, ...quantiteMiseAJour } : quantite
      )
    );
  }

  // Fonction pour supprimer une quantité
  function supprimerQuantite(id: number) {
    setQuantites((prevQuantites) => prevQuantites.filter((quantite) => quantite.id !== id));
  }

  // Fonction pour obtenir une quantité par ID
  function getQuantiteById(id: number): Quantite | undefined {
    return quantites.find((quantite) => quantite.id === id);

  }


  return (
    <ContextQuantite.Provider
      value={{
        quantites,
        ajouterQuantite,
        mettreAJourQuantite,
        supprimerQuantite,
        getQuantiteById,
        chargerQuantites,
      }}
    >
      {children}
    </ContextQuantite.Provider>
  );
}

// Hook personnalisé pour utiliser le contexte Quantite
export function useQuantiteContext() {
  const context = useContext(ContextQuantite);
  if (!context) {
    throw new Error("useQuantiteContext must be used within a ContextQuantiteProvider");
  }
  return context;
}
