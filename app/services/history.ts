import { History } from "../styles/types";
import { local } from "./produit";


// export async function getHistorys(){
//     return [];
// }



class WSHistoryClient {
  private apiUrl: string;

  constructor(apiUrl: string) {
    this.apiUrl = apiUrl;
  }

  // Fetch the column names from the history service
  async getColumnNames(): Promise<string[]> {
    try {
      const response = await fetch(`${this.apiUrl}history/columns`);
      if (!response.ok) {
        throw new Error("Failed to fetch column names");
      }
      return await response.json();
    } catch (error) {
      console.error("Error fetching column names:", error);
      throw error;
    }
  }

  // Fetch the history of a user by user ID
  async getHistoryByUser(userId: number): Promise<History[]> {
    try {
      const response = await fetch(`${this.apiUrl}history/user/${userId}`);
      if (!response.ok) {
        throw new Error("Failed to fetch history for user");
      }
      return await response.json();
    } catch (error) {
      console.error("Error fetching user history:", error);
      throw error;
    }
  }

  // Delete a specific history entry
  async deleteHistory(userId: number, datePay: Date): Promise<boolean> {
    try {
      const response = await fetch(
        `${this.apiUrl}history/delete?userId=${userId}&datePay=${datePay.toISOString()}`,
        {
          method: "DELETE",
        }
      );
      if (!response.ok) {
        throw new Error("Failed to delete history entry");
      }
      const result = await response.json();
      return result;
    } catch (error) {
      console.error("Error deleting history entry:", error);
      throw error;
    }
  }

  // Delete all history entries for a user
  async deleteAllHistory(userId: number): Promise<boolean> {
    try {
      const response = await fetch(
        `${this.apiUrl}history/deleteAll?userId=${userId}`,
        {
          method: "DELETE",
        }
      );
      if (!response.ok) {
        throw new Error("Failed to delete all history");
      }
      const result = await response.json();
      return result;
    } catch (error) {
      console.error("Error deleting all history entries:", error);
      throw error;
    }
  }
}

export const wsHistoryClient = new WSHistoryClient(local); // Replace with the actual API URL
