import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Alert } from "react-native";

// Déclaration des données globales
export const dataProduct: productProps[] = [];
export const userData: userProps[] = [];

// Interface pour les utilisateurs
interface userProps {
  email: string;
  name: string;
  password: string;
}

// Interface pour les produits
interface productProps {
  name: string;
  descName: string;
  description: string;
  stat: string;
  price: string;
  quantity: string;
  productType: string;
  imageUri: string | null;
  origin: string;
}

// Fonction pour ajouter un produit
const addProduct = ({
  name,
  descName,
  description,
  stat,
  price,
  quantity,
  productType,
  imageUri,
  origin,
}: productProps): JSX.Element => {
  // Ajout au tableau
  dataProduct.push({
    name,
    descName,
    description,
    stat,
    price,
    quantity,
    productType,
    imageUri,
    origin,
  });

  console.log("Produit ajouté :", name);

  // Rendu JSX
  return (
    <View style={styles.message}>
      <Text>Produit ajouté avec succès : {name}</Text>
    </View>
  );
};

const updateUser = (email: string, updatedData: Partial<userProps>): void => {
  const userIndex = userData.findIndex((user) => user.email === email);
  if (userIndex !== -1) {
    userData[userIndex] = { ...userData[userIndex], ...updatedData };
    console.log("Utilisateur mis à jour :", userData[userIndex]);
  } else {
    console.log("Utilisateur introuvable !");
  }
};

// Exemple d'utilisation :
updateUser("test@example.com", { name: "Updated Name" });


// Fonction pour ajouter un utilisateur
const addUser: React.FC<userProps> = ({ email, name, password }) => {
  // Ajout au tableau
  if(!existUser(email,password))
    userData.push({ email, name, password });
  else return<View><Text>User doesn't existe</Text></View>

  return (
    <View style={styles.message}>
      <Text>Bienvenue, {name} !</Text>
    </View>
  );
};


export const existUser =(email:string,password:string):boolean=>{

    const valid=userData.some((user)=>user.email===email && user.password===password );

  if(valid){
    return true;
  }
    return false;
  }


const deleteUser = (email: string): void => {
  const userIndex = userData.findIndex((user) => user.email === email);
  if (userIndex !== -1) {
    userData.splice(userIndex, 1); // Supprime l'utilisateur
    console.log(`Utilisateur avec l'email ${email} supprimé.`);
  } else {
    console.log("Utilisateur introuvable !");
  }
};

// Exemple d'utilisation :
//deleteUser("test@example.com");


// Styles pour les composants
const styles = StyleSheet.create({
  message: {
    padding: 10,
    backgroundColor: "#e0f7fa",
    borderRadius: 5,
    margin: 5,
  },
});




export { addProduct, addUser };



/*
import React, { useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";

const UserManagement = () => {
  const [users, setUsers] = useState<userProps[]>([]);

  // Ajouter un utilisateur
  const addUser = (newUser: userProps) => {
    setUsers((prevUsers) => [...prevUsers, newUser]);
  };

  // Supprimer un utilisateur
  const deleteUser = (email: string) => {
    setUsers((prevUsers) => prevUsers.filter((user) => user.email !== email));
  };

  return (
    <View style={styles.container}>
      <Button
        title="Ajouter un utilisateur"
        onPress={() =>
          addUser({ email: "test@example.com", name: "John Doe", password: "1234" })
        }
      />
      {users.map((user, index) => (
        <View key={index} style={styles.userCard}>
          <Text>Nom : {user.name}</Text>
          <Text>Email : {user.email}</Text>
          <Button title="Supprimer" onPress={() => deleteUser(user.email)} />
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  userCard: {
    marginBottom: 10,
    padding: 10,
    backgroundColor: "#e0f7fa",
    borderRadius: 5,
  },
});

export default UserManagement;


<<#############################################################################à>>


const checkUserExists = (email: string): boolean => {
  return userData.some((user) => user.email === email);
};

// Exemple d'utilisation :
if (checkUserExists("test@example.com")) {
  console.log("L'utilisateur existe.");
} else {
  console.log("L'utilisateur n'existe pas.");
}




###################
const checkUserExists = (email: string): boolean => {
  for (const user of userData) {
    if (user.email === email) {
      return true;
    }
  }
  return false;
};

// Exemple d'utilisation :
if (checkUserExists("test@example.com")) {
  console.log("L'utilisateur existe.");
} else {
  console.log("L'utilisateur n'existe pas.");
}


*/