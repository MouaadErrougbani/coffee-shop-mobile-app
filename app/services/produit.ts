
import { Produit } from "../styles/types";

const produitss: Produit[] = [
    // Origine : Maroc
    {
      id: 1,
      image: new Uint8Array(),
      price: 4,
      composent: "Coffee",
      date_puplie: new Date(),
      descName: "Café Marocain",
      description: "Un café riche et savoureux.",
      evaliation: 5,
      name: "Café Atlas",
      nbPay: 500,
      origin: "Maroc",
      quentity: 100,
      stateCook: "Grillé",
      type: "Boisson",
    },
    {
      id: 2,
      image: new Uint8Array(),
      price: 6,
      composent: "Tea",
      date_puplie: new Date(),
      descName: "Thé Vert",
      description: "Thé vert bio de haute qualité.",
      evaliation: 4,
      name: "Thé à la Menthe",
      nbPay: 300,
      origin: "Maroc",
      quentity: 200,
      stateCook: "Sec",
      type: "Boisson",
    },
    {
      id: 3,
      image: new Uint8Array(),
      price: 10,
      composent: "Argan Oil",
      date_puplie: new Date(),
      descName: "Huile d'Argan",
      description: "Huile d'argan pure et naturelle.",
      evaliation: 5,
      name: "Argan Gold",
      nbPay: 100,
      origin: "Maroc",
      quentity: 50,
      stateCook: "Pressée à froid",
      type: "Huile",
    },
    {
      id: 4,
      image: new Uint8Array(),
      price: 8,
      composent: "Spices",
      date_puplie: new Date(),
      descName: "Épices Marocaines",
      description: "Mélange d'épices pour cuisine.",
      evaliation: 4,
      name: "Ras El Hanout",
      nbPay: 200,
      origin: "Maroc",
      quentity: 75,
      stateCook: "Moulu",
      type: "Épices",
    },
  
    // Origine : Chine
    {
      id: 5,
      image: new Uint8Array(),
      price: 12,
      composent: "Tea",
      date_puplie: new Date(),
      descName: "Thé Noir",
      description: "Thé noir fermenté de Yunnan.",
      evaliation: 5,
      name: "Pu'er Tea",
      nbPay: 400,
      origin: "Chine",
      quentity: 150,
      stateCook: "Fermenté",
      type: "Boisson",
    },
    {
      id: 6,
      image: new Uint8Array(),
      price: 15,
      composent: "Porcelain",
      date_puplie: new Date(),
      descName: "Tasse en Porcelaine",
      description: "Tasse de thé traditionnelle chinoise.",
      evaliation: 4,
      name: "Tasse Chinoise",
      nbPay: 250,
      origin: "Chine",
      quentity: 300,
      stateCook: "Fabriqué à la main",
      type: "bean",
    },
    {
      id: 7,
      image: new Uint8Array(),
      price: 25,
      composent: "Silk",
      date_puplie: new Date(),
      descName: "Écharpe en Soie",
      description: "Écharpe douce et élégante.",
      evaliation: 5,
      name: "Soie de Chine",
      nbPay: 150,
      origin: "Chine",
      quentity: 100,
      stateCook: "Tissée",
      type: "Textile",
    },
    {
      id: 8,
      image: new Uint8Array(),
      price: 30,
      composent: "Jade",
      date_puplie: new Date(),
      descName: "Bracelet en Jade",
      description: "Bijou artisanal en jade pur.",
      evaliation: 5,
      name: "Bracelet Jade",
      nbPay: 50,
      origin: "Chine",
      quentity: 25,
      stateCook: "Sculpté",
      type: "Bijoux",
    },
  
    // Origine : Brésil
    {
      id: 9,
      image: new Uint8Array(),
      price: 5,
      composent: "Coffee",
      date_puplie: new Date(),
      descName: "Café Brésilien",
      description: "Café doux avec une touche de chocolat.",
      evaliation: 5,
      name: "Café Santos",
      nbPay: 800,
      origin: "Brésil",
      quentity: 200,
      stateCook: "Grillé",
      type: "Boisson",
    },
    {
      id: 10,
      image: new Uint8Array(),
      price: 7,
      composent: "Acai",
      date_puplie: new Date(),
      descName: "Baies d'Açaï",
      description: "Superfood riche en antioxydants.",
      evaliation: 4,
      name: "Poudre d'Açaï",
      nbPay: 300,
      origin: "Brésil",
      quentity: 100,
      stateCook: "Séché",
      type: "bean",
    },
    {
      id: 11,
      image: new Uint8Array(),
      price: 20,
      composent: "Wood",
      date_puplie: new Date(),
      descName: "Sculpture en Bois",
      description: "Sculpture artisanale brésilienne.",
      evaliation: 5,
      name: "Art Amazonien",
      nbPay: 70,
      origin: "Brésil",
      quentity: 30,
      stateCook: "Sculpté",
      type: "Artisanat",
    },
    {
      id: 12,
      image: new Uint8Array(),
      price: 10,
      composent: "Spices",
      date_puplie: new Date(),
      descName: "Épices Brésiliennes",
      description: "Mélange épicé pour barbecue.",
      evaliation: 4,
      name: "Churrasco Blend",
      nbPay: 150,
      origin: "Brésil",
      quentity: 75,
      stateCook: "Moulu",
      type: "Épices",
    },
  
    // Origine : Inde
    {
      id: 13,
      image: new Uint8Array(),
      price: 8,
      composent: "Spices",
      date_puplie: new Date(),
      descName: "Curry Indien",
      description: "Mélange épicé pour plats indiens.",
      evaliation: 5,
      name: "Masala",
      nbPay: 500,
      origin: "Inde",
      quentity: 100,
      stateCook: "Moulu",
      type: "bean",
    },
    {
      id: 14,
      image: new Uint8Array(),
      price: 10,
      composent: "Tea",
      date_puplie: new Date(),
      descName: "Thé Chai",
      description: "Thé épicé avec des notes de cannelle.",
      evaliation: 5,
      name: "Chai Tea",
      nbPay: 400,
      origin: "Inde",
      quentity: 150,
      stateCook: "Sec",
      type: "Boisson",
    },
    {
      id: 15,
      image: new Uint8Array(),
      price: 50,
      composent: "Silk",
      date_puplie: new Date(),
      descName: "Sari en Soie",
      description: "Vêtement traditionnel indien.",
      evaliation: 5,
      name: "Sari Royal",
      nbPay: 50,
      origin: "Inde",
      quentity: 10,
      stateCook: "Tissé",
      type: "Textile",
    },
    {
      id: 16,
      image: new Uint8Array(),
      price: 25,
      composent: "Incense",
      date_puplie: new Date(),
      descName: "Encens Indien",
      description: "Encens aux herbes naturelles.",
      evaliation: 4,
      name: "Nag Champa",
      nbPay: 300,
      origin: "Inde",
      quentity: 500,
      stateCook: "Fabriqué à la main",
      type: "Encens",
    },
  
    // Origine : France
    {
      id: 17,
      image: new Uint8Array(),
      price: 15,
      composent: "Wine",
      date_puplie: new Date(),
      descName: "Vin Rouge",
      description: "Vin rouge de Bordeaux.",
      evaliation: 5,
      name: "Château Margaux",
      nbPay: 200,
      origin: "France",
      quentity: 50,
      stateCook: "Vieilli",
      type: "bean",
    },
    {
      id: 18,
      image: new Uint8Array(),
      price: 8,
      composent: "Cheese",
      date_puplie: new Date(),
      descName: "Fromage Brie",
      description: "Fromage à pâte molle.",
      evaliation: 5,
      name: "Brie de Meaux",
      nbPay: 150,
      origin: "France",
      quentity: 20,
      stateCook: "Affiné",
      type: "Aliment",
    },
    {
      id: 19,
      image: new Uint8Array(),
      price: 30,
      composent: "Perfume",
      date_puplie: new Date(),
      descName: "Parfum de Luxe",
      description: "Parfum floral et élégant.",
      evaliation: 5,
      name: "Chanel N°5",
      nbPay: 300,
      origin: "France",
      quentity: 100,
      stateCook: "Distillé",
      type: "bean",
    },
    {
      id: 20,
      image: new Uint8Array(),
      price: 12,
      composent: "Pastry",
      date_puplie: new Date(),
      descName: "Croissant",
      description: "Croissant au beurre artisanal.",
      evaliation: 5,
      name: "Croissant Parisien",
      nbPay: 500,
      origin: "France",
      quentity: 200,
      stateCook: "Cuit",
      type: "bean",
    },
  ];

export async function getProduits(){
 

    return produitss;
}

export const local = "https://2f72-196-217-67-119.ngrok-free.app/CoffeeShopService/wisd/" ;

const API_BASE_URL = local + "produit"; // Remplacez par l'URL de votre serveur


// Service pour interagir avec l'API 
class ProduitService {
  // Obtenir les noms des colonnes
  static async getColumnNames(): Promise<string[]> {
    const response = await fetch(`${API_BASE_URL}/columns`);
    if (!response.ok) {
      throw new Error("Failed to fetch column names");
    }
    return response.json();
  }

  // Obtenir tous les produits
  static async getProduits(): Promise<Produit[]> {
    const response = await fetch(`${API_BASE_URL}/produits`);
    if (!response.ok) {
      throw new Error("Failed to fetch produits");
    }
    return response.json();
  }

  // Ajouter un produit
  static async ajouterProduit(produit: Produit): Promise<Produit> {
    const response = await fetch(`${API_BASE_URL}/add`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(produit),
    });
    if (!response.ok) {
      throw new Error("Failed to add produit");
    }
    return response.json();
  }

  // Modifier un produit
  static async modifierProduit(id: number, produit: Produit): Promise<Produit> {
    const response = await fetch(`${API_BASE_URL}/update/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(produit),
    });
    if (!response.ok) {
      throw new Error("Failed to update produit");
    }
    return response.json();
  }

  // Trouver un produit par ID
  static async findProduit(id: number): Promise<Produit | null> {
    const response = await fetch(`${API_BASE_URL}/${id}`);
    if (response.status === 404) {
      return null;
    }
    if (!response.ok) {
      throw new Error("Failed to fetch produit");
    }
    return response.json();
  }

  // Supprimer un produit par ID
  static async deleteProduit(id: number): Promise<boolean> {
    const response = await fetch(`${API_BASE_URL}/delete/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error("Failed to delete produit");
    }
    return response.json();
  }
}

export default ProduitService;
