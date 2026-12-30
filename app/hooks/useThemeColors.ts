import { useColorScheme } from "react-native";
import { Colors } from "../styles/colors";

export default function useThemeColors() {
  const theme = useColorScheme(); 
  return Colors[theme ?? "light"]; 
}
