import { Text, View, ViewStyle } from "react-native";
import { IconAndValeur } from "./iconAndValeur";
import { icons } from "@/app/styles/types";
import { Sizes } from "@/app/styles/Sizes";
import useThemeColors from "@/app/hooks/useThemeColors";

type Props = {
    style? : ViewStyle,
    valueText? : number, 
    width? : number, 
    height? :number,
    sizeText? : number,
    icon? : keyof typeof icons;
    text : string
  }

export default function TextIconValeur(props : Props){
    const colors = useThemeColors();

    return <View style ={{ alignItems :"center"}}>
                <Text style ={{fontSize : Sizes.text6, color : colors.graie,}}>{props.text}</Text>
                <IconAndValeur  width={props.width} height={props.height} sizeText={props.sizeText} style={{flexDirection:"row"}} valueText={props.valueText}/>
            </View>
}

