import { ImageBackground, Text, TouchableOpacity, View, ViewStyle } from "react-native";

import useThemeColors from "@/app/hooks/useThemeColors";
import { Sizes } from "@/app/styles/Sizes";
import { useEffect, useState } from "react";
import { IconAndValeur } from "../componentsGlobale/iconAndValeur";
import Cook from "../componentsGlobale/cook";
import GetIcon from "../componentsGlobale/gitIcont";
import Produit, { Favorite } from "@/app/styles/types";
import { useProduitContext } from "@/app/contexts/contextProduit";
import CardInfo, { IconAffich } from "../componentsGlobale/cardInfo";
import ContextFavoriteProvider, { useFavoriteContext } from "@/app/contexts/contextFavorite";
import { useUserContext } from "@/app/contexts/contextUser";


type HeaderProps = {
    style?: ViewStyle;
    id_produit: number;
    onSelect(name : string, id: number|null) : void;
};

export function Head(props: HeaderProps) {
    const colors = useThemeColors();
    const [favorit, setFavorit] = useState<boolean>(false);
    const contextFavorite = useFavoriteContext();
    const userContext = useUserContext();
    const idUser = userContext.user ? userContext.user.id : -1; // Assurez-vous que cette valeur est toujours définie
  
    useEffect(()=>{
      if (favorit) {
        if(!contextFavorite.isExiste(props.id_produit)){

          const favorit: Favorite = {
            id_user: idUser,
            id_produit: props.id_produit,
          };
          contextFavorite.ajouterFavorite(favorit);
        }
      } else {
        contextFavorite.supprimerFavorite(idUser, props.id_produit);
      }
    }, [favorit])
  
    useEffect(() => {
      const existingFavorite = contextFavorite.getFavoriteById(idUser, props.id_produit);
      if (existingFavorite !== undefined) setFavorit(true);
    }, []);
  
    return (
      <View
        style={[
          {
            justifyContent: 'space-between',
            flexDirection: 'row',
          },
          props.style,
        ]}
      >
        <TouchableOpacity
          style={{
            borderRadius: 10,
            backgroundColor: '#000',
            width: 34,
            height: 34,
            justifyContent: 'center',
            alignItems: 'center',
          }}
          onPress={() => props.onSelect("cataloge",null)} // Retourne à l'écran précédent
        >
          <GetIcon icon="flechLeft" width={20} height={20} color={colors.graie} />
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            borderRadius: 10,
            backgroundColor: '#000',
            width: 34,
            height: 34,
            justifyContent: 'center',
            alignItems: 'center',
          }}
          onPress={() => {
            favorit ? contextFavorite.supprimerFavorite(1, props.id_produit) :
            contextFavorite.ajouterFavorite({id_user : 1, id_produit : props.id_produit});

            setFavorit(!favorit)
            
          }}
        >
          <GetIcon
            icon="favorit"
            width={20}
            height={20}
            color={favorit ? colors.rouge : colors.graieLight}
          />
        </TouchableOpacity>
      </View>
    );
  }


type Props = {
    id_produit :number,
  onSelect(name : string, id: number|null) : void;
}



export default function SectionTop({id_produit, onSelect}: Props){
    const contextProduit = useProduitContext();
    const produit = contextProduit.getProduitById(id_produit);
   
    if(produit == null)  return;
        const imageUri = produit?.image && produit.image.length > 10
  ? `data:image/png;base64,${produit.image}`
  : require("@/app/assets/images/imageCoffeTest.png");
    return (
        <ImageBackground style={{ 
            height : 510,
            justifyContent : "space-between",
            width : "100%"
        }} 
        source={typeof imageUri === "string" ? { uri: imageUri } : imageUri}
        >
            <Head onSelect={onSelect} id_produit={id_produit} style={{marginStart : 22, marginEnd:22, marginTop : 10}}/>   
            <CardInfo props={produit}  />
         </ImageBackground>
     );


}