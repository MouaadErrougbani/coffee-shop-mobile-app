import { Quantite } from "../styles/types";


// export async function getQuantites() {
//     return [];
// }



class WSQuantiteClient {
    private baseUrl: string;
  
    constructor(baseUrl: string) {
      this.baseUrl = baseUrl;
    }
  
    // Obtenir les noms des colonnes
    async getColumnNames(): Promise<string[]> {
      try {
        const response = await fetch(`${this.baseUrl}/columns`);
        if (!response.ok) {
          throw new Error(`Erreur: ${response.statusText}`);
        }
        const columnNames = await response.json();
        return columnNames;
      } catch (error) {
        console.error('Erreur lors de la récupération des noms des colonnes:', error);
        throw error;
      }
    }
  
    // Obtenir une quantité par ID
    async getQuantite(id: number): Promise<Quantite> {
      try {
        const response = await fetch(`${this.baseUrl}/${id}`);
        if (!response.ok) {
          if (response.status === 404) {
            console.error(`Quantité avec l'ID ${id} introuvable.`);
            throw new Error(`Quantité introuvable.`);
          }
          throw new Error(`Erreur: ${response.statusText}`);
        }
        const quantite: Quantite = await response.json();
        return quantite;
      } catch (error) {
        console.error('Erreur lors de la récupération de la quantité:', error);
        throw error;
      }
    }
  }