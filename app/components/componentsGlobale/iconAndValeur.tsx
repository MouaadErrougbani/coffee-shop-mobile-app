import useThemeColors from "@/app/hooks/useThemeColors";
import { StyleSheet, Text, View, ViewStyle } from "react-native";
import GetIcon from "./gitIcont";
import { icons } from "@/app/styles/types";
import { Sizes } from "@/app/styles/Sizes";

type Props = {
    style? : ViewStyle,
    valueText? : number, 
    width? : number, 
    height? :number,
    sizeText? : number,
    icon? : keyof typeof icons;
  }

export function IconAndValeur({style = {},valueText=99.99, width, height, sizeText=Sizes.text3, icon}:Props){
    const colors = useThemeColors();
    const styles = StyleSheet.create({
      ratingText: {
        color: colors.white,
        fontFamily: "Poppins",
        fontWeight: "600",
        marginLeft: 3,
        marginStart : 8
      },
      continer : {
        flexDirection: "row",
        justifyContent : "center", 
        alignItems : "center"

      },
      priceSymbol: {
        color: colors.orange,
        fontSize: sizeText,
        fontWeight: "600",
      }
    })
    

    if(icon){
        return <View style={[styles.continer,style]}>
            <GetIcon icon={icon} width={width} height={height} color={colors.orange} />
            <Text style={[styles.ratingText, {fontSize : sizeText}]}>{valueText.toString()}</Text>
        </View>
    }else {
        return <View style={[styles.continer,style]}>
            <Text style={[styles.priceSymbol, {fontSize : sizeText}]}>$</Text>
            <Text style={[styles.ratingText, {fontSize : sizeText}]}>{valueText.toFixed(2).toString()}</Text>
        </View>

    }
    
  }