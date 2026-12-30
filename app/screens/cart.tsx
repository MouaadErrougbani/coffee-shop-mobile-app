import React, { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, ToastAndroid, View } from "react-native";
import useThemeColors from "../hooks/useThemeColors";
import Cook from "../components/componentsGlobale/cook";
import { Sizes } from "../styles/Sizes";
import { IconAndValeur } from "../components/componentsGlobale/iconAndValeur";
import Smalbutton from "../components/componentsGlobale/smalButton";
import TextIconValeur from "../components/componentsGlobale/textIconValeur";
import BigButton from "../components/componentsGlobale/bigButton";
import { useCartContext } from "../contexts/contextCart";
import { useProduitContext } from "../contexts/contextProduit";
import { useQuantiteContext } from "../contexts/contextQuantite";

import Payment from "./payment";
import { useUserContext } from "../contexts/contextUser";

type InfoProps = {
  id: number;
};

function Info({ id }: InfoProps) {
  const colors = useThemeColors();
  const contextProduit = useProduitContext();
  const contextCart = useCartContext();
  const produit = contextProduit.getProduitById(id);
  const userContext= useUserContext();
  const id_user = userContext.user ? userContext.user.id : -1;
  const styles = StyleSheet.create({
    container: {
      flexDirection: "row",
      justifyContent: "space-between",
    },
    containerText: {
      justifyContent: "space-between",
    },
    image: {
      width: 100,
      height: 100,
      borderRadius: 16,
      marginEnd: 22,
    },
    textName: {
      fontSize: Sizes.text3,
      color: colors.white,
      fontWeight: "bold",
      marginBottom: 3,
    },
    textDesc: {
      fontSize: Sizes.text6,
      color: colors.graie,
      fontWeight: "bold",
      marginBottom: 10,
    },
  });

  return (
    <View style={styles.container}>
      <Image
        style={styles.image}
        source={require("@/app/assets/images/imageCoffeTest.png")}
      />
      <View style={styles.containerText}>
        <Text style={styles.textName}>{produit?.name ?? "Nom"}</Text>
        <Text style={styles.textDesc}>{produit?.descName}</Text>
        <Cook style={{ width: 118, height: 40 }} text={produit?.stateCook ?? ""} />
      </View>
      <Smalbutton
        icon="cancel"
        onPress={() => contextCart.supprimerCart(id_user, produit?.id ?? 0)}
      />
    </View>
  );
}

type QuantiteProps = {
  quantite: { id: number| null ; small: number; medium: number; large: number };
  id_produit: number;
};

function Quantite({ quantite, id_produit }: QuantiteProps) {
  const colors = useThemeColors();
  const contextProduit = useProduitContext();
  const contextQuantite = useQuantiteContext();
  const produit = contextProduit.getProduitById(id_produit);

  const [small, setSmall] = useState(quantite.small);
  const [medium, setMedium] = useState(quantite.medium);
  const [large, setLarge] = useState(quantite.large);

  useEffect(() => {
    if(quantite.id == null) return;
    contextQuantite.mettreAJourQuantite(quantite.id, { small, medium, large });
  }, [small, medium, large]);

  const styles = StyleSheet.create({
    container: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop : 4
    },
    textSize: {
      width: 72,
      height: 35,
      backgroundColor: colors.black,
      fontSize: Sizes.text3,
      color: colors.white,
      fontWeight: "bold",
      borderRadius: 10,
      textAlign: "center",
      textAlignVertical: "center",
    },
    textQ: {
      width: 50,
      height: 33,
      backgroundColor: colors.black,
      fontSize: Sizes.text3,
      color: colors.white,
      fontWeight: "bold",
      borderRadius: 7,
      borderColor: colors.orange,
      borderWidth: 1,
      textAlign: "center",
      textAlignVertical: "center",
    },
  });

  const renderControl = (label: string, value: number, setValue: React.Dispatch<React.SetStateAction<number>>, priceMultiplier: number) => (
    <View style={styles.container}>
      <Text style={styles.textSize}>{label}</Text>
      <IconAndValeur
        sizeText={Sizes.text3}
        valueText={produit?.price ? produit.price * priceMultiplier : 0}
        style={{ backgroundColor: colors.black, width: 72, height: 33, borderRadius: 10 }}
      />
      <Smalbutton onPress={() => value > 0 && setValue((prev) => prev - 1)} icon="moin" />
      <Text style={styles.textQ}>{value}</Text>
      <Smalbutton onPress={() => value < 10 && setValue((prev) => prev + 1)} />
    </View>
  );

  return (
    <View>
      {renderControl("Small", small, setSmall, 1)}
      {renderControl("Medium", medium, setMedium, 1.25)}
      {renderControl("Large", large, setLarge, 1.4)}
    </View>
  );
}

export default function CartView() {
  const colors = useThemeColors();
  const contextCart = useCartContext();
  const contextQuantite = useQuantiteContext();
  const carts = contextCart.carts;
  const userContext= useUserContext();
  const id_user = userContext.user ? userContext.user.id : -1;
  const styles = StyleSheet.create({
    container: {
      height: 255,
      marginHorizontal: 30,
      marginVertical: 10,
      backgroundColor: colors.blackBleu,
      borderRadius: 23,
      padding: 15,
      justifyContent: "space-between",
    },
    containerBas: {
      flexDirection: "row",
      justifyContent: "space-between",
      margin: 30,
    },
  });

  const [isCart , setIsCart] = useState<boolean>(true);
  return (
    <View style={{ flex: 1 , justifyContent : "space-between" , alignItems : "center"}}>
      {
        isCart ? <View style={{ flex: 1 , justifyContent : "space-between"}}>
          <ScrollView showsVerticalScrollIndicator={false}>
          {carts.map((cart, index) => {
            const q  = contextQuantite.getQuantiteById(cart.id_quantite);
            return (
              <View key={index} style={styles.container}>
                <Info id={cart.id_produit} />
                <Quantite
                  id_produit={cart.id_produit}
                  quantite={q || { id: 0, small: 0, medium: 0, large: 0 }}
                />
              </View>
            );
          })}
                  </ScrollView>
          { carts.length > 0 ?
            <View style={styles.containerBas}>
              <TextIconValeur text="Total Price" valueText={contextCart.getPriceTotal(id_user)} sizeText={Sizes.text2} />
              
                <BigButton onPress={()=>{
                if(carts.length >0)
                  setIsCart(false);
                else 
                  ToastAndroid.show("Le cart vide", ToastAndroid.SHORT);
              }} text="Pay" />
            </View>  
              :
            <Text style ={{color: colors.white, position:"relative", bottom : "50%"}}>Cart est vide</Text>
          }
          </View> : <Payment cart={carts} price={contextCart.getPriceTotal(id_user)}/>
      }
      
    </View>
  );
}
