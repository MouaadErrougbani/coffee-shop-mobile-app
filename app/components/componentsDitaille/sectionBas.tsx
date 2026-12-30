import useThemeColors from "@/app/hooks/useThemeColors"
import { Sizes } from "@/app/styles/Sizes";
import { useState } from "react";
import {  Text, ToastAndroid, TouchableOpacity, View } from "react-native"
import BigButton from "../componentsGlobale/bigButton";
import TextIconValeur from "../componentsGlobale/textIconValeur";
import { useProduitContext } from "@/app/contexts/contextProduit";
import { useCartContext } from "@/app/contexts/contextCart";
import { useQuantiteContext } from "@/app/contexts/contextQuantite";
import { Cart, Quantite } from "@/app/styles/types";
import { useUserContext } from "@/app/contexts/contextUser";




type SectionBasProps = {
    id_produit : number
}


export default function SectionBas({id_produit} : SectionBasProps){
    const colors = useThemeColors();

    const contextProduit = useProduitContext();
    const produit = contextProduit.getProduitById(id_produit); 
    const [selectedIcon, setSelectedIcon] = useState<number>(1);
    const [price , setPrice] = useState<number>(produit?.price ?? 99.99);
    const contextCart = useCartContext();
    const contextQuantite = useQuantiteContext();
    const contextUser = useUserContext();

    const idUser = contextUser.user ? contextUser.user.id : -1;

    function hundelclick(id_user : number,id_produit : number ){
        
          let val;
            switch(selectedIcon){
                case 1 : 
                    val = {id : null ,large:0, medium:0, small:1}
                    break;
                case 2 : val = {id : null, large:0, medium:1, small:0}
                    break;
                case 3 : val = {id : null ,large:1, medium:0, small:0}
                break;
                default : val = {id : null, large:0, medium:0, small:1}
                
            }
          contextCart.ajouterCart({id_user : id_user, id_produit : id_produit,quantite : val});
        
      } 

    function Foter(){
        return <View style = {{height : 60, flexDirection : "row", justifyContent: "space-between", marginTop : 30, alignItems: "center"}}>
            <TextIconValeur valueText={price} text="Price"/>
            <BigButton onPress={()=>{hundelclick(idUser, produit?.id ?? 0)}} text="Add To Cart"/>
        </View>
    }

    function AfficheSize(){
        const colors = useThemeColors();
        
        const icons = [
            {id:1, name: "S"},
            {id: 2, name :"M"}, 
            {id: 3, name : "L"}
        ]
        return <View style ={{flexDirection:"row", justifyContent:"space-between"}}>
            {icons.map(({ id, name }, index) => (
                    <TouchableOpacity
                    key={index}
                        
                    onPress={() => {
                        if(id == 1) setPrice(produit?.price ?? 99.99)
                        else if(id == 2) setPrice(produit?.price? produit.price* 1.25 : 99.99);
                        else setPrice(produit?.price? produit.price* 1.4 : 99.99);
                        setSelectedIcon(id)
                    }}
                    >
                        <View style ={{width: 100, height : 40, justifyContent : "center", alignItems: "center", borderRadius : 10, borderColor: selectedIcon === id ? colors.orange : "transparent", borderWidth : 2}}>
                            <Text style={{
                                fontSize : Sizes.text3,
                                fontWeight : "bold", 
                                color : selectedIcon === id ? colors.orange : colors.graie,
                            }}>{name}</Text>
                        </View>
                    
                    </TouchableOpacity>
                ))}
        </View>
    }

    return <View style={{backgroundColor : colors.black, padding : 20}}>
        <Text style={{
            color: colors.graie,
            fontSize : Sizes.text4, 
            lineHeight : 20,
            fontFamily:"Proppins",
            fontWeight : "400",
        }}>Description</Text>
        <Text style={{
            fontSize : Sizes.text5,
            marginTop: 10,
            marginBottom : 30,
            lineHeight : 20,
            fontFamily:"Proppins",
            fontWeight : "400",
            color : colors.white
        }}>{produit?.description ?? ""}</Text>
         <Text style={{
                            fontSize : Sizes.text4,
                            fontWeight : "bold",
                            color : colors.graie, 
                            marginBottom : 12,
                         }}>Size</Text>
        <AfficheSize/>
        <Foter/>

    </View>

}



