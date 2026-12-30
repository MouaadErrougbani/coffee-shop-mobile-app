import React, { useEffect, useState } from "react";
import {
  FlatList,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import useThemeColors from "../hooks/useThemeColors";
import { Sizes } from "../styles/Sizes";
import Recherche from "../components/componentsCataloge/recherche";
import Card from "../components/componentsCataloge/cardView";
import Catigorais from "../components/componentsCataloge/catigorai";
import  { useProduitContext } from "../contexts/contextProduit";
import { Produit } from "../styles/types";
import Details from "./ditails";

const size = Sizes;



export default function Cataloge() {

 
  const [Affich, setAffich] = useState<string>("cataloge");  // Type explicite pour Affich
  const [id, setId] = useState<number | null>(null);
  const colors = useThemeColors();
  const produitContext = useProduitContext();
  const [allProduits, setAllProduits] = useState<Produit[]>(produitContext.produits);
  const [beanProduits, setBeanProduits] = useState<Produit[]>(produitContext.filtrerParType("bean"));

  useEffect(() => {
    setAllProduits(produitContext.produits);
  }, [produitContext.produits]);

  useEffect(() => {
    setBeanProduits(produitContext.filtrerParType("bean"));
  }, [produitContext.produits]);

  function handle(name: string, id_produit: number | null){
    setAffich(name);
    setId(id_produit);
  }
  const [catIcon, setCatIcon] = useState("All");
  

  function AffichCataloge(){
    const styles = StyleSheet.create({
      container: {
        flex: 1,
        paddingTop: 10,
      },
      text: {
        color: colors.white,
        fontSize: size.text1,
        marginTop: 15,
        fontWeight: "bold",
        paddingHorizontal: 30,
      },
      sectionTitle: {
        marginBottom: 20,
        marginTop: 24,
        fontWeight: "500",
        fontSize: size.text3,
        color: colors.white,
        
        paddingHorizontal: 30,
      },
      flatList: {
        flexDirection: "row",
        marginVertical: 10,
      },
    });

     const handlePress = (name: string) => {
      setCatIcon(name);
      if(name ==="All")
        setAllProduits(produitContext.produits);
      else setAllProduits(produitContext.filtrerParOrigine(name));
    };
    return (
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
          <View style={styles.container}>
            <Text style={styles.text}>Find the best coffee for you</Text>
            <Recherche style={{ marginHorizontal: 30 }} />
            <Catigorais icon={catIcon} style={{marginHorizontal:30}} onPress={handlePress} />

            {allProduits.length > 0 ? (
              <>
                <FlatList
                  style={styles.flatList}
                  horizontal
                  data={allProduits}
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={(item) => item.id?.toString() ?? ""} 
                  renderItem={({ item }) => <Card id={item.id} onSelect={handle}/>}
                />
                {beanProduits.length > 0 ?(
                  <>
                    <Text style={styles.sectionTitle}>Coffee beans</Text>
                    <FlatList
                      style={styles.flatList}
                      horizontal
                      data={beanProduits}
                      showsHorizontalScrollIndicator={false}
                      keyExtractor={(item) => item.id?.toString() ?? ""}
                      renderItem={({ item }) => <Card id={item.id} onSelect={handle}/>}
                    />
                  </>

                ) : (

                  <></>
                )

                }
                
              </>
            ) : (
              <Text style={styles.sectionTitle}>
                No products available at the moment.
              </Text>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }
    // Utiliser `return` dans chaque cas pour retourner le bon composant
    function AffichComp() {
      if(Affich==="cataloge" && id===null){
        return <AffichCataloge/>
      }else{
        return <Details onSelect={handle} id={id}/>
      }
    }

    return <AffichComp />;

  
}
