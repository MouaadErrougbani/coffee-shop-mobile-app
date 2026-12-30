import useThemeColors from "@/app/hooks/useThemeColors";
import { Sizes } from "@/app/styles/Sizes";
import { Link } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

type Props = {
    text? : string,
    sizetext? : number,
    onPress : () => void;
    deplacement? : string|null,
}

export default function BigButton({text = "", sizetext , deplacement=null, onPress} : Props){
    const colors = useThemeColors();
    sizetext = sizetext ??  Sizes.text1;
    deplacement = deplacement ?? "";
    return <TouchableOpacity
        style={{
            height : 60, 
            paddingEnd : 40, 
            paddingStart : 40,
            justifyContent : "center", 
            alignItems : "center", 
            borderRadius : 20, 
            backgroundColor : colors.orange,
        }}
        onPress={onPress}
    >
        <Text style ={{color: colors.white, fontSize: sizetext, fontWeight : "bold"}}>{text}</Text>
    </TouchableOpacity>
 
}