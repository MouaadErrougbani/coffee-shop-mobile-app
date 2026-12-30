import useThemeColors from "@/app/hooks/useThemeColors";
import { StyleSheet, TextInput, View, ViewStyle } from "react-native";
import { Sizes } from "@/app/styles/Sizes";
import GetIcon from "../componentsGlobale/gitIcont";

type Props = {
    style? : ViewStyle
}

export default function Recherche({style = {}} : Props) {
  const colors = useThemeColors();
  const size = Sizes;

  const styles = StyleSheet.create({
    container: {
      flexDirection: "row",
      borderRadius: 15,
      backgroundColor: colors.blackBleu,
      height: 45,
      marginTop: 30,
      alignItems: "center",
      paddingStart : 18,
    },
    input: {
      fontSize: size.text6,
      flex: 1,
      marginLeft: 15,
      color: colors.graieLight,
    },
  });

  return (
    <View style={[styles.container,style]}>
      <GetIcon icon="serche"  width={20} height={20} color={colors.graieLight} />
      <TextInput
        style={styles.input}
        placeholder="Find Your Coffee..."
        placeholderTextColor={colors.graieLight}
        
      />
    </View>
  );
}
