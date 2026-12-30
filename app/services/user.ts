import { Alert } from "react-native";
import { User } from "../styles/types";

export class WSUserClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  // Obtenir les noms des colonnes
  async getColumnNames(): Promise<string[]> {
    const response = await fetch(`${this.baseUrl}/user/columns`);
    if (!response.ok) {
      Alert.alert("Error", "444")
    }
    return response.json();
  }

  // Obtenir la liste des utilisateurs
  async getUsers(): Promise<User[]> {
    const response = await fetch(`${this.baseUrl}`);
    if (!response.ok) {
      Alert.alert("Error", "444")
    }
    return response.json();
  }

  // Ajouter un utilisateur
  async addUser(user: User): Promise<User> {
    const response = await fetch(`${this.baseUrl}/add`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });
    if (!response.ok) {
      Alert.alert("Error", "444")
    }
    return response.json();
  }

  // Modifier un utilisateur
  async updateUser(id: number, user: User): Promise<User> {
    const response = await fetch(`${this.baseUrl}/update/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });
    if (!response.ok) {
      Alert.alert("Error", "444");
    }
    return response.json();
  }

  // Trouver un utilisateur par ID
  async getUserById(id: number): Promise<User> {
    const response = await fetch(`${this.baseUrl}/${id}`);
    if (!response.ok) {
      Alert.alert("Error", "444")
    }
    return response.json();
  }

  // Supprimer un utilisateur
  async deleteUser(id: number): Promise<boolean> {
    const response = await fetch(`${this.baseUrl}/delete/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      Alert.alert("Error", "444")
    }
    return response.json();
  }

  // Vérifier si l'utilisateur existe avec l'email et le mot de passe
  async verifyUser(email: string, pwd: string): Promise<User | null> {
    const response = await fetch(`${this.baseUrl}/exists?email=${email}&pwd=${pwd}`);
    if (!response.ok) {
      Alert.alert("Error", "444")
      return null;
    }
    const user = await response.json();
    return user || null;
  }
}
