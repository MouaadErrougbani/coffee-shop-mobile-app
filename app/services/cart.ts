import { Cart, Quantite } from "../styles/types";

export class WSCardClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  // Obtenir les noms des colonnes
  async getColumnNames(): Promise<string[]> {
    try {
      const response = await fetch(`${this.baseUrl}/columns`);
      if (!response.ok) {
        throw new Error("Erreur lors de la récupération des noms des colonnes");
      }
      const columnNames: string[] = await response.json();
      return columnNames;
    } catch (error) {
      console.error('Erreur:', error);
      throw error;
    }
  }

  // Obtenir les paniers d'un utilisateur
  async getCartByUser(userId: number): Promise<Cart[]> {
    try {
      const response = await fetch(`${this.baseUrl}/user/${userId}`);
      if (!response.ok) {
        throw new Error("Erreur lors de la récupération du panier de l'utilisateur");
      }
      const cart: Cart[] = await response.json();
      return cart;
    } catch (error) {
      console.error('Erreur:', error);
      throw error;
    }
  }

  /*/ Ajouter un produit au panier
  async addCard(userId: number, produitId: number,qualite : Quantite): Promise<Cart> {
    try {
      const response = await fetch(`${this.baseUrl}/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body : JSON.stringify({userId : userId, produitId : produitId, valS : qualite.small, valM : qualite.medium, valL : qualite.large})
      });
      if (!response.ok) {
        throw new Error("Erreur lors de l'ajout du produit au panier");
      }
      const card: Cart = await response.json();
      return card;
    } catch (error) {
      console.error('Erreur:', error);
      throw error;
    }
  }*/

    async addCard(userId: number, produitId: number, qualite: Quantite): Promise<Cart> {
      try {
        const response = await fetch(`${this.baseUrl}/add`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            userId: userId,
            produitId: produitId,
            valS: qualite.small,
            valM: qualite.medium,
            valL: qualite.large
          }),
        });
    
        // Vérifier si la réponse est OK
        if (!response.ok) {
          const errorDetails = await response.text(); // Récupérer le texte d'erreur
          throw new Error(`Erreur lors de l'ajout du produit au panier: ${errorDetails}`);
        }
    

    
        // Si la réponse contient du texte, tenter de la parser en JSON
        const card: Cart = await response.json();

        console.log("cord id_user = " + card.id_user + ", id_produit = " + card.id_produit + " , id_quantite = " + card.id_quantite );
        return card;
    
      } catch (error) {
        console.error('Erreur:', error);
        throw error;
      }
    }
    

  // Modifier un produit dans le panier
  async updateCard(userId: number, produitId: number, qualite : Quantite): Promise<Cart> {
    try {
      const response = await fetch(`${this.baseUrl}/update`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body : JSON.stringify({userId : userId, produitId : produitId, valS : qualite.small, valM : qualite.medium, valL : qualite.large})
      });
      if (!response.ok) {
        throw new Error("Erreur lors de la modification du produit dans le panier");
      }
      const card: Cart = await response.json();
      return card;
    } catch (error) {
      console.error('Erreur:', error);
      throw error;
    }
  }

  // Supprimer un produit du panier
  async deleteProductFromCart(userId: number, produitId: number): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseUrl}/delete?userId=${userId}&produitId=${produitId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (!response.ok) {
        throw new Error("Erreur lors de la suppression du produit du panier");
      }
      const result: boolean = await response.json();
      return result;
    } catch (error) {
      console.error('Erreur:', error);
      throw error;
    }
  }

  // Supprimer tous les produits du panier
  async deleteAllProductsFromCart(userId: number, isPay: boolean): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseUrl}/deleteAll?userId=${userId}&isPay=${isPay}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (!response.ok) {
        throw new Error("Erreur lors de la suppression de tous les produits du panier");
      }
      const result: boolean = await response.json();
      return result;
    } catch (error) {
      console.error('Erreur:', error);
      throw error;
    }
  }
}
