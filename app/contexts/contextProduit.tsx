import React, { createContext, useState, useContext, ReactNode, useEffect } from "react";
import { Produit } from "../styles/types";
import ProduitService from "../services/produit";

// Définition du type du contexte
interface ProduitContextType {
  produits: Produit[];
  getOrigines: () => string[];
  ajouterProduit: (nouveauProduit: Produit) => Promise<void>;
  mettreAJourProduit: (id: number, produitMisAJour: Partial<Produit>) => Promise<void>;
  supprimerProduit: (id: number) => Promise<void>;
  filtrerParOrigine: (origine: string) => Produit[];
  rechercherProduitParNom: (nom: string) => Produit[];
  filtrerParEvaliation: (evaliation: number) => Produit[];
  getProduitById: (id: number) => Produit | undefined;
  filtrerParType: (type: string) => Produit[];
}

// Définition du contexte
export const ContextProduit = createContext<ProduitContextType>(null as unknown as ProduitContextType);

export default function ContextProduitProvider({ children }: { children: ReactNode }) {
  const [produits, setProduits] = useState<Produit[]>([]);

  // Charger les produits au montage
  useEffect(() => {
    const fetchProduits = async () => {
      try {
        const produits = await ProduitService.getProduits();
        setProduits(produits);
      } catch (error) {
        console.error("Erreur lors du chargement des produits:", error);
      }
    };
    fetchProduits();
  }, []);

  // Fonction pour obtenir les origines uniques
  function getOrigines(): string[] {
    const origines = produits.map((produit) => produit.origin);
    return Array.from(new Set(origines));
  }

  // Ajouter un produit via l'API
  async function ajouterProduit(nouveauProduit: Produit) {
    try {
      const produitAjouté = await ProduitService.ajouterProduit(nouveauProduit);
      setProduits((prevProduits) => [...prevProduits, produitAjouté]);
    } catch (error) {
      console.error("Erreur lors de l'ajout du produit:", error);
    }
  }

  // Mettre à jour un produit via l'API
  async function mettreAJourProduit(id: number, produitMisAJour: Partial<Produit>) {
    try {
      const produitExistant = produits.find((produit) => produit.id === id);
      if (!produitExistant) {
        throw new Error(`Produit avec l'ID ${id} non trouvé.`);
      }
  
      const produitModifié = await ProduitService.modifierProduit(id, {
        ...produitExistant,
        ...produitMisAJour,
      });
  
      setProduits((prevProduits) =>
        prevProduits.map((produit) => (produit.id === id ? produitModifié : produit))
      );
    } catch (error) {
      console.error("Erreur lors de la mise à jour du produit:", error);
    }
  }
  

  // Supprimer un produit via l'API
  async function supprimerProduit(id: number) {
    try {
      const succès = await ProduitService.deleteProduit(id);
      if (succès) {
        setProduits((prevProduits) => prevProduits.filter((produit) => produit.id !== id));
      }
    } catch (error) {
      console.error("Erreur lors de la suppression du produit:", error);
    }
  }

  // Fonction pour filtrer les produits par origine
  function filtrerParOrigine(origine: string): Produit[] {
    return produits.filter((produit) => produit.origin === origine);
  }

  // Fonction pour rechercher un produit par son nom
  function rechercherProduitParNom(nom: string): Produit[] {
    return produits.filter((produit) =>
      produit.name.toLowerCase().includes(nom.toLowerCase())
    );
  }

  // Fonction pour filtrer les produits par évaluation
  function filtrerParEvaliation(evaliation: number): Produit[] {
    return produits.filter((produit) => produit.evaliation >= evaliation);
  }

  // Fonction pour filtrer les produits par type
  function filtrerParType(type: string): Produit[] {
    return produits.filter((produit) => produit.type === type);
  }

  // Obtenir un produit par son ID
  function getProduitById(id: number): Produit | undefined {
    return produits.find((produit) => produit.id === id);
  }

  return (
    <ContextProduit.Provider
      value={{
        produits,
        getOrigines,
        ajouterProduit,
        mettreAJourProduit,
        supprimerProduit,
        filtrerParOrigine,
        rechercherProduitParNom,
        filtrerParEvaliation,
        getProduitById,
        filtrerParType,
      }}
    >
      {children}
    </ContextProduit.Provider>
  );
}

export function useProduitContext() {
  const context = useContext(ContextProduit);
  if (!context) {
    throw new Error("useProduitContext must be used within a ContextProduitProvider");
  }
  return context;
}
