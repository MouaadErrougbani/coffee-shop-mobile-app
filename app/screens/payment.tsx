import { StyleSheet, Text, ToastAndroid, TouchableOpacity, View, ViewStyle } from "react-native";
import useThemeColors from "../hooks/useThemeColors";
import { Sizes } from "../styles/Sizes";
import GetIcon from "../components/componentsGlobale/gitIcont";
import { Cart, IconPays, icons, methodPays } from "../styles/types";
import TextIconValeur from "../components/componentsGlobale/textIconValeur";
import BigButton from "../components/componentsGlobale/bigButton";
import { useState } from "react";
import { useHistoryContext } from "../contexts/contextHistory";
import { useCartContext } from "../contexts/contextCart";

type PropsItem = {
    item : IconPays,
    width? : number,
    height? : number,
    style? : ViewStyle,
}

function Item({item, width = 24, height = 24, style}: PropsItem){
    const colors = useThemeColors();
    
    const styles = StyleSheet.create({
        container : {
            height : 50,
            flexDirection : "row",
            padding : 10,
            borderRadius : 25,
            marginBottom : 10,
            backgroundColor : colors.blackBleu,
            marginStart : 30,
            marginEnd : 30, 
        },
        text : {
            fontSize : Sizes.text4,
            fontWeight : "600",
            color : colors.white,
            marginStart : 10
        }
    })

    return <View style={[styles.container, style]}>
        <GetIcon icon={item.icon} width={width} height={height} color={item.color}/>
        <Text style={styles.text}>{item.text}</Text>
    </View>

}


function Card(){
    const colors = useThemeColors();

    const styles = StyleSheet.create({
        container : {
            height : 186,
            backgroundColor : colors.blackBleu,
            borderRadius : 15,
            padding : 10,
            justifyContent : "space-between",
        },
        containerTop : {
            flexDirection : "row",
            justifyContent : "space-between",
            alignItems : "center"
        },
        text : {
            fontSize : Sizes.text4,
            fontWeight : "600",
            letterSpacing : 3,
            color : colors.white
        },
        containerBas : {
            
        },
        containerText : {
            justifyContent : "space-between",
            flexDirection : "row",

        },
        textInfo : {
            fontSize : Sizes.text6,
            fontWeight : "400",
            color : colors.graie
        },
        textValeur : {
            fontSize : Sizes.text3,
            fontWeight : "500",
            color : colors.white
        }
    })

    return <View style={styles.container}>
        <View style={styles.containerTop}>
            <GetIcon width={30} height={24} icon="payment" color={colors.orange}/>
            <GetIcon width={50} height={16} icon="visa" color={colors.white}/>
        </View>
        <Text style={styles.text}>3897 8923 6745 4638</Text>
        <View style={styles.containerBas}>
            <View style={styles.containerText}>
                <Text style={styles.textInfo}>Card Holder Name</Text>
                <Text style={styles.textInfo}>Expiry Date</Text>
            </View>
            <View style={styles.containerText}>
                <Text style={styles.textValeur}>Robert Evans</Text>
                <Text style={styles.textValeur}>02/30</Text>
            </View>
        </View>
    </View>
}
type Props = {
    price : number,
    cart : Cart[],
}


export default function Payment({price, cart} : Props){

    const colors = useThemeColors();
    const [iconSelected , setIconSelected] = useState("");
    const contextCart = useCartContext();

    const styles = StyleSheet.create({
        container : {
            backgroundColor : colors.black,
            borderRadius : 25,
            padding : 15, 
            borderColor : colors.orange,
            borderWidth : 2,
            margin : 30,

        },
        text : {
            fontSize : Sizes.text4,
            fontWeight : "600",
            color : colors.white,
            marginBottom : 15,
        }
    })

    type PropsHandle = {
        methodePay : keyof typeof methodPays,
        price : number 

    }
    const contextHistory = useHistoryContext();
    function handlePayement(methodePay : string, price :number, cart : Cart[]){

        switch(methodePay){
            case "wallet" : break;
            case "googlePay" : break;
            case "applePay" : break;
            case "amazonPay" : break;
            default : ToastAndroid.show("Daoit selectioner un methode de pay", ToastAndroid.SHORT);
                return;

        }

        if(price==0) return;
        contextHistory.ajouterHistory(cart, price); 
        contextCart.supprimerAllCart(cart[0].id_user)
        ToastAndroid.show("Le pay est bien", ToastAndroid.SHORT);
    }

    return <View style={{justifyContent : "space-between", flex : 1}}>
            <View>
                <View style={styles.container}>
                    <Text style={styles.text}>Credit Cart</Text>
                    <Card/>
                </View>


                

                {
                    methodPays.map((e, index)=>(
                        <TouchableOpacity
                            onPress={()=>setIconSelected(e.icon)}
                            key={index}
                        >
                            <Item item = {e} style={{borderColor : iconSelected === e.icon ? colors.orange : "transparent", borderWidth:2}}/>

                        </TouchableOpacity>
                    ))
                }
            </View>
            

            <View style={{flexDirection : "row",
                justifyContent : "space-between",
                margin : 30
            }}>
                <TextIconValeur text="Price" valueText={price} sizeText={Sizes.text2} />
                <BigButton onPress={()=>handlePayement(iconSelected, price, cart)} sizetext={Sizes.text3} text="Pay from Credit card"  />
            </View>
        </View>
        
} 
