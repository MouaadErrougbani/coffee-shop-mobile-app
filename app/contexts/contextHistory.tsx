import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { History } from "../styles/types";
import { wsHistoryClient } from "../services/history"; // Import the client
import { useQuantiteContext } from "./contextQuantite";
import { useProduitContext } from "./contextProduit";

type PropsCart = {
  cart: { id_user: number; id_produit: number; id_quantite: number };
};

interface HistoryContextType {
  historys: History[];
  ajouterHistory: (nouveauHistory: { id_user: number; id_produit: number; id_quantite: number }[], priceTotal: number) => void;
  supprimerHistory: (id_user: number, id_produit: number) => void;
  getHistoryByUserId: (id_user: number) => History[] | undefined;
  getHistoryByDate: (date: Date) => History[] | undefined;
  getDates: () => Date[];
  getPriceTotal: (id_user: number) => number;
  getPriceParDate: (date: Date) => number;
  getPriceParCart: ({ cart }: PropsCart) => number;
}

const ContextHistory = createContext<HistoryContextType | undefined>(undefined);

export default function ContextHistoryProvider({ children }: { children: ReactNode }) {
  const [historys, setHistorys] = useState<History[]>([]);
  const contextQuantite = useQuantiteContext();
  const contextProduit = useProduitContext();

  useEffect(() => {
    const fetchHistorys = async () => {
      try {
        const fetchedHistorys = await wsHistoryClient.getHistoryByUser(1); // Fetch for example userId = 1
        setHistorys(fetchedHistorys);
      } catch (error) {
        console.error("Error fetching history:", error);
      }
    };
    fetchHistorys();
  }, []);

  function getDates(): Date[] {
    const dates = historys.map((history) => history.date_pay);
    return Array.from(new Set(dates)); // Remove duplicates
  }

  // Function to add a history entry
  async function ajouterHistory(nouveauHistory: { id_user: number; id_produit: number; id_quantite: number }[], priceTotal: number) {
    const date = new Date();

    try {
      for (const element of nouveauHistory) {
        const newHistory: History = {
          id_user: element.id_user,
          id_produit: element.id_produit,
          id_quantite: element.id_quantite,
          date_pay: date,
          priceTotal,
        };
        
        // You can post this to the backend API here if needed.
        setHistorys((prevHistorys) => [...prevHistorys, newHistory]);
      }
    } catch (error) {
      console.error("Error adding history:", error);
    }
  }

  // Function to delete a specific history entry
  function supprimerHistory(id_user: number, id_produit: number) {
    setHistorys((prevHistorys) =>
      prevHistorys.filter(
        (history) => !(history.id_user === id_user && history.id_produit === id_produit)
      )
    );
  }

  // Function to retrieve history by user ID
  function getHistoryByUserId(id_user: number): History[] {
    return historys.filter((history) => history.id_user === id_user);
  }

  // Function to retrieve history by date
  function getHistoryByDate(date: Date): History[] | undefined {
    return historys.filter((history) => history.date_pay === date);
  }

  // Function to get the total price for a user
  function getPriceTotal(id_user: number): number {
    const userHistorys = getHistoryByUserId(id_user);
    if (!userHistorys || userHistorys.length === 0) return 0;

    return userHistorys.reduce((total, history) => {
      const q = contextQuantite.getQuantiteById(history.id_quantite);
      const p = contextProduit.getProduitById(history.id_produit);

      if (p?.price) {
        const smallTotal = (q?.small ?? 0) * p.price;
        const mediumTotal = (q?.medium ?? 0) * p.price * 1.25;
        const largeTotal = (q?.large ?? 0) * p.price * 1.40;
        total += smallTotal + mediumTotal + largeTotal;
      }
      return total;
    }, 0);
  }

  // Function to get the price for a specific date
  function getPriceParDate(date: Date): number {
    const userHistorys = getHistoryByDate(date);
    if (!userHistorys || userHistorys.length === 0) return 0;

    return userHistorys.reduce((total, history) => {
      const q = contextQuantite.getQuantiteById(history.id_quantite);
      const p = contextProduit.getProduitById(history.id_produit);

      if (p?.price) {
        const smallTotal = (q?.small ?? 0) * p.price;
        const mediumTotal = (q?.medium ?? 0) * p.price * 1.25;
        const largeTotal = (q?.large ?? 0) * p.price * 1.40;
        total += smallTotal + mediumTotal + largeTotal;
      }
      return total;
    }, 0);
  }

  // Function to calculate the price for a cart
  function getPriceParCart({ cart }: PropsCart): number {
    const p = contextProduit.getProduitById(cart.id_produit);
    const q = contextQuantite.getQuantiteById(cart.id_quantite);

    let total = 0;
    if (p?.price) {
      const smallTotal = (q?.small ?? 0) * p.price;
      const mediumTotal = (q?.medium ?? 0) * p.price * 1.25;
      const largeTotal = (q?.large ?? 0) * p.price * 1.40;
      total += smallTotal + mediumTotal + largeTotal;
    }
    return total;
  }

  return (
    <ContextHistory.Provider
      value={{
        historys,
        ajouterHistory,
        supprimerHistory,
        getHistoryByUserId,
        getHistoryByDate,
        getDates,
        getPriceTotal,
        getPriceParDate,
        getPriceParCart,
      }}
    >
      {children}
    </ContextHistory.Provider>
  );
}

export function useHistoryContext() {
  const contextHistory = useContext(ContextHistory);

  if (!contextHistory) {
    throw new Error("useHistoryContext must be used within a ContextHistoryProvider");
  }
  return contextHistory;
}
