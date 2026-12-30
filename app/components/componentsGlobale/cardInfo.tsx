import {Text,  View, ViewStyle } from "react-native";
import useThemeColors from "@/app/hooks/useThemeColors";
import { Sizes } from "@/app/styles/Sizes";
import { IconAndValeur } from "../componentsGlobale/iconAndValeur";
import Cook from "../componentsGlobale/cook";
import Produit, { icons } from "@/app/styles/types";
import GetIcon from "./gitIcont";




type ItemProps = {
    icon : keyof typeof icons, 
    str : string, 
    style? : ViewStyle
} 

function Item({icon, str, style} : ItemProps){
    const colors = useThemeColors();
    const size = Sizes;
    return <View style = {[{width: 66, height: 66, borderColor : colors.black, justifyContent : "center", alignItems : "center", borderRadius : 10},style]}>
        <GetIcon icon={icon} width={33} height={33} color={colors.orange} />
        <Text style = {{fontSize:size.text6, fontWeight: "500", lineHeight : 20, color : colors.white}}>{str}</Text>
    </View>
}

type Props ={
    props : Produit,
    style? : ViewStyle
}

export function IconAffich({props} : Props){
    return (
        <View>
            { 
                props.composent.length > 1 ? <View style = {{
                    flexDirection : "row"
                }}>
                    <Item icon="coffe" str="Coffee" /> 
                    <Item icon="milk" str="Milk"/>
                </View> 
                    : 
                <View style = {{
                    flexDirection : "row"
                }}>
                    <Item icon="bean"  str="Bean"/>
                    <Item icon="position" str={props.origin}/>
                </View>
            } 
        </View>
    )
}


type PropsInfo ={
    props : Produit | undefined,
    style? : ViewStyle
}


export default function CardInfo({props, style} : PropsInfo){
    const colors = useThemeColors();
    if(props == null) return;

    return <View style={[{width : "100%", height : 150, borderTopStartRadius : 25, borderTopEndRadius : 25, backgroundColor: colors.blackBleu, opacity :0.5, padding : 20, justifyContent:"space-evenly", },style]}>
            <View style={{
                flex : 1, 
                flexDirection : "row", 
                justifyContent : "space-between", 
                opacity : 1,
                }}>
                <View>
                    <Text style ={{
                        color : colors.white, 
                        fontSize : Sizes.text2,
                        lineHeight : 20,
                        fontWeight : "600", 
                        fontFamily: "Poppins"
                    }}>{props.name ?? "Cappuccino"}</Text>
                    <Text style ={{
                        color : colors.graieLight, 
                        fontSize : Sizes.text5,
                        lineHeight : 20,
                        fontWeight : "400", 
                        fontFamily: "Poppins"
                    }}>{props.descName ?? "With Steamed Milk"}</Text>
                    
                </View>
                <IconAffich  props={props}/>
            </View>
            <View style={{
            
                flexDirection : "row", 
                justifyContent : "space-between"
                , alignItems : "center",
                marginEnd:15
                }}>
                <View style = {{
                    flexDirection:"row",
                    alignItems :"center",

                }}>
                    <IconAndValeur icon="star" sizeText={Sizes.text1} width={30} height={30} style={{flexDirection:"row", justifyContent:"center", alignItems : "center"}} valueText={props.evaliation?? 4.5}/>
                    <Text style={{color: colors.graieLight, fontSize : Sizes.text5}}>({props.nbPay.toString() ?? "0"})</Text>
                </View>
                <Cook text={props.stateCook} />
            </View>
    </View>
}