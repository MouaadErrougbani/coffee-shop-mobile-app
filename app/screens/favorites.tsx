import { ImageBackground, ScrollView, StyleSheet, Text, Touchable, TouchableOpacity, View } from "react-native";
import CardInfo from "../components/componentsGlobale/cardInfo";
import GetIcon from "../components/componentsGlobale/gitIcont";
import useThemeColors from "../hooks/useThemeColors";
import { Sizes } from "../styles/Sizes";
import { useFavoriteContext } from "../contexts/contextFavorite";
import { Favorite } from "../styles/types";
import { useProduitContext } from "../contexts/contextProduit";


type ItemProps = {
    item : Favorite;
}

function Item({item}:ItemProps){
    const colors = useThemeColors();
    const contextProduit = useProduitContext();
    const produit = contextProduit.getProduitById(item.id_produit); 
    const styles = StyleSheet.create({
        container: {
            height : 560,
            borderTopLeftRadius : 25, 
            borderTopRightRadius : 25,
        },
        containerFavorit :{ 
            
            marginTop : 26, 
            width : 30, 
            height : 30, 
            backgroundColor : colors.black,
            borderRadius :10, 
            justifyContent : "center", 
            alignItems : "center",
            alignSelf : "flex-end", 
            marginEnd : 20
        },
        image :{
            height : 457,
            justifyContent : "space-between",
            width : "100%", 
            borderRadius : 20
        }, 
        textDesc :{
            fontSize : Sizes.text4,
            fontWeight : "600",
            color : colors.graie,
        },
        textDescContent : {
            fontSize : Sizes.text5,
            fontWeight : "400",
            color : colors.white,
        }

    })

    const imageUri = produit?.image && produit.image.length > 10
        ? `data:image/png;base64,${produit.image}`
        : require("@/app/assets/images/imageCoffeTest.png");

        const contextFavorite = useFavoriteContext();
    return <View style={styles.container}>
        <ImageBackground
            style={styles.image}
            source={typeof imageUri === 'string' ? {uri:imageUri} : imageUri}
        >
            <View style={styles.containerFavorit}>
                <TouchableOpacity
                
                    onPress={()=>{
                        contextFavorite.supprimerFavorite(1, produit?.id ?? 0);
                    }}
                >

                    <GetIcon icon="favorit" color={colors.rouge} width={16} height={16} />
                </TouchableOpacity>
            </View>
            <CardInfo props={produit}/>
        </ImageBackground>
        <View>
            <Text style={styles.textDesc}>Description</Text>
            <Text style={styles.textDescContent}>{produit?.description}</Text>
        </View>
    </View>

}




export default function Favorites(){
    const contextFavorite = useFavoriteContext();
    const colors = useThemeColors();
    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          {contextFavorite.favorites.length > 0 ? (
            <ScrollView showsVerticalScrollIndicator={false} style={{ margin: 20 }}>
              {contextFavorite.favorites.map((f, index) => (
                <Item key={index} item={f} />
              ))}
            </ScrollView>
          ) : (
            <Text style={{ color: colors.white, textAlign: "center" }}>Aucun Produit</Text>
          )}
        </View>
      );
}