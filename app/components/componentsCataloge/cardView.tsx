import useThemeColors from "@/app/hooks/useThemeColors";
import { Sizes } from "@/app/styles/Sizes";
import { Text, ImageBackground, StyleSheet, View, TouchableOpacity, ToastAndroid } from "react-native";
import { IconAndValeur } from "../componentsGlobale/iconAndValeur";
import Smalbutton from "../componentsGlobale/smalButton";
import  { Cart, Quantite } from "@/app/styles/types";
import { Link } from "expo-router";


import { Buffer } from "buffer";
import { useProduitContext } from "@/app/contexts/contextProduit";
import { useCartContext } from "@/app/contexts/contextCart";
import { useQuantiteContext } from "@/app/contexts/contextQuantite";
import { useUserContext } from "@/app/contexts/contextUser";

// Si nécessaire, configurez Buffer globalement
if (typeof global.Buffer === "undefined") {
  global.Buffer = Buffer;
}


type Props = {
  id : number | null;
  onSelect: (name: string, id_produit: number) => void;
}



export default function Card({id, onSelect}:Props) {
  
  const produitContext = useProduitContext();
  const contextQuantite = useQuantiteContext();
  const contextCart = useCartContext();
  const colors = useThemeColors();
  const size = Sizes;
  const userContext = useUserContext();
  const styles = StyleSheet.create({
    container: {
      padding: 12,
      width: 149,
      height: 246,
      backgroundColor: colors.blackBleu,
      borderRadius: 23,
      marginEnd: 15,
      marginTop: 30,
    },
    image: {
      width: 126,
      height: 126,
      borderRadius: 23,
      alignItems: "flex-end",
      overflow: "hidden",
    },
    ratingContainer: {
      width: 53,
      height: 22,
      borderBottomLeftRadius: 26,
      backgroundColor: colors.black,
      opacity: 0.6,
      flexDirection: "row",
      justifyContent: "flex-end",
      alignItems: "center",
      paddingHorizontal: 5,
    },
    title: {
      marginTop: 10,
      fontSize: size.text4,
      color: colors.white,
      fontWeight: "400",
    },
    description: {
      marginTop: 4,
      fontSize: 9,
      color: colors.white,
      fontWeight: "400",
    },
    priceContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: 7,
    }
  });

  if(id == null) return;
  const pro = produitContext.getProduitById(id);
  const produit = pro ?? {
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
  };
  
  const id_user = userContext.user ? userContext.user.id : -1;

  const imageUri = produit.image && produit.image.length > 10
  ? `data:image/png;base64,${produit.image}`
  : require("@/app/assets/images/imageCoffeTest.png");

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        onPress={()=>onSelect("detaile", produit.id ?? 0)}
      >
        <ImageBackground
          source={typeof imageUri === "string" ? { uri: imageUri } : imageUri}
          style={styles.image}
          resizeMode="contain"
          
        >
        <IconAndValeur icon="star" sizeText={size.text6} style={styles.ratingContainer} valueText={produit.evaliation} width={10} height={10}/>
        </ImageBackground>
      </TouchableOpacity>
      


      <Text style={styles.title}>{produit.name}</Text>
      <Text style={styles.description}>{produit.descName}</Text>
      <View style={styles.priceContainer}>
        <IconAndValeur valueText={produit.price} />
        <Smalbutton onPress={()=>contextCart.ajouterCart({id_user:id_user,id_produit:produit.id})}   icon="add"/>
      </View>
    </View>
  );
}
