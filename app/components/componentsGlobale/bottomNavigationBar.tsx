import { View, TouchableOpacity, ViewStyle } from "react-native";
import useThemeColors from "@/app/hooks/useThemeColors";
import { useState } from "react";
import GetIcon from "./gitIcont";
import { icons } from "@/app/styles/types";

type PropsIcon = {
  icon : keyof typeof icons;
  name : string;
}

const iconss : PropsIcon[] = [
  { icon: "home", name: "" },
  { icon: "stor", name: "Cart" },
  { icon: "favorit", name: "Favorites" },
  { icon: "notification", name: "Order History" },
];
type Props = {
  style?: ViewStyle;
  select?: string;
  onSelect?: (name: string) => void; // Nouvelle prop
};

export default function BottomNavigationBar({ style = {}, select = "Home", onSelect }: Props) {
  const colors = useThemeColors();
  const [selectedIcon, setSelectedIcon] = useState<string>(select);

  const handlePress = (name: string) => {
    setSelectedIcon(name); // Met à jour l'état local
    onSelect?.(name); // Appelle la fonction de rappel si elle est définie
  };

  return (
    <View
      style={[
        {
          flexDirection: "row",
          height: 55,
          justifyContent: "space-between",
          backgroundColor: "transparent",
        },
        style,
      ]}
    >
      {iconss.map(({ icon, name }, index) => (
        <TouchableOpacity key={index} onPress={() => handlePress(name)}>
          <View
            style={{
              margin: 10,
              width: 34,
              height: 34,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <GetIcon height={24} width={24} icon={icon} color={selectedIcon === name ? colors.orange : colors.graieLight}/>
            <View
              style={{
                marginTop: 3,
                height: 5,
                width: 30,
                backgroundColor: selectedIcon === name ? colors.orange : "transparent",
              }}
            ></View>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
}
