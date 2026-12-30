import useThemeColors from "@/app/hooks/useThemeColors";
import { Sizes } from "@/app/styles/Sizes";
import { StyleSheet, Text, TouchableOpacity, View, ViewStyle } from "react-native";
import { icons } from "@/app/styles/types";
import GetIcon from "./gitIcont";

type Props = {
    iconLeft? : keyof typeof icons, 
    iconRight? : keyof typeof icons, 
    text? : string, 
    style? : ViewStyle,
    colorLeft? : string,
    colorRight? : string
}

export default function Header({iconLeft= "menu", iconRight = "profile" , text = "", style={}, colorLeft, colorRight} : Props){
    const colors = useThemeColors(); 
    colorLeft = colorLeft ?? colors.graie;
    colorRight = colorRight ?? colors.graie;
    const styles = StyleSheet.create({
        continer : {
            justifyContent: "space-between",
            flexDirection : "row"
        }, 
        icon : {
            shadowColor : colors.graie,
            shadowRadius : 2, 
            borderRadius: 10,
            borderColor : colors.graie,
            borderWidth : 1,
            elevation : 2,
            width : 30, 
            height : 30, 
            justifyContent: "center", 
            alignItems : "center", 
            backgroundColor : colors.blackBleu,
        },
        text : {
           color : colors.white, 
           fontSize : Sizes.text1,
        }
    }); 
    return (<View style={[styles.continer, style]}>
        <TouchableOpacity style = {styles.icon}>
            <GetIcon icon = {iconLeft} color={colorLeft} />
        </TouchableOpacity>
        <Text style={styles.text}>{text}</Text>
        <TouchableOpacity style={[styles.icon]}>
            <GetIcon icon={iconRight } color={colorRight} />
        </TouchableOpacity>
    </View>);
}