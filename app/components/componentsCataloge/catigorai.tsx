  import { useProduitContext } from "@/app/contexts/contextProduit";
  import useThemeColors from "@/app/hooks/useThemeColors";
  import { useEffect, useState } from "react";
  import { ScrollView, Text, ToastAndroid, TouchableOpacity, View, ViewStyle } from "react-native";


  type Props =  {
      style? : ViewStyle,
      onPress: (name: string) => void; 
      icon : string;
  }

  export default function Catigorais({style = {}, onPress, icon} : Props){
      const colors = useThemeColors();
      const [selectedIcon, setSelectedIcon] = useState<string>(icon);
      const produitContext = useProduitContext();
      const iconss = [...produitContext.getOrigines()];
      iconss.push("All"); 

      const icons = [...iconss].reverse();
    
      return (
          <ScrollView
              horizontal
              showsHorizontalScrollIndicator ={ false}
                style={[{
                  flexDirection: "row",
                },style]}
              >
                {icons.map((name,index) => (
                  <TouchableOpacity
                    key={index}
                      
                    onPress={() =>{ 
                    onPress(name);
                    setSelectedIcon(name);
                    }}
                  >
                      <View style = {{marginEnd : 19, marginTop : 28, height : 34, justifyContent :"center", alignItems : "center"}}>
                          <Text style={{color :selectedIcon === name ? colors.orange : colors.graieLight}}>{name}</Text>
                          <View style = {{height: 8, width : 8, borderRadius: selectedIcon === name ? 16 : 0, backgroundColor : selectedIcon === name ? colors.orange : "transparent"}}></View>
                      </View>
                    
                  </TouchableOpacity>
                ))}
          </ScrollView>
      );


  }