import useThemeColors from "@/app/hooks/useThemeColors";
import { Sizes } from "@/app/styles/Sizes";
import { Text, TouchableOpacity, ViewStyle } from "react-native";


type Props = {
    text: string, 
    style?: ViewStyle
}

export default function Cook({text = "Medium Roasted", style={}} : Props){

    const colors = useThemeColors();



    return<TouchableOpacity style = {[{
                    backgroundColor : colors.black, 
                    padding:8,
                    borderRadius: 10,
                    alignItems : "center", 
                    justifyContent: "center", 
                   
                },style]}>
                <Text style ={{
                    color : colors.graieLight, 
                    fontSize : Sizes.text5,
                    lineHeight : 20,
                    fontWeight : "400", 
                    fontFamily: "Poppins",                         
                    alignItems : "center", 
                }}>{text}</Text>
            </TouchableOpacity>;
}