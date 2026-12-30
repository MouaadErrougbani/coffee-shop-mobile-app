







import { ActivityIndicator, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import Cataloge from "./screens/cataloge";
import Header from "./components/componentsGlobale/head";
import { useEffect, useState } from "react";
import Cart from "./screens/cart";
import BottomNavigationBar from "./components/componentsGlobale/bottomNavigationBar";
import useThemeColors from "./hooks/useThemeColors";
import Favorites from "./screens/favorites";
import History from "./screens/history";
import ContextProduitProvider from "./contexts/contextProduit";
import ContextCartProvider from "./contexts/contextCart";
import ContextQuantiteProvider, { ContextQuantite } from "./contexts/contextQuantite";
import CartView from "./screens/cart";
import ContextFavoriteProvider from "./contexts/contextFavorite";
import ContextHistoryProvider from "./contexts/contextHistory";
import ContextUserProvider, { useUserContext } from "./contexts/contextUser";
import LoginScreen from "./screens/loginScreen";
import SignupScreen from "./screens/signupScreen";


export default function Index() {
  const [Affich, setAffich] = useState<string>("login");  // Type explicite pour Affich
  const colors = useThemeColors();
  const [isConect, setConnect] = useState(false);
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
      case "login":
        return <LoginScreen setAffich={setAffich} setConnect={setConnect}/>
      case "Signup" : 
        return <SignupScreen setAffich={setAffich} setConnect={setConnect}/>
      default:
        return <Cataloge/>
                
             
    }
  }




  return (
    <SafeAreaProvider style={{ backgroundColor: colors.black }}>
      <SafeAreaView style={{flex:1}}>
      <ContextUserProvider>
        <ContextProduitProvider>
          <ContextQuantiteProvider>
            <ContextCartProvider>
              <ContextFavoriteProvider>
                <ContextHistoryProvider>

                {isConect ? (
                    <View style={{flex:1}}>
                      <Header
                        text={Affich}
                        style={{
                          marginEnd: 30,
                          marginStart: 30,
                          marginTop: 10,
                          marginBottom: 10,
                        }}
                      />
                      
                      {Hander()} 

                      <BottomNavigationBar
                        select={Affich}
                        style={{ marginEnd: 30, marginStart: 30 }}
                        onSelect={(name) => setAffich(name)} 
                      />
                    </View>
                  ) : (
                    Hander()
                  )}


                </ContextHistoryProvider>
              </ContextFavoriteProvider>
            </ContextCartProvider>
          </ContextQuantiteProvider>
        </ContextProduitProvider>
      </ContextUserProvider>

      </SafeAreaView>
      
    </SafeAreaProvider>
  );
}





/*
  const [url, setUrl] = useState(urlProduit);
  const [produits, setProduits] = useState<Produit[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduits = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Erreur HTTP : ${response.status}`);
        }
        const data = await response.json();
        setProduits(data);
      } catch (err: any) {
        setError(`Erreur lors de la récupération des produits : ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchProduits();
  }, [url]);

  if (loading) {
    return <ActivityIndicator size="large" color="#0000ff" style={{}} />;
  }

  if (error) {
    return <Text style={{}}>{error}</Text>;
  }*/