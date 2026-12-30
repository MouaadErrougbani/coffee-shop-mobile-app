import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { IconAndValeur } from "../components/componentsGlobale/iconAndValeur";
import useThemeColors from "../hooks/useThemeColors";
import { Sizes } from "../styles/Sizes";
import BigButton from "../components/componentsGlobale/bigButton";
import { useHistoryContext } from "../contexts/contextHistory";
import { Cart } from "../styles/types";
import { useProduitContext } from "../contexts/contextProduit";
import { useQuantiteContext } from "../contexts/contextQuantite";



type PropsDate = {
    date : Date
}

function Date({date} : PropsDate){
    const colors = useThemeColors();
    const contextHistory = useHistoryContext();
    const styles = StyleSheet.create({
        container : {
            flexDirection : "row",
            justifyContent : "space-between"
        }, 
        text : {
            fontSize : Sizes.text4,
            fontWeight : "600",
            color : colors.white,
        },
        textDate : {
            fontSize : Sizes.text5,
            fontWeight : "600",
            color : colors.graie,
        }
    })

    return <View>
        <View style={styles.container }>
            <Text style={styles.text}>Order Date</Text>
            <Text style={styles.text}>Total Amount</Text>
        </View>
        <View style={styles.container}>
            <Text style={styles.textDate}>{date.getDate()}</Text>
            <IconAndValeur sizeText={ Sizes.text4} valueText={contextHistory.getPriceParDate(date)} />
        </View>
    </View>
}

type PropsItem = {
    size : string,
    price : number, 
    quan : number, 
    priceTotal : number
}

function Item({size, price, quan, priceTotal}:PropsItem){
    const colors = useThemeColors();


    const styles = StyleSheet.create({

        container : {
            flexDirection : "row", 
            flex : 1, 
            justifyContent : "space-between",
            alignItems : "center", 
            marginTop : 5,
            marginBottom : 5,
        }, 
        textSize : {
            width: 72,  
            height : 35,
            backgroundColor : colors.black, 
            textAlignVertical : "center",
            textAlign : "center",
            fontSize : Sizes.text3,
            color : colors.white,
            fontWeight : "bold",
            borderRadius : 10
        },textX : {
            color : colors.orange,
            fontSize : Sizes.text3,
            fontWeight : "600"
        },textVal :{
            color : colors.white,
        },
        textTotal : {
            color : colors.orange,
            fontSize : Sizes.text3,
            fontWeight : "600",
            height : 35,
            borderColor : colors.orange,
            borderRadius : 10,
            width : 50,
            textAlignVertical : "center", 
            textAlign : "center",
            borderWidth : 2
        }

    })

    return <View style={styles.container}>
        <Text style={styles.textSize}>{size}</Text>
        <IconAndValeur valueText={price} sizeText={Sizes.text3} />
        <Text style={styles.textX}>X<Text style={styles.textVal}>{quan}</Text></Text>
        <Text style={styles.textTotal}>{priceTotal.toFixed(2).toString()}</Text>
    </View>
}

type Props = {
    cart : Cart
}


function Card(props:Props){
    const colors = useThemeColors();
    const contextProduit = useProduitContext();
    const contextQuantite = useQuantiteContext();
    const contextHistory = useHistoryContext();
    const styles = StyleSheet.create({
        container : {
            borderRadius : 23,
            backgroundColor : colors.blackBleu,
            paddingStart : 18, 
            padding : 15,
            marginTop : 15,
            marginBottom : 15,
            
        },
        containerTop : {
            flexDirection : "row",
            justifyContent : "space-between"
        },
        image : {
            width : 57,
            height : 57,
            borderRadius : 16,
        },
        containerText : {
            
        }, 
        textName : {
            fontSize : Sizes.text3,
            fontWeight : "400",
            color : colors.white
        },
        textDesc : {
            fontSize : Sizes.text6,
            fontWeight : "400",
            color : colors.graie
        }
    })

    const produit = contextProduit.getProduitById(props.cart.id_produit);
    const quantite = contextQuantite.getQuantiteById(props.cart.id_quantite);

    const imageUri = produit?.image && produit.image.length > 10
  ? `data:image/png;base64,${produit.image}`
  : require("@/app/assets/images/imageCoffeTest.png");

    return <View style={styles.container}>
        <View style={styles.containerTop}>
            <Image source={typeof imageUri === "string" ? { uri: imageUri } : imageUri} 
            style={styles.image}/>
            <View style={styles.containerText}>
                <Text style={styles.textName}>{produit?.name ?? ""}</Text>
                <Text style={styles.textDesc}>{produit?.descName ?? 'With Steamed Milk'}</Text>
            </View>
            <IconAndValeur valueText={contextHistory.getPriceParCart(props)} sizeText={Sizes.text2}/>
        </View>
        <Item size="S" price={produit?.price ?? 0} quan={quantite?.small??0} priceTotal={produit?.price ? (produit.price * (quantite?.small ? quantite.small : 0)) : 0}/>
        <Item size="M" price={produit?.price ? produit.price*1.25: 0} quan={quantite?.medium??0} priceTotal={produit?.price ? (produit.price * (quantite?.medium ? quantite.medium*1.25 : 0)) : 0}/>
        <Item size="L" price={produit?.price ? produit.price*1.40: 0} quan={quantite?.large??0} priceTotal={produit?.price ? (produit.price * (quantite?.small ? quantite.large*1.40 : 0)) : 0}/>
    </View>
}


export default function History(){
    const contextHistory = useHistoryContext();
    const dates = contextHistory.getDates();
    return <ScrollView showsVerticalScrollIndicator = {false} style={{margin : 30}}>
            {
                
                dates.map((date, index)=><View key={index}>
                    <Date date={date}/>
                    {
                        contextHistory.getHistoryByDate(date)?.map((history, index2)=>(
                            <Card cart={{id_user : history.id_user, id_produit: history.id_produit, id_quantite : history.id_quantite}}  key={index2}/>
                        ))
                    }
                    
                </View>)
            }
        </ScrollView>
}