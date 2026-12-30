import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { Cart, Quantite } from "../styles/types";
import { ToastAndroid } from "react-native";
import { WSCardClient } from "../services/cart";
import { ContextQuantite, useQuantiteContext } from "./contextQuantite";
import { ContextProduit, useProduitContext } from "./contextProduit";
import { local } from "../services/produit";
import { useUserContext } from "./contextUser";

type PropsAjout = {
  id_user: number;
  id_produit: number | null;
  quantite?: Quantite;
};

interface CartContextType {
  carts: Cart[];
  ajouterCart: ({ id_user, id_produit, quantite }: PropsAjout) => void;
  mettreAJourCart: (id_user: number, cartMisAJour: Partial<Cart>) => void;
  supprimerCart: (id_user: number, id_produit: number) => void;
  getCartByUserId: (id_user: number) => Cart[] | undefined;
  getCartById(id_user: number, id_produit: number): Cart | undefined;
  getPriceTotal(id_user: number): number;
  supprimerAllCart(id_user: number): void;
}

const ContextCart = createContext<CartContextType | undefined>(undefined);

export default function ContextCartProvider({ children }: { children: ReactNode }) {
  const [carts, setCarts] = useState<Cart[]>([]);
  const contextProduit = useProduitContext();
  const contextQuantite = useQuantiteContext();
  const [isLoaded, setIsLoaded] = useState<boolean>(false); 
  const wsCardClient = new WSCardClient(local+"card"); // Remplacez par l'URL de votre API
  const userContext = useUserContext();

  const id_user = userContext.user ? userContext.user.id : -1;
  // Charger les paniers d'un utilisateur au démarrage

  useEffect(() => {
    const fetchCarts = async () => {
      try {
        const fetchedCarts = await wsCardClient.getCartByUser(id_user); // Exemple : 1 est l'ID de l'utilisateur
        setCarts(fetchedCarts);
        setIsLoaded(true);
      } catch (error) {
        console.error("Erreur lors du chargement des paniers:", error);
      }
    };
  
    fetchCarts();
  }, [id_user]);


  useEffect(() => {
    if (isLoaded) {
      carts.forEach((element) => {
        contextQuantite.chargerQuantites(element.id_quantite);
      })
    }
  }, [isLoaded,id_user]);



  // Fonction pour ajouter un panier
  function ajouterCart({ id_user, id_produit, quantite = {id : null, small : 1, medium:0, large:0} }: PropsAjout) {
    if(id_user == null || id_produit == null) return;
    const existingCart = getCartById(id_user, id_produit);

    if (!existingCart) {
      // Ajouter le produit au panier via l'API
      wsCardClient.addCard(id_user, id_produit, quantite)
        .then((newCart) => {
          setCarts((prevCarts) => [...prevCarts, newCart]);
          contextQuantite.ajouterQuantite({id: newCart.id_quantite, small : quantite.small, medium:quantite.medium, large : quantite.large});
          ToastAndroid.show("Le produit a été ajouté au panier", ToastAndroid.SHORT);
        })
        .catch((error) => {
          console.error("Erreur lors de l'ajout au panier:le context => ", error);
        });
    } else {
      ToastAndroid.show("Le produit existe déjà dans le panier", ToastAndroid.SHORT);
    }
  }

  // Fonction pour mettre à jour un panier existant
  function mettreAJourCart(id_user: number, cartMisAJour: Partial<Cart>) {
    setCarts((prevCarts) =>
      prevCarts.map((cart) =>
        cart.id_user === id_user ? { ...cart, ...cartMisAJour } : cart
      )
    );
  }

  // Fonction pour supprimer un produit du panier
  function supprimerCart(id_user: number, id_produit: number) {
    setCarts((prevCarts) =>
      prevCarts.filter(
        (cart) => !(cart.id_user === id_user && cart.id_produit === id_produit)
      )
    );

    // Supprimer le produit via l'API
    wsCardClient.deleteProductFromCart(id_user, id_produit)
      .then((result) => {
        if (result) {
          ToastAndroid.show("Produit supprimé du panier", ToastAndroid.SHORT);
        } else {
          ToastAndroid.show("Erreur lors de la suppression du produit", ToastAndroid.SHORT);
        }
      })
      .catch((error) => {
        console.error("Erreur lors de la suppression du produit:", error);
        ToastAndroid.show("Erreur lors de la suppression du produit", ToastAndroid.SHORT);
      });
  }

  // Fonction pour récupérer les produits d'un panier par ID utilisateur
  function getCartByUserId(id_user: number): Cart[] {
    return carts.filter((cart) => cart.id_user === id_user);
  }

  // Fonction pour récupérer un panier spécifique par utilisateur et produit
  function getCartById(id_user: number, id_produit: number): Cart | undefined {
    return carts.find((cart) => cart.id_user === id_user && cart.id_produit === id_produit);
  }

  // Fonction pour calculer le prix total d'un panier
   function getPriceTotal(id_user: number): number {
    const cart = carts;
    if (!cart || cart.length === 0) return 0; // Return 0 if no cart items found

    let total = 0;

    cart.forEach((c) => {
      const q = contextQuantite.getQuantiteById(c.id_quantite);
      const p = contextProduit.getProduitById(c.id_produit);

      if (p?.price) {
        const smallTotal = (q?.small ?? 0) * p.price;
        const mediumTotal = (q?.medium ?? 0) * p.price * 1.25;
        const largeTotal = (q?.large ?? 0) * p.price * 1.40;

        total += smallTotal + mediumTotal + largeTotal;
      }
    });

    return total;
  }

  // Fonction pour supprimer tous les produits du panier d'un utilisateur
  function supprimerAllCart(id_user: number): void {
    setCarts((prevCarts) =>
      prevCarts.filter((cart) => cart.id_user !== id_user)
    );

    // Supprimer tous les produits via l'API
    wsCardClient.deleteAllProductsFromCart(id_user, false)
      .then((result) => {
        if (result) {
          ToastAndroid.show("Tous les produits ont été supprimés du panier", ToastAndroid.SHORT);
        } else {
          ToastAndroid.show("Erreur lors de la suppression des produits", ToastAndroid.SHORT);
        }
      })
      .catch((error) => {
        console.error("Erreur lors de la suppression des produits:", error);
        ToastAndroid.show("Erreur lors de la suppression des produits", ToastAndroid.SHORT);
      });
  }

  return (
    <ContextCart.Provider
      value={{
        carts,
        ajouterCart,
        mettreAJourCart,
        supprimerCart,
        getCartByUserId,
        getCartById,
        getPriceTotal,
        supprimerAllCart,
      }}
    >
      {children}
    </ContextCart.Provider>
  );
}

export function useCartContext() {
  const contextCart = useContext(ContextCart);

  if (!contextCart) {
    throw new Error("useCartContext must be used within a ContextCartProvider");
  }

  return contextCart;
}
