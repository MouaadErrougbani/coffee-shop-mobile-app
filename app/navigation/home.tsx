import { ActivityIndicator, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import Cataloge from "../screens/cataloge";
import CartView from "../screens/cart";
import Favorites from "../screens/favorites";
import { useState } from "react";
import useThemeColors from "../hooks/useThemeColors";
import History from "../screens/history";
import Header from "../components/componentsGlobale/head";
import ContextUserProvider from "../contexts/contextUser";
import ContextProduitProvider from "../contexts/contextProduit";
import ContextQuantiteProvider from "../contexts/contextQuantite";
import ContextCartProvider from "../contexts/contextCart";
import ContextFavoriteProvider from "../contexts/contextFavorite";
import ContextHistoryProvider from "../contexts/contextHistory";
import BottomNavigationBar from "../components/componentsGlobale/bottomNavigationBar";


export const id_user:number = 1;

export default function Index() {
  const [Affich, setAffich] = useState<string>("");  // Type explicite pour Affich
  const colors = useThemeColors();
  // Utiliser `return` dans chaque cas pour retourner le bon composant
  function Hander() {
    
    switch (Affich) {
      case "":
        return  <Cataloge/>
             
      case "Cart":
        return  <CartView />
      case "Favorites":
        return <Favorites />;
      case "Order History":
        return <History />;
      default:
        return <Cataloge/>
                
             
    }
  }


  return (
    <SafeAreaProvider style={{ backgroundColor: colors.black }}>
      <SafeAreaView style={{flex:1}}>
        <Header
        text={Affich}
        style={{
          marginEnd: 30,
          marginStart: 30,
          marginTop: 10,
          marginBottom: 10,
        }}
      />
      <ContextUserProvider>
        <ContextProduitProvider>
          <ContextQuantiteProvider>
            <ContextCartProvider>
              <ContextFavoriteProvider>
                <ContextHistoryProvider>
                    {Hander()} 
                </ContextHistoryProvider>
              </ContextFavoriteProvider>
            </ContextCartProvider>
          </ContextQuantiteProvider>
        </ContextProduitProvider>
      </ContextUserProvider>

      <BottomNavigationBar
        select={Affich}
        style={{ marginEnd: 30, marginStart: 30 }}
        onSelect={(name) => setAffich(name)} 
      />
      </SafeAreaView>
      
    </SafeAreaProvider>
  );
}


