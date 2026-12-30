import { icons } from "@/app/styles/types"
import { Pressable, StyleSheet, ToastAndroid } from "react-native"
import GetIcon from "./gitIcont"
import useThemeColors from "@/app/hooks/useThemeColors"
import { FunctionComponent } from "react"


type Props = {
    icon? : keyof typeof icons,
    onPress : () => void;
}


export default function Smalbutton({icon = "add", onPress} : Props){
    const colors = useThemeColors();
    const styles = StyleSheet.create({
        addButton: {
            backgroundColor: colors.orange,
            width: 28,
            height: 28,
            borderRadius: 7,
            justifyContent: "center",
            alignItems: "center",
          },
    })

    return <Pressable onPress={onPress} style={styles.addButton}>
          <GetIcon icon={icon} width={8} height={8} color={colors.white} />
    </Pressable>

}