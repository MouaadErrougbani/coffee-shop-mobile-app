import Favorites from "../screens/favorites";
import { Favorite } from "../styles/types";





// export async function getFavorites() {
//     let favorites : Favorite[] = [];
//     return favorites;
// }


export class WSFavorateClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  // Get column names
  async getColumnNames(): Promise<string[]> {
    try {
      const response = await fetch(`${this.baseUrl}favorate/columns`);
      if (!response.ok) {
        throw new Error("Error fetching column names");
      }
      const columnNames: string[] = await response.json();
      return columnNames;
    } catch (error) {
      console.error("Error:", error);
      throw error;
    }
  }

  // Get favorites by user ID
  async getFavorateByUser(userId: number): Promise<Favorite[]> {
    try {
      const response = await fetch(`${this.baseUrl}favorate/user/${userId}`);
      if (!response.ok) {
        throw new Error("Error fetching favorites for user");
      }
      const favorites: Favorite[] = await response.json();
      return favorites;
    } catch (error) {
      console.error("Error:", error);
      throw error;
    }
  }

  // Add a favorite
  async addFavorite(userId: number, produitId: number): Promise<Favorite> {
    try {
      const response = await fetch(`${this.baseUrl}favorate/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({userId : userId, produitId : produitId})
      });
      if (!response.ok) {
        throw new Error("Error adding favorite");
      }
      const favorite: Favorite = await response.json();
      return favorite;
    } catch (error) {
      console.error("Error:", error);
      throw error;
    }
  }

  // Update a favorite
  async updateFavorite(userId: number, produitId: number): Promise<Favorite> {
    try {
      const response = await fetch(`${this.baseUrl}favorate/update`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body : JSON.stringify({userId : userId, produitId: produitId})
      });
      if (!response.ok) {
        throw new Error("Error updating favorite");
      }
      const favorite: Favorite = await response.json();
      return favorite;
    } catch (error) {
      console.error("Error:", error);
      throw error;
    }
  }

  // Delete a favorite
  async deleteFavorite(userId: number, produitId: number): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseUrl}favorate/delete?userId=${userId}&produitId=${produitId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (!response.ok) {
        throw new Error("Error deleting favorite");
      }
      const result: boolean = await response.json();
      return result;
    } catch (error) {
      console.error("Error:", error);
      throw error;
    }
  }

  // Delete all favorites for a user
  async deleteAllFavorites(userId: number): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseUrl}favorate/deleteAll?userId=${userId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (!response.ok) {
        throw new Error("Error deleting all favorites");
      }
      const result: boolean = await response.json();
      return result;
    } catch (error) {
      console.error("Error:", error);
      throw error;
    }
  }
}
