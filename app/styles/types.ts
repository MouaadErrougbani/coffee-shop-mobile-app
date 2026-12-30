import { Colors } from "./colors"

export const icons = {
  menu : "menu", 
  flechLeft:"flechLeft", 
  favorit : "favorit", 
  profile : "profile",
  add : "add",
  moin : "moin",
  coffe:"coffe",
  bean : "bean", 
  cancel: "cancel", 
  milk : "milk",
  home : "home",
  notification : "notification",
  position : "position",
  serche : "serche",
  star : "star",
  stor : "stor",
  visa : "visa",
  wallet : "wallet",
  image : "image", //Cette pour afficher le image de profile de base de donnée
  payment : "payment",
  googlePay : "googlePay",
  applePay : "applePay",
  amazonPay : "amazonPay",

}

export type IconPays = {
  text:string,
  icon:keyof typeof icons,
  color?:keyof typeof Colors.light
}

export const methodPays:IconPays[] = [{
icon:"wallet", text : "Wallet", color : "orange"
},
{icon:"googlePay", text : "Google Pay"},
{icon:"applePay", text : "Apple Pay" , color:"white"},
{icon:"amazonPay", text : "Amazon Pay"},
]


export const categorys = {
    coffee : "coffe", 
    milk : "milk",
    bean :"bean", 
    position : "position",
}


export interface Produit {
  id: number | null;
  image: string | Uint8Array; // Peut être une URL ou des données binaires
  name: string;
  descName: string;
  evaliation: number; // Probablement un score ou une note
  nbPay: number; // Nombre d'achats
  composent: string; // Composition du produit
  stateCook: string; // État de cuisson
  description: string; // Description détaillée
  price: number; // Prix du produit
  quentity: number; // Quantité disponible
  type: string; // Type ou catégorie du produit
  date_puplie: string | Date; // Peut être une chaîne ou un objet Date
  origin: string; // Origine du produit
}


export interface Cart {
  id_user : number; 
  id_produit : number; 
  id_quantite : number;
}

export type RootStackParam ={
  login:undefined;
  signup:undefined;
  AddProduct:undefined;
  Home:undefined;
}



export type Quantite = {
  id : number | null ; 
  small : number; 
  medium : number; 
  large : number;
}

export type Favorite = {
  id_user : number;
  id_produit : number;
}

export type  History = {
  id_user : number;
  id_produit : number; 
  id_quantite : number; 
  date_pay : Date;
  priceTotal : number
}

export type User = {
  id : number;
  nom: string;
  prenom: string;
  email: string;
  pwd: string;
  type: boolean; // Utilisé pour savoir si l'utilisateur est admin (true) ou non (false)
  telephone?: string; // Optionnel
  adress?: string; // Optionnel
  image?: string | null; // Optionnel, stocke l'image sous forme de chaîne de caractères (base64 ou URL)
};



export default Produit;